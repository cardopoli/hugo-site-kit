// Read-only release comparison. Run with Node 18+ from a consumer repo.
// Usage: node /path/to/hugo-site-kit/scripts/check-release.mjs [consumer-root]
import {readFile} from 'node:fs/promises';
import {resolve} from 'node:path';
import {createHash} from 'node:crypto';
const root=resolve(process.argv[2]||'.');
const local=JSON.parse(await readFile(resolve(root,'kit-version.json'),'utf8'));
const upstream='https://raw.githubusercontent.com/cardopoli/hugo-site-kit/';
async function read(url){const r=await fetch(url);if(!r.ok)throw Error('HTTP '+r.status+' '+url);return await r.text();}
const release=JSON.parse(await read(upstream+'main/kit-release.json'));
const hash=s=>createHash('sha256').update(s).digest('hex');
console.log('Recorded:',local.version||local.status,'Latest:',release.version);
if(!local.version||!release.cms_compatibility.includes(local.cms)){console.log('Compatibility review required; no files changed.');process.exit(0);}
for(const p of release.shared_files){
 if(p.startsWith('/')||p.split('/').includes('..'))throw Error('Invalid path');
 try{const actual=await readFile(resolve(root,local.prefix||'',p),'utf8');
 const next=await read(upstream+release.source_commit+'/'+p);
 const previous=await read(upstream+local.source_commit+'/'+p);
 console.log(hash(actual)===hash(next)?'ALIGNED':hash(actual)===hash(previous)?'UPDATE AVAILABLE':'LOCAL DIVERGENCE - REVIEW',p);
 }catch(e){console.log('REVIEW REQUIRED',p,e.message);process.exitCode=1;}
}
console.log('Read-only check complete. No files changed.');
