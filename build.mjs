import { mkdir, cp, readFile } from 'node:fs/promises';
const data=JSON.parse(await readFile('public/content.json','utf8'));
if(!Array.isArray(data.projects)) throw new Error('content.json skal indeholde projects');
const ids=new Set();
for(const p of data.projects){if(!p.id || !p.title || ids.has(p.id)) throw new Error('Projekter skal have titel og unikt id');ids.add(p.id);}
await mkdir('dist',{recursive:true});
await cp('public','dist',{recursive:true});
console.log('Portfolio bygget i dist/');
