import {readFileSync} from 'node:fs';
const patterns=[/\beval\s*\(/,/\bnew\s+Function\s*\(/,/\bfetch\s*\(/,/\bXMLHttpRequest\b/,/\bWebSocket\b/,/\.innerHTML\s*=/,/\bdocument\.write\s*\(/,/\blocalStorage\b/,/\bchild_process\b/,/-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----/,/gh[pousr]_[A-Za-z0-9]{30,}/];
for(const name of ['core.js','ui.js','app.js']){const source=readFileSync(new URL('../'+name,import.meta.url),'utf8');for(const p of patterns){if(p.test(source))throw Error(name+': blocked pattern '+p);}}
const html=readFileSync(new URL('../index.html',import.meta.url),'utf8');if(!html.includes("connect-src 'none'")||!html.includes("object-src 'none'"))throw Error('Missing CSP');
console.log('Local source policy checks passed (heuristic, not malware certification).');
