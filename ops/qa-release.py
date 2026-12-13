#!/usr/bin/env python3
"""QA-only release operations. Executed over SSH stdin; never alters production current."""
import hashlib
import json
import os
from pathlib import Path
import re
import sys
from datetime import datetime, timezone

ROOT = Path('/var/www/jaredgoldberg.org')
ID = re.compile(r'^(?:baseline-)?\d{8}T\d{6}Z-[a-f0-9]{12}$')
PAGE_INDEXES = {
    'media-archives-and-memory/index.html',
    'community-service/index.html',
    'systems-and-institutions/index.html',
    'art/index.html',
    '640x480/index.html',
    'picarty/index.html',
    'insert-catchy-title-here/index.html',
}
APPROVED_PUBLIC_IMAGES = {
    'images/26-DG-first-f.jpg',
    'images/article-medium-is-the-message.webp',
    'images/article-real-systems-incentives.webp',
    'images/article-if-luck-is-structural.webp',
    'images/article-the-future-of-work-is-a-design-problem.webp',
    'images/art-manufacture-value.png',
    'images/index-duchamped.jpg',
    'images/index-photography.webp',
    'images/index-picarty.jpg',
    'images/index-the-money-club.webp',
    'images/learning-work-agency.png',
    'images/media-archives-and-memory.png',
    'images/narcissus-as-narcosis-ios-interface-1024.jpg',
    'images/narcissus-as-narcosis-ios-interface-640.jpg',
    'images/narcissus-as-narcosis-login-composition-480.jpg',
    'images/narcissus-as-narcosis-login-composition-707.jpg',
    'images/narcissus-as-narcosis-portrait-01-480.jpg',
    'images/narcissus-as-narcosis-portrait-01-768.jpg',
    'images/narcissus-as-narcosis-portrait-02-480.jpg',
    'images/narcissus-as-narcosis-portrait-02-768.jpg',
    'images/narcissus-as-narcosis-portrait-03-480.jpg',
    'images/narcissus-as-narcosis-portrait-03-768.jpg',
    'images/narcissus-as-narcosis-portrait-04-480.jpg',
    'images/narcissus-as-narcosis-portrait-04-768.jpg',
    'images/pretec.jpg',
  'images/insert-catchy-title-here.jpg',
    'images/systems-and-institutions.png',
}

class Releases:
    def __init__(self, root=ROOT):
        self.root = Path(root)
        self.releases = self.root / 'releases'
        self.current = self.root / 'qa-current'
        self.state = self.root / 'shared' / 'qa'

    def path(self, release):
        if not ID.fullmatch(release):
            raise ValueError('Invalid QA release ID')
        path = self.releases / release
        if path.is_symlink() or path.resolve() != path:
            raise ValueError('Release must be a direct directory, without symlink parents')
        return path

    def target(self):
        if not self.current.exists() and not self.current.is_symlink():
            return None
        if not self.current.is_symlink():
            raise ValueError('qa-current must be a symlink')
        path = self.current.resolve(strict=True)
        if path.parent != self.releases or self.path(path.name) != path:
            raise ValueError('Unexpected QA target')
        return path.name

    def acquire(self, token):
        self.state.mkdir(parents=True, exist_ok=True, mode=0o700)
        lock = self.state / 'lock'
        lock.mkdir(mode=0o700)  # Refuses an existing deployment lock.
        (lock / 'owner').write_text(token)

    def lock(self, token):
        if (self.state / 'lock' / 'owner').read_text() != token:
            raise ValueError('Deployment lock mismatch')

    def unlock(self, token):
        self.lock(token)
        (self.state / 'lock' / 'owner').unlink()
        (self.state / 'lock').rmdir()

    def prepare(self, release):
        self.releases.mkdir(exist_ok=True)
        self.path(release).mkdir(mode=0o755)  # Never reuse/overwrite a release.

    def validate(self, release):
        path = self.path(release)
        if (self.root / 'current').resolve() == path:
            raise ValueError('QA must not share the production target')
        manifest = json.loads((path / 'artifact-manifest.json').read_text())
        sha = manifest['gitSha']
        if not re.fullmatch(r'[a-f0-9]{40}', sha) or not release.endswith(sha[:12]):
            raise ValueError('Release SHA mismatch')
        release_info = json.loads((path / 'release.json').read_text())
        legacy_info = {'site': 'jaredgoldberg.org', 'environment': 'qa', 'gitSha': sha}
        if manifest.get('schema') == 1 and release_info != legacy_info:
            raise ValueError('Invalid legacy QA artifact')
        if manifest.get('schema') in (2,3):
            expected = {**legacy_info,'buildId':manifest.get('buildId'),'artifactManifest':'artifact-manifest.json'}
            if (manifest.get('site'),manifest.get('environment')) != ('jaredgoldberg.org','qa') or manifest.get('buildId') != release or release_info != expected:
                raise ValueError('Not a QA artifact')
        elif manifest.get('schema') != 1:
            raise ValueError('Unsupported QA artifact schema')
        actual = set()
        for file in path.rglob('*'):
            if file.is_symlink():
                raise ValueError('Symlink inside release')
            if file.is_file():
                actual.add(str(file.relative_to(path)))
        if actual != set(manifest['files']) | {'artifact-manifest.json'}:
            raise ValueError('Unexpected/missing release files')
        for name, expected in manifest['files'].items():
            if manifest.get('schema') in (2,3) and name.startswith('images/') and name not in APPROVED_PUBLIC_IMAGES:
                raise ValueError('Image is not in the current QA artifact allowlist')
            if name not in PAGE_INDEXES and not re.fullmatch(r'(?:index\.html|robots\.txt|sitemap\.xml|favicon\.svg|release\.json|assets/[\w.-]+\.(?:css|js)|fonts/OFL\.txt|fonts/[\w.-]+\.(?:woff2?|ttf|otf)|images/[\w.-]+\.(?:png|jpe?g|webp))', name):
                raise ValueError('Invalid artifact filename')
            if hashlib.sha256((path / name).read_bytes()).hexdigest() != expected:
                raise ValueError('Artifact checksum mismatch: ' + name)
        if (path / 'robots.txt').read_text() != 'User-agent: *\nDisallow: /\n':
            raise ValueError('QA robots policy missing')
        if manifest.get('schema') == 3 and not (path/'sitemap.xml').is_file():
            raise ValueError('QA sitemap artifact missing')
        if 'noindex, nofollow' not in (path / 'index.html').read_text():
            raise ValueError('QA HTML robots policy missing')
        return manifest

    def seal(self, release, manifest_hash):
        self.validate(release)
        path = self.path(release)
        if hashlib.sha256((path / 'artifact-manifest.json').read_bytes()).hexdigest() != manifest_hash:
            raise ValueError('Uploaded manifest differs from local artifact')
        for file in path.rglob('*'):
            file.chmod(0o555 if file.is_dir() else 0o444)
        path.chmod(0o555)

    def switch(self, release, expected, bootstrap=False, provenance=None):
        if self.target() != expected:
            raise ValueError('QA changed since prevalidation')
        if expected is not None:
            self.validate(expected)
        elif not bootstrap:
            raise ValueError('No prevalidated rollback target; bootstrap first')
        self.validate(release)
        if bootstrap and not release.startswith('baseline-'):
            raise ValueError('First target must be an explicit QA baseline')
        temporary = self.root / ('.qa-current-' + str(os.getpid()))
        try:
            temporary.symlink_to(self.path(release))
            os.replace(temporary, self.current)
        finally:
            temporary.unlink(missing_ok=True)
        self.record('activate', expected, release, provenance)

    def remove_failed_bootstrap(self, expected):
        if self.target() != expected or not expected.startswith('baseline-'):
            raise ValueError('Bootstrap cleanup target mismatch')
        self.current.unlink()  # Return to previous absent QA root, never production.
        self.record('bootstrap-failed', expected, None)

    def provenance(self, values):
        if len(values) != 7:
            raise ValueError('Incomplete deployment provenance')
        release, git_sha, manifest_hash, source_ref, source_ref_sha, expected_main, observed_main = values
        if not all(re.fullmatch(r'[a-f0-9]{40}', value) for value in
                   (git_sha, source_ref_sha, expected_main, observed_main)):
            raise ValueError('Invalid provenance SHA')
        if not re.fullmatch(r'[a-f0-9]{64}', manifest_hash):
            raise ValueError('Invalid provenance manifest hash')
        if not re.fullmatch(r'refs/heads/[A-Za-z0-9._/-]+', source_ref):
            raise ValueError('Invalid provenance source ref')
        manifest=self.validate(release)
        if manifest['gitSha'] != git_sha or source_ref_sha != git_sha:
            raise ValueError('Provenance SHA does not match release')
        actual_hash=hashlib.sha256((self.path(release)/'artifact-manifest.json').read_bytes()).hexdigest()
        if actual_hash != manifest_hash or expected_main != observed_main:
            raise ValueError('Provenance does not match verified deployment state')
        return {'releaseId':release,'gitSha':git_sha,'manifestSha256':manifest_hash,
                'sourceRef':source_ref,'sourceRefSha':source_ref_sha,
                'expectedMainSha':expected_main,'observedMainSha':observed_main}

    def record(self, action, previous, current, provenance=None):
        self.state.mkdir(parents=True, exist_ok=True, mode=0o700)
        entry={'at':datetime.now(timezone.utc).isoformat(), 'action':action,
               'previous':previous, 'current':current}
        if provenance: entry.update(provenance)
        with (self.state / 'ledger.jsonl').open('a') as stream:
            stream.write(json.dumps(entry)+'\n')


def main():
    action, token, *args = sys.argv[1:]
    if not re.fullmatch(r'[a-f0-9]{32}', token):
        raise ValueError('Invalid lock token')
    store = Releases()
    if action == 'acquire':
        store.acquire(token)
    else:
        store.lock(token)
        if action == 'inspect':
            target = store.target()
            if target: store.validate(target)
            print(json.dumps({'previous':target,'production':str((ROOT/'current').resolve())}))
        elif action == 'eligible':
            entries=[json.loads(line) for line in (store.state/'ledger.jsonl').read_text().splitlines()]
            if not any(item['action'] in ('verified','baseline-verified') and item['current']==args[0] for item in entries):
                raise ValueError('Rollback release has never passed public verification')
            store.validate(args[0])
        elif action == 'prepare': store.prepare(args[0])
        elif action == 'seal': store.seal(*args)
        elif action == 'validate': print(json.dumps(store.validate(args[0])))
        elif action == 'switch':
            bootstrap=len(args)>2 and args[2]=='bootstrap'
            provenance=None
            if len(args)>2 and not bootstrap:
                if args[2]!='deploy': raise ValueError('Invalid switch mode')
                provenance=store.provenance(args[3:])
                if provenance['releaseId'] != args[0]: raise ValueError('Switch provenance release mismatch')
            store.switch(args[0],None if args[1]=='none' else args[1],bootstrap,provenance)
        elif action == 'remove-bootstrap': store.remove_failed_bootstrap(args[0])
        elif action == 'record':
            provenance=store.provenance(args[3:]) if len(args)>3 else None
            store.record(args[0],None if args[1]=='none' else args[1],args[2],provenance)
        elif action == 'unlock': store.unlock(token)
        else: raise ValueError('Unknown operation')

if __name__ == '__main__': main()
