export const $ = id => document.getElementById(id);
export const el = (tag, text, cls) => { const e=document.createElement(tag); if(text!==undefined)e.textContent=String(text); if(cls)e.className=cls; return e; };
export function status(message, error=false){const n=$('status');n.textContent=message;n.className='status'+(error?' error':'');}
export function download(name, value, type='application/json'){const blob=new Blob([typeof value==='string'?value:JSON.stringify(value,null,2)],{type});const url=URL.createObjectURL(blob);const a=el('a');a.href=url;a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);}
export function metrics(target, values){target.replaceChildren(...Object.entries(values).map(([k,v])=>{const d=el('div',undefined,'metric');d.append(el('strong',v),el('span',k));return d;}));}
export function findings(target, list){target.replaceChildren(...list.map(f=>{const d=el('div',undefined,'finding '+f.level);d.append(el('strong',f.level.toUpperCase()+' · '+f.code),el('div',f.message));return d;}));if(!list.length)target.append(el('p','No issues found by these checks.','muted'));}
export function table(target, headers, rows){const t=el('table'),head=el('thead'),tr=el('tr');for(const h of headers){const c=el('th',h);c.scope='col';tr.append(c);}head.append(tr);t.append(head);const b=el('tbody');for(const row of rows){const r=el('tr');for(const v of row)r.append(el('td',v??''));b.append(r);}t.append(b);target.replaceChildren(t);}
export async function readText(file, max=2*1024*1024){if(!file)throw Error('Choose a file first.');if(file.size>max)throw Error('File exceeds the size limit.');return file.text();}
export function run(fn){return async()=>{try{await fn();}catch(e){status(e instanceof Error?e.message:String(e),true);}};}
export const parseJSON = text => {if(text.length>2_000_000)throw Error('JSON exceeds size limit.');return JSON.parse(text);};
export const escapeHTML = value => String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
