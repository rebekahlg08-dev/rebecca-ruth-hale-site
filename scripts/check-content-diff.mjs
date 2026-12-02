import {execFileSync} from 'node:child_process';
// CI supplies trusted base/head commit IDs. Use exact hashes, never branch-provided commands.
const [base,head]=process.argv.slice(2);
if(!/^[0-9a-f]{40}$/i.test(base||'')||!/^[0-9a-f]{40}$/i.test(head||''))throw new Error('Supply exact base and head commit hashes.');
const changed=execFileSync('git',['diff','--name-status','--no-renames','-z',`${base}...${head}`],{encoding:'utf8'}).split('\0').filter(Boolean);
for(let i=0;i<changed.length;i+=2){const [status,file]=[changed[i],changed[i+1]];if(!['A','M'].includes(status)||!/^content\/articles\/[a-z0-9]+(?:-[a-z0-9]+)*\.json$/.test(file||''))throw new Error(`Content-only PR blocked: ${status} ${file}. Request a maintainer PR for protected paths or deletions.`);}
console.log(`Content boundary passed (${changed.length/2} article files).`);
