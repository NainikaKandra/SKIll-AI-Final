// Simple frontend starter
import { spawn } from 'child_process';

const vitePath = './node_modules/.bin/vite.cmd';
const child = spawn(vitePath, ['--port', '5173'], {
  stdio: 'inherit',
  shell: true
});

child.on('error', (error) => {
  console.error('Failed to start frontend:', error);
});

child.on('close', (code) => {
  console.log(`Frontend process exited with code ${code}`);
});
