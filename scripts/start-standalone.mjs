import { cpSync, existsSync, mkdirSync } from 'node:fs';
import { resolve } from 'node:path';
import { spawn } from 'node:child_process';

const standalone = resolve('.next/standalone');
const entrypoint = resolve(standalone, 'server.js');
if (!existsSync(entrypoint)) {
  console.error(
    'Build the production website with npm run build before starting it.',
  );
  process.exit(1);
}
// Next.js intentionally leaves static files outside its standalone output.
mkdirSync(resolve(standalone, '.next'), { recursive: true });
cpSync(resolve('public'), resolve(standalone, 'public'), { recursive: true });
cpSync(resolve('.next/static'), resolve(standalone, '.next/static'), {
  recursive: true,
});
const portIndex = process.argv.indexOf('--port');
const port =
  portIndex >= 0 ? process.argv[portIndex + 1] : process.env.PORT || '3000';
if (!port || !/^\d+$/.test(port) || Number(port) < 1 || Number(port) > 65535) {
  console.error('Supply a valid port between 1 and 65535.');
  process.exit(1);
}
const child = spawn(process.execPath, [entrypoint], {
  stdio: 'inherit',
  env: {
    ...process.env,
    NODE_ENV: 'production',
    HOSTNAME: '127.0.0.1',
    PORT: port,
  },
});
for (const signal of ['SIGINT', 'SIGTERM'])
  process.on(signal, () => child.kill(signal));
child.on('exit', (code) => process.exit(code ?? 1));
