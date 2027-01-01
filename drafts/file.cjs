// Files finished lessons from this folder: copies the json to lessons/, adds the hashtags, sets the titles.
// Run from the repo root: node drafts/file.cjs core2-4.4-esd ...   (add --dry to only check)
const fs=require('fs');const dry=process.argv.includes('--dry'),ids=process.argv.slice(2).filter(x=>x!=='--dry');
const rows={},defs={};for(const l of fs.readFileSync(__dirname+'/tags.txt','utf8').split('\n')){let m;if(m=l.match(/^(core\S+): (.+)$/))rows[m[1]]=m[2].trim();else if(m=l.match(/^([^|#]+) \| (.+)$/)){if(defs[m[1]]&&defs[m[1]]!==m[2].trim())console.log('two definitions:',m[1]);defs[m[1]]??=m[2].trim()}}
let t=fs.readFileSync('tags.txt','utf8'),c=fs.readFileSync('course.txt','utf8'),bad=0;
for(const id of ids){const d=JSON.parse(fs.readFileSync(__dirname+'/'+id+'.json')),g=rows[id];if(!g){console.log('no tags',id);bad++;continue}
if(!new RegExp('^'+id.replace(/\./g,'\\.')+':','m').test(t)){const a=t.split('\n');let k=-1;a.forEach((l,i)=>{if(/^core\S+: /.test(l))k=i});a.splice(k+1,0,id+': '+g);t=a.join('\n')}
for(const w of g.split(', '))if(!t.includes('\n'+w+' | ')){if(!defs[w]){console.log('no definition',id,w);bad++;continue}if(defs[w].length>160){console.log('too long',w);bad++}t=t.trimEnd()+'\n'+w+' | '+defs[w]+'\n'}
const k=id.slice(6),rx=new RegExp('^'+k.replace('.','\\.')+' \\| ([^|]+) \\|','m'),i=c.indexOf('== 2.2'),m=c.slice(i).match(rx);if(!m){console.log('not in course',id);bad++;continue}if(m[1]!==d.title)console.log('title',k,':',m[1],'->',d.title);c=c.slice(0,i)+c.slice(i).replace(rx,()=>k+' | '+d.title+' |');
if(!dry)fs.copyFileSync(__dirname+'/'+id+'.json','lessons/'+id+'.json')}
if(bad){console.log(bad,'problems, nothing filed');process.exit(1)}if(!dry){fs.writeFileSync('tags.txt',t);fs.writeFileSync('course.txt',c)}console.log('ok',ids.length)
