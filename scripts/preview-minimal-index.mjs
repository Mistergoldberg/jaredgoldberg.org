// Compatibility command: the approved design is now the standard homepage.
import { build } from './build.mjs';
if (process.env.BUILD_ENV === 'production') throw new Error('Use the standard production build command.');
process.env.BUILD_ENV = 'qa';
await build();
console.log('Local homepage: http://127.0.0.1:18082/');
