// Draws one test frame late in every shot of a lesson and lays them on one sheet: .build/<id>/sheet.png. Usage: node tools/frames.mjs <id> [id...]
// Also checks that the recording says the current words, and copies scene changes into it, so a new look needs no new recording.
import fs from 'fs';import {execFileSync as X} from 'child_process';let bad=0;
for(const id of process.argv.slice(2)){const dir='.build/'+id,f=dir+'/timing.json',d=JSON.parse(fs.readFileSync(fs.existsSync(`lessons/${id}.json`)?`lessons/${id}.json`:`.build/${id}.json`));if(!fs.existsSync(f)){console.log(id,'has no recording yet: run video/voice.py');bad=1;continue}
const t=JSON.parse(fs.readFileSync(f)),w=l=>l.x+(l.say||'')+(l.v||'')+(l.wait||'');if(t.lines.map(w).join('|')!==d.lines.map(w).join('|')){console.log(id,'recording is OLD: run video/voice.py again');bad=1;continue}
const lines=d.lines.map((l,i)=>({...l,a:t.lines[i].a,b:t.lines[i].b}));fs.writeFileSync(f,JSON.stringify({...d,lines,dur:t.dur}));if(process.env.SYNC_ONLY){console.log(id,'ok',t.dur.toFixed(1)+'s');continue}
const o=[];lines.forEach((l,i)=>{const a=i?l.a-.06:0,b=(lines[i+1]?.a??t.dur)-.06,n=l.shots?.length||1;for(let k=0;k<n;k++)o.push((a+(b-a)*(k+.8)/n).toFixed(1))});for(const s of fs.readdirSync(dir))if(/^s[\d.]+png$/.test(s))fs.unlinkSync(dir+'/'+s);
X(process.execPath,['video/render.mjs',dir,'x',o.join()],{stdio:'inherit'});const n=o.length;X('ffmpeg',['-v','error','-y',...o.flatMap(s=>['-i',`${dir}/s${s}.png`]),'-filter_complex',o.map((_,i)=>`[${i}]scale=230:-1[v${i}];`).join('')+o.map((_,i)=>`[v${i}]`).join('')+`xstack=inputs=${n}:fill=black:layout=`+o.map((_,i)=>`${i%8*230}_${(i/8|0)*409}`).join('|'),'-frames:v','1',dir+'/sheet.png']);console.log(id,t.dur.toFixed(1)+'s',dir+'/sheet.png')}
process.exit(bad);
