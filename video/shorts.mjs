// Cuts the shorts of a long lesson. Usage: node video/shorts.mjs core2-2.4-villains
// Reads "shorts" in the lesson file and writes one small film per short to .build/<lesson>-s1.json and so on. It prints the file names.
// A short keeps whole scenes ("use") from the long one, with its own opening line (hook) and last line (end). The voice is recorded again, so it sounds like one piece.
import fs from 'fs';fs.mkdirSync('.build',{recursive:true});
for(const id of process.argv.slice(2)){const d=JSON.parse(fs.readFileSync([`lessons/${id}.json`,`lessons/long/${id}.json`,`.build/${id}.json`,`.build/long/${id}.json`].find(f=>fs.existsSync(f))));for(const h of d.shorts||[]){const s={hook:h.hook.scene,end:h.end.scene};for(const k of h.use)s[k]=d.scenes[k];
 const f=`.build/${id}-${h.id}.json`;fs.writeFileSync(f,JSON.stringify({id:id+'-'+h.id,exam:d.exam,s:d.s,title:h.title,...(d.look?{look:d.look}:{}),scenes:s,lines:[{s:'hook',...h.hook,scene:undefined},...d.lines.filter(l=>h.use.includes(l.s)),{s:'end',...h.end,scene:undefined}]}));console.log(f)}}
