import { spawn, spawnSync } from 'node:child_process';
import { delimiter, dirname, join } from 'node:path';

function supportsSqlite(version) {
  const [major, minor] = version.trim().replace(/^v/, '').split('.').map(Number);
  return major > 22 || (major === 22 && minor >= 13);
}

function findNode() {
  const executable = process.platform === 'win32' ? 'node.exe' : 'node';
  const directories = (process.env.PATH || '').split(delimiter).filter(Boolean);
  // GUI-launched IDEs on macOS can omit the system and Homebrew Node installs from PATH.
  if (process.platform === 'darwin') directories.push('/usr/local/bin', '/opt/homebrew/bin');
  const candidates = [process.env.npm_node_execpath, process.execPath, ...directories.map(dir => join(dir, executable))];
  for (const file of new Set(candidates.filter(Boolean))) {
    const version = file === process.execPath ? process.version : spawnSync(file, ['--version'], { encoding: 'utf8' }).stdout;
    if (version && supportsSqlite(version)) return file;
  }
  throw new Error('Online Academy needs Node.js 22.13 or newer. Install Node 24 or select it in Rider.');
}

const target = process.argv[2];
const node = findNode();
const env = { ...process.env, PATH: [dirname(node), process.env.PATH].join(delimiter) };
if (target === 'web' && node === process.execPath) {
  await import('./dev.js');
} else {
  const commands = { web: [node, 'scripts/dev.js'], aspire: ['aspire', 'run'] };
  const [command, ...args] = commands[target];
  const child = spawn(command, [...args, ...process.argv.slice(3)], { stdio: 'inherit', env });
  for (const signal of ['SIGINT', 'SIGTERM']) {
    process.on(signal, () => child.kill(signal));
  }
  child.on('error', error => {
    console.error(error.message);
    process.exitCode = 1;
  });
  child.on('exit', (code, signal) => {
    process.exitCode = code ?? (signal === 'SIGINT' ? 130 : 1);
  });
}
