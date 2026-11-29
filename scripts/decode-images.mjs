import fs from 'node:fs';
import path from 'node:path';
const dir = 'assets-b64';
if (fs.existsSync(dir)) {
  for (const f of fs.readdirSync(dir)) {
    if (!f.endsWith('.b64')) continue;
    const out = path.join('public', f.replace(/\.b64$/, ''));
    fs.mkdirSync(path.dirname(out), { recursive: true });
    fs.writeFileSync(out, Buffer.from(fs.readFileSync(path.join(dir, f), 'utf8').replace(/\s+/g, ''), 'base64'));
    console.log('decoded', out);
  }
}
