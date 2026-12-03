import { createServer } from 'node:http';
import { mkdirSync, readFileSync } from 'node:fs';
import { DatabaseSync } from 'node:sqlite';
import { Readable } from 'node:stream';
import './build.js';
import { pathToFileURL } from 'node:url';
import { resolve } from 'node:path';

const { default: worker } = await import(pathToFileURL(resolve('dist/server/index.js')));
mkdirSync('.local', { recursive: true });
const database = new DatabaseSync(process.env.ACADEMY_DB || '.local/inquiries.sqlite');
if (!database.prepare("SELECT name FROM sqlite_master WHERE type='table' AND name='inquiries'").get()) {
  database.exec(readFileSync('drizzle/0000_inquiries.sql', 'utf8'));
}
const DB = {
  prepare(sql) {
    const statement = database.prepare(sql);
    return { bind: (...values) => ({
      run: () => ({ meta: statement.run(...values) }),
      first: () => statement.get(...values)
    }) };
  }
};
const port = Number(process.env.PORT || 4173);
const server = createServer(async (req, res) => {
  try {
    const init = { method: req.method, headers: req.headers };
    if (!['GET', 'HEAD'].includes(req.method)) Object.assign(init, { body: Readable.toWeb(req), duplex: 'half' });
    const request = new Request('http://' + req.headers.host + req.url, init);
    const response = await worker.fetch(request, { DB });
    res.writeHead(response.status, Object.fromEntries(response.headers));
    res.end(Buffer.from(await response.arrayBuffer()));
  } catch {
    res.writeHead(500).end();
  }
});
server.listen(port, '127.0.0.1', () => console.log('Academy preview at http://127.0.0.1:' + server.address().port));
