import { spawn } from 'node:child_process';
import { delimiter, dirname } from 'node:path';

// Rider can launch npm with its project interpreter while PATH still points at another Node.
const nodeDirectory = dirname(process.env.npm_node_execpath || process.execPath);
const child = spawn('aspire', ['run', ...process.argv.slice(2)], {
  stdio: 'inherit',
  env: { ...process.env, PATH: [nodeDirectory, process.env.PATH].join(delimiter) }
});
for (const signal of ['SIGINT', 'SIGTERM']) {
  process.on(signal, () => child.kill(signal));
}
child.on('error', error => {
  console.error('Could not start Aspire:', error.message);
  process.exitCode = 1;
});
child.on('exit', (code, signal) => {
  process.exitCode = code ?? (signal === 'SIGINT' ? 130 : 1);
});
