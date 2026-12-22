// Copies the web app into www/ for the iOS build (Capacitor serves www/).
import { rmSync, mkdirSync, cpSync } from 'node:fs';
rmSync('www', { recursive: true, force: true });
mkdirSync('www');
cpSync('index.html', 'www/index.html');
console.log('Built www/');
