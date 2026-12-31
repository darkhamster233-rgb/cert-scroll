// Cartoon clips drawn live: they look like the lesson videos and act like a <video>. The words, voices and timing live in toons.js and voice/.
(()=>{'use strict';
const I='#1b1423',cl=x=>Math.max(0,Math.min(1,x)),out=x=>1-(1-cl(x))**3,back=x=>{x=cl(x);return x===0?0:1+2.7*(x-1)**3+1.7*(x-1)**2},esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;');
// ---------- the cast: every character stands on (0,0), y goes up to about -430. Drawn once, then moved by a rig ----------
const P=(d,f='none',w=8,x='')=>`<path d="${d}" fill="${f}" stroke="${I}" stroke-width="${w}" ${x}/>`,F=(d,f,x='')=>`<path d="${d}" fill="${f}" ${x}/>`,C=(x,y,r,f,w=8)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${w?`stroke="${I}" stroke-width="${w}"`:''}/>`,E=(x,y,a,b,f,w=8,s='')=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}" ${w?`stroke="${I}" stroke-width="${w}"`:''} ${s}/>`,R=(x,y,w,h,r,f,s=8,z='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" ${s?`stroke="${I}" stroke-width="${s}"`:''} ${z}/>`,S=(d,c=I,w=6,x='')=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" ${x}/>`;
const skull=(w,h,j=.6)=>`M0 ${-h}C${w*.62} ${-h} ${w} ${-h*.6} ${w} ${-h*.02}C${w} ${h*.66} ${w*j} ${h} 0 ${h}C${-w*j} ${h} ${-w} ${h*.66} ${-w} ${-h*.02}C${-w} ${-h*.6} ${-w*.62} ${-h} 0 ${-h}Z`;
const torso=(a,b,y0,y1)=>`M${-a+22} ${y0}Q${-a} ${y0} ${-a-1} ${y0+24}L${-b} ${y1-12}Q${-b-1} ${y1} ${-b+13} ${y1}H${b-13}Q${b+1} ${y1} ${b} ${y1-12}L${a+1} ${y0+24}Q${a} ${y0} ${a-22} ${y0}Z`;
// n name, sk skin, ss its shade, w/h head, hy head height, a/b shoulder and hem, y0/y1 of the top, sl sleeve, long sleeves?, leg and shoe colours
const CAST={
maya:{n:'Maya',sk:'#c98553',ss:'#b06f41',w:88,h:80,hy:-292,a:52,b:58,y0:-216,y1:-92,sl:'#2f7fe0',long:0,leg:'#2b3a66',shoe:'#ff8a57',
 back:P('M44-88C64-138 128-140 140-96 150-60 168-40 150 2 140 30 112 44 96 30 112 8 104-22 82-40 62-52 44-64 44-88Z','#27365f')+S('M96-108c26 6 24 40 34 56M118-20c8 14 4 26-6 32','#4d68ab',8),
 body:F('M30-216h40v130H18z','#2467bd')+S('M0-196v104','#1f5cab',5)+R(-46,-176,30,26,5,'#fff',5)+F('M-38-160h14','none')+S('M-39-167h16M-39-160h10','#2f7fe0',4)+F('M-70-112h140v24h-140z','#8a4f2b')+S('M-70-112h140',I,6)+R(-12,-116,24,22,5,'#ffc93c',5),
 over:P('M-30-218L0-190 30-218 44-206 14-172 0-184-14-172-44-206Z','#5aa2f5',6)+P('M20-112h36v36q0 8-8 8H28q-8 0-8-8z','#b86f3e',6)+P('M30-112v-26h14v26','#ff5d5d',5),
 front:P('M-92 8C-108-66-62-112 2-110 66-112 108-66 92 8 90-22 76-40 60-50 26-22-34-20-64-60-62-34-84-22-92 8Z','#27365f')+S('M-46-86c22-14 52-16 74-6M-66-66c-8 8-12 16-14 26','#4d68ab',8)+C(56,-92,19,'#ff8a57',7)+S('M48-98l14 12','#1b1423',5)+`<g transform="translate(-84 -10) rotate(-24)">${R(-7,-46,14,62,3,'#ffc93c',5)}${P('M-7-46l7-16 7 16z','#ffe9c9',5)}</g>`},
dana:{n:'Dana',sk:'#ffd3ad',ss:'#f2b389',w:84,h:80,hy:-292,a:48,b:56,y0:-214,y1:-90,sl:'#3fae78',long:1,leg:'#1f4a4f',shoe:'#fff',
 back:P('M-102 62C-128-30-96-122 0-120 96-122 128-30 102 62 98 88 60 84 58 58H-58C-60 84-98 88-102 62Z','#c04a22'),
 body:F('M28-214h40v130H14z','#2f9463')+S('M-54-150h108M-56-126h112','#7fe0a8',9),over:P('M-34-226h68q8 0 8 10v10q0 8-8 8h-68q-8 0-8-8v-10q0-10 8-10z','#5cc794',7)+S('M-14-220v14M6-220v14M24-220v14','#2f9463',5),
 front:P('M-88 10C-104-70-52-104 0-104 52-104 104-70 88 10 88-10 82-26 74-34 26-26-6-40-20-58-32-36-60-24-76-26-84-16-86-4-88 10Z','#e0632f')+S('M8-88c26 2 44 14 54 32M-40-76c-14 6-24 18-28 30','#ff935c',8)+C(-52,30,3.500,'#d98a5e',0)+C(-40,36,3.500,'#d98a5e',0)+C(-60,40,3.500,'#d98a5e',0)+C(52,30,3.500,'#d98a5e',0)+C(40,36,3.500,'#d98a5e',0)+C(60,40,3.500,'#d98a5e',0)},
marcus:{n:'Marcus',sk:'#8a5534',ss:'#734224',w:78,h:86,hy:-318,a:54,b:54,y0:-236,y1:-104,sl:'#f4eefb',long:1,leg:'#3b3f6b',shoe:'#ff5d73',er:1,
 back:'',body:F('M-60-240h120v150h-120z','#7a4fd0')+F('M30-236h40v140H20z','#6440b0')+F('M-62-122h124v20h-124z','#ffc93c')+S('M-62-122h124',I,6)+S('M0-200v80',I,6)+C(-34,-172,11,'#ffc93c',5),
 over:P('M-26-240L0-206 26-240 38-230 10-190H-10L-38-230Z','#ffc93c',6)+S('M-52-216q-8-30 14-38M52-216q8-30-14-38',I,18)+S('M-52-216q-8-30 14-38M52-216q8-30-14-38','#5cb8ff',9)+R(-64,-232,24,34,9,'#ff5d73',6)+R(40,-232,24,34,9,'#ff5d73',6),
 front:P('M-80-14L-86-112Q-86-126-70-126H70Q86-126 86-112L80-14Q72-30 72-50-0-68-72-50-72-30-80-14Z','#2a2036')+S('M-62-108h64M20-108h16','#5b4a75',9)+S('M52-70l18 0','#8a5534',6)},
priya:{n:'Priya',sk:'#b5734a',ss:'#9c5d38',w:86,h:80,hy:-290,a:50,b:64,y0:-214,y1:-84,sl:'#ff8a57',long:0,leg:'#5a2d52',shoe:'#ffc93c',er:1,
 back:P('M-96 40C-116-40-80-108 0-108 80-108 116-40 96 40 84 60 60 50 60 30H-60C-60 50-84 60-96 40Z','#3a2030'),
 body:F('M-70-220h140v140h-140z','#ff8a57')+P('M-34-220V-176L-46-80H46L34-176V-220','#fff7ec',7)+P('M-22-132h44v18q0 16-22 16t-22-16z','#ffd9c2',5)+S('M-18-190h36','#ffb491',6),
 over:P('M58-248C92-240 96-214 82-198 98-186 96-164 80-152 90-138 82-118 66-112 52-122 50-140 58-150 44-160 44-184 58-196 46-210 46-236 58-248Z','#4d2b40',7)+S('M56-196q14 6 26-2M58-150q12 6 22-2',I,5)+R(52,-122,28,16,6,'#ffc93c',5),
 front:P('M-88 10C-98-60-60-94 0-94 60-94 98-60 88 10 84-24 52-44 0-62-52-44-84-24-88 10Z','#4d2b40')+S('M-60-54c12-14 26-20 40-24M60-54c-12-14-26-20-40-24','#7a4964',7)+P('M-58-84C-104-92-104-150-56-146-46-184 46-184 56-146 104-150 104-92 58-84 30-96-30-96-58-84Z','#fff')+F('M58-88C98-96 98-142 58-142 74-124 66-100 40-94Z','#e6dcee')+S('M-24-104v-22M4-106v-28M30-104v-20','#d5c8e0',6)+C(-88,34,8,'#ffc93c',5)+C(88,34,8,'#ffc93c',5)},
leo:{n:'Leo',sk:'#f0b184',ss:'#d9945f',w:84,h:80,hy:-296,a:78,b:52,y0:-222,y1:-94,sl:'#ff7a2f',long:0,arm:21,leg:'#38405f',shoe:'#5cb8ff',er:1,
 back:'',body:F('M34-222h60v140H16z','#e2611b')+S('M-86-168H86','#fff',14)+S('M-86-168H86','#1b1423',0)+S('M-40-222q40 34 80 0',I,7),over:P('M-46-222q46 44 92 0l-14-8h-64z','#ffb491',6),
 front:F('M-82 18C-76 60-46 82 0 82S76 60 82 18C62 34 58 26 40 22 20 14-20 14-40 22-58 26-62 34-82 18Z','#b3703f')+E(0,44,31,19,'#f0b184',0)+P('M-88-12C-96-84-56-118 0-118S96-84 88-12C60-34-60-34-88-12Z','#2f7fe0')+F('M40-108C78-96 92-60 86-20L60-30C66-60 58-90 40-108Z','#2467bd')+P('M-36-28C-40-62 40-62 36-28 18-34-18-34-36-28Z','#8a4f2b',6)+S('M-40-28Q0-42 40-28',I,8)+C(0,-116,9,'#ffc93c',6)+P('M-88-14C-116-10-118 14-104 18-96 6-90 2-84-4Z','#2467bd',7)},
kim:{n:'Kim',sk:'#ffdcb8',ss:'#f3bd92',w:86,h:78,hy:-268,a:50,b:60,y0:-196,y1:-78,sl:'#19b3a6',long:1,leg:'#1b1423',shoe:'#ff8fa3',
 back:P('M-78-10C-140-14-150 52-116 84-96 74-74 50-66 26Z','#231a33')+P('M78-10C140-14 150 52 116 84 96 74 74 50 66 26Z','#231a33')+S('M-112 10q-14 22-4 46M112 10q14 22 4 46','#54437a',8)+C(-86,10,13,'#ff8fa3',6)+C(86,10,13,'#ff8fa3',6),
 body:F('M26-196h50v130H14z','#0f9388')+P('M-32-118h64l8 40h-80z','#0f9388',5)+S('M-14-190v32M14-190v32','#fff',6),over:P('M-56-196C-50-222 50-222 56-196 40-176-40-176-56-196Z','#3fd0c4',7),
 front:P('M-94 16C-104-66-58-104 0-104S104-66 94 16L70 14V-22H-70V14Z','#33264a')+S('M-50-80q46-20 92-4M-44-40v14M-14-42v16M18-42v16M46-40v14','#54437a',7)+P('M-82-62L-88-128-34-98Z','#19b3a6',7)+P('M82-62L88-128 34-98Z','#19b3a6',7)+F('M-74-82l-3-26 22 12zM74-82l3-26-22 12z','#ffb8c4')+S('M-86-52Q-60-104 0-106T86-52','#19b3a6',11)},
omar:{n:'Omar',sk:'#a9693f',ss:'#8f532d',w:88,h:80,hy:-286,a:72,b:80,y0:-216,y1:-84,sl:'#fff',long:1,leg:'#4b3a2c',shoe:'#1b1423',er:1,
 back:'',body:F('M-90-220h180v140h-180z','#5f7088')+F('M44-216h50v140H34z','#4c5b70')+P('M-34-222L0-150 34-222Z','#fff',6)+P('M-10-206h20l8 48L0-140-18-158Z','#ff5d5d',5)+C(0,-122,5,I,0)+C(0,-102,5,I,0),over:'',
 front:P('M-90-6C-96-20-88-32-78-34-70-12-60 14-44 14-24 4 24 4 44 14 60 14 70-12 78-34 88-32 96-20 90-6 92 66 54 100 0 100S-92 66-90-6Z','#2a2036')+E(0,42,34,19,'#a9693f',0)+S('M-64 52q8 22 26 32M64 52q-8 22-26 32','#5b4a75',7)+P('M-88-24C-112-60-82-102-58-94-50-122-12-122 0-108 14-122 50-122 58-94 82-102 112-60 88-24 76-36 70-48 66-62 30-74-30-74-66-62-70-48-76-36-88-24Z','#2a2036')+S('M-60-74q6-12 18-12M-12-90q10-8 20-2M38-84q12 0 16 10','#5b4a75',7)},
grace:{n:'Grace',sk:'#7a4a30',ss:'#633820',w:80,h:78,hy:-286,a:50,b:62,y0:-212,y1:-70,sl:'#e8414f',long:1,leg:'#7a4a30',shoe:'#ffc93c',er:1,
 back:P('M-60 58C-108 68-134 26-120-6-152-36-140-88-108-96-104-140-50-158-22-140 4-166 62-154 78-122 120-126 146-82 126-50 152-22 138 40 98 42 90 62 70 62 60 58Z','#2c1a2b')+S('M-104-70q4-28 28-34M-100 10q-10-14-4-28M96-90q18 8 18 28M104 0q10 8 4 18M-20-122q18-10 34-4','#5e3d59',9),
 body:F('M26-212h50v150H12z','#c32c3d')+S('M0-190v110',I,5)+F('M-70-126h140v16h-140z','#1b1423')+R(-13,-131,26,24,5,'#ffc93c',5),over:P('M-34-214L-6-166 0-178 6-166 34-214 48-200 22-152 0-166-22-152-48-200Z','#ff7a85',6),
 front:F('M-80-10C-84-60-50-84 0-84S84-60 80-10C62-46 36-58 0-58S-62-46-80-10Z','#2c1a2b')+S('M-80-10C-62-46-36-58 0-58S62-46 80-10',I,6)+P('M-86-34C-70-84-36-100 0-100S70-84 86-34L74-22C58-56 34-72 0-72S-58-56-74-22Z','#ffc93c',6)+C(-84,46,15,'none',11)+C(84,46,15,'none',11)+`<circle cx="-84" cy="46" r="15" fill="none" stroke="#ffc93c" stroke-width="5"/><circle cx="84" cy="46" r="15" fill="none" stroke="#ffc93c" stroke-width="5"/>`},
nadia:{n:'Nadia',sk:'#e0a878',ss:'#c98b58',w:82,h:80,hy:-290,a:48,b:72,y0:-214,y1:-84,sl:'#fff1cf',long:1,leg:'#2f7f8f',shoe:'#8a4f2b',
 back:P('M-84-30C-130 0-96 44-122 82-100 116-58 110-46 72H46C58 110 100 116 122 82 96 44 130 0 84-30Z','#7a4526')+S('M-98 20q-6 24-8 52M98 20q6 24 8 52','#b87442',8),
 body:F('M-90-216h180v140h-180z','#fff1cf')+P('M-52-216L-86-104 0-78 86-104 52-216Z','#ffc93c',6)+S('M-66-146L0-122 66-146','#ff5d73',11)+S('M-74-122L0-98 74-122','#19b3a6',9),over:P('M-34-218q34 26 68 0l10 12q-44 34-88 0z','#ff8a57',6),
 front:P('M-84 6C-90-50-60-80 0-80S90-50 84 6C74-20 40-38 14-56-16-30-70-24-84 6Z','#97592f')+P('M-66-62C-72-130-40-150 0-138 40-150 72-130 66-62Z','#ffe6a6')+F('M34-140C70-134 68-90 64-62H36C46-92 44-120 34-140Z','#efc978')+P('M-140-50C-150-74-96-84 0-84S150-74 140-50C130-32 70-54 0-54S-130-32-140-50Z','#ffe6a6')+P('M-66-84C-30-96 30-96 66-84V-66C30-76-30-76-66-66Z','#19b3a6',6)},
hale:{n:'Mr. Hale',sk:'#f7c7a3',ss:'#e3a77d',w:72,h:92,hy:-346,a:66,b:54,y0:-256,y1:-112,sl:'#2f3f68',long:1,leg:'#25315a',shoe:'#6b3a22',er:1,jaw:.86,
 back:'',body:F('M-80-260h160v160h-160z','#2f3f68')+F('M36-256h50v160H20z','#25315a')+P('M-32-260L0-176 32-260Z','#fff',6)+P('M-10-244h20l9 58L0-166-19-186Z','#ffc93c',5)+S('M-34-258L0-168 34-258','#1b1423',6)+P('M26-206h22v14H26z','#ff8a57',4)+C(0,-140,5,'#ffc93c',4),over:'',
 front:P('M-70 0C-94-2-100-34-88-50-94-72-74-86-56-78-52-58-60-44-60-30-60-18-64-6-70 0Z','#b9c0d0')+P('M70 0C94-2 100-34 88-50 94-72 74-86 56-78 52-58 60-44 60-30 60-18 64-6 70 0Z','#b9c0d0')+S('M-34-74q14-10 30-10','#ffe3cf',9)+S('M-76-56q-6 14 0 26M76-56q6 14 0 26','#e6eaf3',6)},
walt:{n:'Dr. Walt',sk:'#ffd0b0',ss:'#f0ab86',w:86,h:78,hy:-256,a:58,b:76,y0:-188,y1:-56,sl:'#fff',long:1,leg:'#5f7088',shoe:'#6b3a22',er:1,
 back:P('M-60-50C-100-84-140-60-128-34-158-20-146 18-122 14-124 40-92 48-74 30L74 30C92 48 124 40 122 14 146 18 158-20 128-34 140-60 100-84 60-50Z','#f1eef7')+S('M-118-22q10-4 18 2M-104 14q4-8 12-10M118-22q-10-4-18 2M104 14q-4-8-12-10','#c5bcd6',7),
 body:F('M-90-190h180v140h-180z','#fff')+F('M46-188h50v140H36z','#e4deee')+P('M-30-192L0-116 30-192Z','#8fd0ff',6)+S('M0-116v64',I,6)+P('M26-112h32v24H26z','#fff',5)+S('M36-112v-16M46-112v-12','#ff5d73',6),over:S('M-34-190C-40-150-24-138-14-132M34-190C38-160 34-150 30-146',I,13)+S('M-34-190C-40-150-24-138-14-132M34-190C38-160 34-150 30-146','#5cb8ff',5)+C(-12,-126,12,'#d9dfee',6),
 front:S('M-36-60q36-16 72 0','#ffe6d6',8)+P('M0 22C-20 8-50 14-64 44-40 52-14 48 0 36 14 48 40 52 64 44 50 14 20 8 0 22Z','#f1eef7',7)},
ruth:{n:'Ruth',sk:'#ffd9c0',ss:'#f1b796',w:84,h:76,hy:-240,a:52,b:80,y0:-172,y1:-46,sl:'#8fdcc0',long:1,leg:'#ffd9c0',shoe:'#ff5d73',er:1,
 back:P('M-52-60C-84-110-50-170 0-168 50-170 84-110 52-60Z','#a9a6c9')+S('M-40-116q40 18 80 0M-34-142q34 14 68 0','#d3d1ea',8)+`<g transform="translate(6 -128) rotate(38)">${R(-5,-92,10,184,5,'#ffc93c',5)}${C(0,-92,11,'#ff8fa3',5)}</g>`,
 body:F('M-94-174h190v140h-190z','#ff8fa3')+S('M-70-92q10 10 20 0t20 0 20 0 20 0 20 0 20 0 20 0','#ffd0d9',7)+P('M-56-176L-80-90-20-74 0-128 20-74 80-90 56-176Z','#8fdcc0',6)+S('M-66-104l44 14M66-104l-44 14','#5fbf9f',6),over:C(0,-140,11,'#ffc93c',6),
 front:P('M-88 8C-100-60-60-90 0-90S100-60 88 8C80-26 40-46 0-56-40-46-80-26-88 8Z','#c4c1de')+S('M-56-52q18-20 44-26M56-52q-18-20-44-26','#e9e7f6',8),
 glass:S('M-66-14Q-60-32-34-30-6-28-8-2-8 26-34 26-62 26-62 0L-78-24ZM66-14Q60-32 34-30 6-28 8-2 8 26 34 26 62 26 62 0L78-24Z',I,14)+S('M-66-14Q-60-32-34-30-6-28-8-2-8 26-34 26-62 26-62 0L-78-24ZM66-14Q60-32 34-30 6-28 8-2 8 26 34 26 62 26 62 0L78-24Z','#ff3f58',7)+S('M-8-6q8-6 16 0',I,8)},
glitch:{n:'Glitch',sk:'#9a6bea',ss:'#7d4ed0',w:94,h:76,hy:-206,a:42,b:46,y0:-142,y1:-52,sl:'#9a6bea',long:1,arm:13,leg:'#7d4ed0',shoe:'#7d4ed0',imp:1,
 back:P('M-66-10L-172-74C-168-10-130 34-70 34Z','#9a6bea')+P('M66-10L172-74C168-10 130 34 70 34Z','#9a6bea')+F('M-80 0L-146-46C-138-10-116 14-80 20ZM80 0L146-46C138-10 116 14 80 20Z','#ff8fa3'),
 body:F('M10-142h40v100H8z','#7d4ed0')+E(0,-88,28,32,'#cdb4ff',0),over:'',tail:1,
 front:P('M-46-60C-70-84-84-86-96-82-84-108-62-114-46-108-52-126-66-134-78-134-50-154-14-142-4-120-2-140 8-156 26-164 22-144 30-130 34-122 44-132 58-136 72-132 56-118 58-80 48-60 20-74-20-74-46-60Z','#b6f03c',7)+S('M-30-88q-6-16-18-22M2-86q-2-20 10-36M30-84q0-16 12-26','#7db81a',7)+F('M-70 34h14v12h-14zM-52 48h10v10h-10zM60 30h14v12H60zM50 48h10v10H50z','#7d4ed0')},
ohm:{n:'Ohm'}};
const EY={x:35,y:-1,rx:23,ry:27};
// moods: eye size, pupil size, brow shape (left side, mirrored), lid
const MOODS={ok:{p:13.500,b:'M-58-40Q-40-54-20-44'},happy:{p:14.500,b:'M-60-46Q-40-62-18-50'},joy:{shut:1,b:'M-60-46Q-40-62-18-50'},worried:{p:10,b:'M-62-30Q-44-46-20-54',s:1.060},sad:{p:12,b:'M-62-26Q-44-40-20-50',lid:'sad',gy:5},shock:{p:7,s:1.260,b:'M-62-54Q-40-74-18-60'},angry:{p:10,b:'M-64-50L-14-26',lid:'mad'},sly:{p:11,b:'M-62-46L-14-30',lid:'mad'},think:{p:13,b:'M-58-46Q-40-62-20-50',b2:'M58-32Q40-40 20-34',gy:-7}};
let UID=0;
function eyes(m,o,sk,ss){const q=MOODS[m]||MOODS.ok,s=q.s||1,u='e'+(++UID),rx=EY.rx*s,ry=EY.ry*s;if(q.shut)return S(`M-56 6Q-35-24-14 6M14 6Q35-24 56 6`,I,9);
 const lid=q.lid=='sad'?x=>`M${x-34*(x<0?1:-1)}-40V${-6}L${x+34*(x<0?1:-1)}-22V-40Z`:q.lid=='mad'?x=>`M${x-34*(x<0?1:-1)}-40V${-26}L${x+34*(x<0?1:-1)}-6V-40Z`:null;
 let r='<g data-r="open">';for(const x of[-EY.x,EY.x]){r+=E(x,EY.y,rx,ry,'#fff',6);if(lid)r+=`<clipPath id="${u}${x}"><ellipse cx="${x}" cy="${EY.y}" rx="${rx}" ry="${ry}"/></clipPath>`}
 r+=`<g data-r="pup">`;for(const x of[-EY.x,EY.x])r+=C(x+(x<0?3:-3),EY.y+2,q.p,I,0)+C(x+(x<0?3:-3)+q.p*.36,EY.y+2-q.p*.4,q.p*.34,'#fff',0);r+='</g>';
 if(lid)for(const x of[-EY.x,EY.x])r+=`<g clip-path="url(#${u}${x})">${P(lid(x),ss,6)}</g>`+E(x,EY.y,rx,ry,'none',6);
 return r+`</g><g data-r="shut" style="display:none">${S('M-56 2q21 14 42 0M14 2q21 14 42 0',I,8)}</g>`}
const brows=(m,o)=>{const q=MOODS[m]||MOODS.ok,c=o.brow||I;return S(q.b,c,9)+(q.b2?S(q.b2,c,9):`<g transform="scale(-1 1)">${S(q.b,c,9)}</g>`)};
// mouths: o is how open the voice is, 0 to 3
function mouth(m,o,y=38){const M='#6b1a33',T='#ff7f95',g=h=>`<g transform="translate(0 ${y})">${h}</g>`,fang=m=='sly'?F('M10-8h12l-6 13z','#fff'):'';
 if(m=='shock'){const h=11+o*6;return g(E(0,8,13+o*2.500,h,M,6)+E(0,8+h*.5,8+o,h*.34,T,0))}
 if(m=='sad'||m=='worried'){if(!o)return g(m=='sad'?S('M-20 14Q0-8 20 14',I,8):S('M-22 8q7-9 14 0t14 0 14 0',I,7));const h=9+o*6,w=17+o*2;return g(P(`M${-w} ${h}C${-w}-10 ${w}-10 ${w} ${h}Q0 ${h-6} ${-w} ${h}Z`,M,6)+E(0,h-4,w*.5,4,T,0))}
 if(m=='angry'){if(o<2)return g(R(-24,-4-o*2,48,17+o*5,8,'#fff',6)+S(`M-9-4v${17+o*4}M9-4v${17+o*4}M-22 5h44`,I,4));const h=8+o*7;return g(P(`M-26 ${h}C-24-12 24-12 26 ${h}Q0 ${h-7}-26 ${h}Z`,M,6)+F(`M-16 1Q0-8 16 1L12 7H-12Z`,'#fff'))}
 if(m=='sly'){if(!o)return g(P('M-28-2Q4 12 32-14 26 22-2 20-22 18-28-2Z','#fff',6)+S('M-10 3v14M8 1v15',I,3.500));const h=14+o*7;return g(P(`M-30-4Q2 6 34-12 30 ${h}-2 ${h}-26 ${h-2}-30-4Z`,M,6)+F('M-22-1Q4 7 26-6L22 3Q2 12-18 5Z','#fff')+E(-2,h-6,12,5,T,0))}
 if(m=='think'){return g(o?E(6,6,9+o*2,6+o*4,M,6):S('M-8 6q14-8 26 0',I,8))}
 if(m=='joy'||(m=='happy'&&!o)){const h=26+o*5;return g(P(`M-30-6Q0 2 30-6Q30 ${h} 0 ${h}T-30-6Z`,M,6)+F('M-24-2Q0 5 24-2L22 5Q0 11-22 5Z','#fff')+E(0,h-7,13,6,T,0))}
 if(!o)return g(S('M-22 0Q0 20 22 0',I,8));const h=8+o*7,w=17+o*4;return g(P(`M${-w}-4Q0 3 ${w}-4Q${w-2} ${h} 0 ${h}T${-w}-4Z`,M,6)+(o>1?F(`M${-w+6}-1Q0 5 ${w-6}-1L${w-8} 4Q0 9 ${-w+8} 4Z`,'#fff'):'')+E(0,h-4,w*.45,4+o*.6,T,0))}
const hand=(c,k)=>k=='pt'?P('M-6-14L-4-44Q4-54 11-44L13-12Z',c.sk,7)+C(0,0,18,c.sk,8):k=='open'?S('M-10-10L-16-32M2-14L2-38M12-8L20-28',I,17)+S('M-10-10L-16-32M2-14L2-38M12-8L20-28',c.sk,7)+C(0,0,18,c.sk,8)+F('M-12-8h22v14h-22z',c.sk):k=='up'?P('M-8-10Q-10-40 2-42T12-12Z',c.sk,7)+R(-18,-14,36,30,13,c.sk,8):C(0,0,18,c.sk,8);
const chr=(id,m='ok')=>{const c=CAST[id];if(id=='ohm')return ohm(m);const u='b'+(++UID),lx=c.imp?22:Math.min(c.b-20,32),T=torso(c.a,c.b,c.y0,c.y1),lw=c.imp?20:26;
 const shoe=s=>`<g transform="scale(${s} 1)">${c.imp?P(`M${lx-16} 0Q${lx-20}-26 ${lx+4}-26 ${lx+44}-24 ${lx+42} 0Z`,c.shoe):P(`M${lx-20} 0V-16Q${lx-18}-32 ${lx}-32 ${lx+42}-30 ${lx+42} 0Z`,c.shoe)+S(`M${lx-16}-6H${lx+38}`,c.shoe=='#fff'?'#d5c8e0':'#fff',5)}</g>`;
 return `${c.tail?`<g data-r="tail">${S('M30-66C100-60 90-130 132-120',I,20)}${S('M30-66C100-60 90-130 132-120',c.ss,7)}${P('M122-146L160-128 130-98Z',c.ss,7)}</g>`:''}<g data-r="hb" transform="translate(0 ${c.hy})">${c.back||''}</g>
${[-1,1].map(s=>R(s*lx-lw/2,c.y1-16,lw,-c.y1-8,4,c.leg,8)).join('')}${shoe(-1)}${shoe(1)}
<g data-r="bd"><clipPath id="${u}"><path d="${T}"/></clipPath><path d="${T}" fill="${c.sl}"/><g clip-path="url(#${u})">${c.body}</g>${P(T)}${c.over||''}</g>
<g data-r="hd" transform="translate(0 ${c.hy})"><g data-r="in">${c.er&&id!='omar'||id=='omar'?C(-c.w-2,6,16,c.sk)+C(c.w+2,6,16,c.sk)+S(`M${-c.w-4} 2q-6 4-2 9M${c.w+4} 2q6 4 2 9`,c.ss,5):''}
${P(skull(c.w,c.h,c.jaw),c.sk)}${F(`M${c.w*.5} ${-c.h*.72}C${c.w*1.02} ${-c.h*.4} ${c.w*1.04} ${c.h*.66} ${c.w*.34} ${c.h*.9} ${c.w*.8} ${c.h*.5} ${c.w*.84} ${-c.h*.2} ${c.w*.5} ${-c.h*.72}Z`,c.ss,'opacity=".55"')}
${id=='glitch'||c.w<75?'':E(-58,30,13,8,'#ff5d5d',0,'opacity=".35"')+E(58,30,13,8,'#ff5d5d',0,'opacity=".35"')}
${c.front}<g data-r="fc"><g data-r="ey">${eyes(m,0,c.sk,c.ss)}</g>${c.glass||''}<g data-r="br">${brows(m,c)}</g>${id=='glitch'?'':S('M-6 18Q2 10 8 19',c.w<75?I:c.ss=='#633820'?'#3d2012':I,6)}<g data-r="mo">${mouth(m,0,c.my||(id=='walt'?54:41))}</g></g></g></g>
<g data-r="al"></g><g data-r="ar"></g>`};
function ohm(m){const u='b'+(++UID),B='M-74-344Q-74-372-46-372H46Q74-372 74-344V-70Q74-42 46-42H-46Q-74-42-74-70Z';
 return `${[-1,1].map(s=>R(s*34-13,-62,26,46,4,'#4a4254',8)+`<g transform="scale(${s} 1)">${P('M14 0V-14Q16-30 34-30 78-28 78 0Z','#ff8a57')}${S('M18-6H74','#fff',5)}</g>`).join('')}
<g data-r="bd"><g data-r="hd"><g data-r="in">${P('M-30-372v-20q0-12 12-12h36q12 0 12 12v20','#4a4254')}${P('M-88-344Q-88-386-46-386H46Q88-386 88-344V-70Q88-28 46-28H-46Q-88-28-88-70Z','#ff8a57')}<clipPath id="${u}"><path d="${B}"/></clipPath>${F(B,'#ffc93c')}<g clip-path="url(#${u})">${F('M40-380h60v360H30z','#f0ac1c')}</g>${P(B,'none',7)}
${R(-66,-356,132,150,24,'#d6ffe6',7)}${F('M-56-346h40l-34 60h-6z','#fff','opacity=".7"')}
<g data-r="fc" transform="translate(0 -290) scale(.98)"><g data-r="ey">${eyes(m,0,'#d6ffe6','#a5e8c0')}</g><g data-r="br">${brows(m,{})}</g><g data-r="mo">${mouth(m,0,38)}</g></g>
${E(-50,-256,8,5,'#ff5d5d',0,'opacity=".4"')}${E(50,-256,8,5,'#ff5d5d',0,'opacity=".4"')}
${S('M-46-160l10 8M46-160l-10 8M-56-124h10M56-124h-10M0-188v10','#1b1423',6)}<g data-r="dial" transform="translate(0 -126)">${C(0,0,38,'#4a4254',7)}${S('M0-26V-8','#fff',9)}</g>${C(-44,-64,10,'#1b1423',0)}${C(0,-64,10,'#ff5d5d',5)}${C(44,-64,10,'#1b1423',0)}</g></g></g>
<g data-r="al"></g><g data-r="ar"></g>`}
// where each hand goes, for the right side of the drawing (the left is mirrored). [x, y, bend, hand shape]
const POSE={rest:c=>[c.b+20,c.y1-2,10],hip:c=>[c.b-4,c.y1-26,46],wave:c=>[c.w+62,c.hy-6,34,'open'],point:c=>[c.a+78,c.y0+4,18,'pt'],up:c=>[c.w+34,c.hy-64,30],thumb:c=>[c.a+44,c.y0+20,30,'up'],chin:c=>[20,c.hy+c.h+4,46],cheek:c=>[c.w-6,c.hy+44,40],shrug:c=>[c.a+72,c.y0+26,34,'open'],hold:c=>[62,c.y1-34,34],phone:c=>[c.w+4,c.hy+34,46],talk:c=>[c.a+50,c.y0+58,26,'open'],out:c=>[c.a+66,c.y0+44,20]};
// a rig moves one drawn character. draw(t,st) sets only what changed
class Rig{constructor(g,id,o={}){this.id=id;this.o=o;this.c=id=='ohm'?{a:80,b:78,y0:-236,y1:-70,w:88,h:80,hy:-290,sl:'#ff5d5d',long:1,sk:'#ff5d5d',arm:0}:CAST[id];const q=n=>g.querySelector(`[data-r=${n}]`);this.g=g;for(const n of['hd','in','hb','ey','br','mo','al','ar','bd','tail','dial'])this[n]=q(n);this.k={};this.face=null;this.m=null;
  for(const s of['al','ar']){const c=this.c,left=s=='al',col=id=='ohm'?(left?'#ff5d5d':'#4a4254'):c.sl,w=c.arm||17,p=(o.pose||['rest','rest'])[left?0:1],k=POSE[p](c)[3],mir=left?-1:1,wire=id=='ohm';
   this[s].innerHTML=`<path data-a fill="none" stroke="${I}" stroke-width="${wire?19:w*2+3}"/>${c.long?'':`<path data-b fill="none" stroke="${c.sk}" stroke-width="${w*2-13}"/>`}<path data-c fill="none" stroke="${col}" stroke-width="${wire?6:w*2-13}"/>${c.long?'':`<path data-e fill="none" stroke="${I}" stroke-width="${7}"/>`}<g data-h>${wire?`<g transform="rotate(${o.probe||0})">${P('M-13-14Q-13-24 0-24T13-14V24Q13 32 0 32T-13 24Z',col,7)}${P('M-5-24V-52L0-64 5-52V-24Z','#d9dfee',5)}</g>`:`<g transform="scale(${mir} 1)">${hand(c,k)}</g>`}${left?'':o.item||''}</g>`;
   this[s+'x']={a:this[s].children[0],b:c.long?null:this[s].querySelector('[data-b]'),c:this[s].querySelector('[data-c]'),e:this[s].querySelector('[data-e]'),h:this[s].querySelector('[data-h]')}}}
 set(k,el,at,v){if(this.k[k]!==v){this.k[k]=v;el.setAttribute(at,v)}}
 // t clip time, k time since the shot began, en voice 0-3, m mood, on is talking, gx where to look (-1 left, 1 right), still: reduced motion
 draw(t,k,en,m,on,gx,still){const c=this.c,ph=this.id.length*1.700+this.id.charCodeAt(0),w=still?0:t,o=this.o;
  if(m!==this.m){this.m=m;this.ey.innerHTML=eyes(m,0,this.id=='ohm'?'#d6ffe6':c.sk,this.id=='ohm'?'#a5e8c0':c.ss);this.br.innerHTML=brows(m,c);this.pu=this.ey.querySelector('[data-r=pup]');this.op=this.ey.querySelector('[data-r=open]');this.sh=this.ey.querySelector('[data-r=shut]');this.face=null;this.k.bl=null}
  if(this.face!==en){this.face=en;this.mo.innerHTML=mouth(m,en,this.id=='ohm'?36:this.id=='walt'?56:42)}
  const bl=!still&&((t+ph*.37)%3.300)<.12;if(this.op&&this.k.bl!==bl){this.k.bl=bl;this.op.style.display=bl?'none':'';this.sh.style.display=bl?'':'none'}
  if(this.pu){const g=(MOODS[m]||{}).gy||0,x=gx*7+(still?0:Math.sin(t*.9+ph)*1.500);this.set('pu',this.pu,'transform',`translate(${x.toFixed(1)} ${(g+Math.cos(w*1.1+ph)*1).toFixed(1)})`)}
  const nod=on?Math.sin(w*7.300+ph)*2.400+Math.sin(w*3.100)*2:Math.sin(w*1.700+ph)*1.600,lift=on&&!still?-en*2.200:0,br=Math.sin(w*2.600+ph)*1.800;
  const tr=this.id=='ohm'?`rotate(${(nod*.7).toFixed(2)} 0 -40) translate(0 ${lift.toFixed(1)})`:`translate(0 ${(c.hy+lift+br).toFixed(1)}) rotate(${nod.toFixed(2)} 0 ${c.h})`;this.set('hd',this.hd,'transform',tr);if(this.hb)this.set('hb',this.hb,'transform',tr);
  if(this.tail)this.set('tl',this.tail,'transform',`rotate(${(Math.sin(w*4)*9).toFixed(1)} 30 -66)`);if(this.dial)this.set('dl',this.dial,'transform',`translate(0 -126) rotate(${on?(Math.sin(w*4.700)*62).toFixed(1):-38})`);
  for(const s of['al','ar']){const left=s=='al',n=(o.pose||['rest','rest'])[left?0:1],mir=left?-1:1,A=POSE.rest(c),B=POSE[n](c),e=still?1:back((k-.05)/.36);let hx=A[0]+(B[0]-A[0])*e,hy=A[1]+(B[1]-A[1])*e,bd=A[2]+(B[2]-A[2])*e;
   if(n=='wave')hx+=Math.sin(w*11)*13;else if(n=='up'){hy+=Math.sin(w*9+(left?1:0))*9}else if(n=='shrug')hy+=Math.sin(w*3)*3;else if(n!='rest'&&n!='hip'&&n!='chin'&&n!='cheek'&&n!='hold'&&n!='phone'&&on)hy+=Math.sin(w*6.500+(left?2:0))*8;else if(n=='rest'&&on)hy-=Math.abs(Math.sin(w*4+(left?1:0)))*6;else hy+=br;
   const sx=c.a-10,sy=c.y0+28,mx=(sx+hx)/2,my=(sy+hy)/2,L=Math.hypot(hx-sx,hy-sy)||1,nx=-(hy-sy)/L,ny=(hx-sx)/L,sg=nx*1>=0?1:-1,qx=mx+nx*bd*sg*1.300,qy=my+ny*bd*sg*1.300+(n=='up'||n=='wave'?16:0);
   const Q=(u)=>{const v=1-u;return[v*v*sx+2*v*u*qx+u*u*hx,v*v*sy+2*v*u*qy+u*u*hy]},X=this[s+'x'],f=(x,y)=>(x*mir).toFixed(1)+' '+y.toFixed(1),d=`M${f(sx,sy)}Q${f(qx,qy)} ${f(hx,hy)}`;
   this.set(s+'a',X.a,'d',d);if(X.b){this.set(s+'b',X.b,'d',d);const m1=[sx+(qx-sx)*.46,sy+(qy-sy)*.46],p=Q(.46),p1=Q(.44),p2=Q(.5),tl=Math.hypot(p2[0]-p1[0],p2[1]-p1[1])||1,ux=-(p2[1]-p1[1])/tl,uy=(p2[0]-p1[0])/tl,ww=(c.arm||17)-2;this.set(s+'c',X.c,'d',`M${f(sx,sy)}Q${f(...m1)} ${f(...p)}`);this.set(s+'e',X.e,'d',`M${f(p[0]+ux*ww,p[1]+uy*ww)}L${f(p[0]-ux*ww,p[1]-uy*ww)}`)}else this.set(s+'c',X.c,'d',d);
   const ang=n=='wave'?Math.sin(w*11)*10:n=='point'?62:n=='shrug'||n=='talk'?50:n=='up'?12:0,an=this.id=='ohm'?({point:75,wave:15,up:10,rest:160,hip:-60,talk:55,out:80,shrug:60,thumb:10,hold:-70}[n]||0):ang;this.set(s+'h',X.h,'transform',`translate(${f(hx,hy)}) rotate(${(an*mir).toFixed(1)})`)}
 }}
// ---------- props: the house pictures where one fits, chunky drawings on a 100 x 100 field where none does ----------
const c1='#5cb8ff',c2='#2f7fe0',cy='#ffc93c',cp='#ff8fa3',cr='#ff5d73',cu='#c3a6ff',cv='#9a6bea',co='#ff8a57',cg='#7fe0a8',cG='#1fa968',cn='#2b3a66',cw='#fff',cs='#d9dfee';
const p=(d,f,w=6)=>P(d,f,w),c=(x,y,r,f,w=6)=>C(x,y,r,f,w),r=(x,y,w,h,q,f,s=6)=>R(x,y,w,h,q,f,s),l=(d,k=I,w=6)=>S(d,k,w);
const SV={
check:()=>c(50,50,42,cG)+F('M50 8a42 42 0 0 1 0 84 60 60 0 0 0 0-84z','#178a54')+c(50,50,42,'none')+l('M29 52l15 15 28-32',cw,12),
x:()=>c(50,50,42,cr)+F('M50 8a42 42 0 0 1 0 84 60 60 0 0 0 0-84z','#d93a56')+c(50,50,42,'none')+l('M35 35l30 30M65 35L35 65',cw,12),
q:()=>c(50,50,42,cy)+l('M36 40q0-15 15-15t14 13q0 9-14 15v7M51 73h.1',I,10),
list:()=>r(16,10,68,82,10,cw)+r(34,3,32,16,7,cu)+[34,53,72].map((y,i)=>l(`M27 ${y}l5 5 8-10`,cG,6)+l(`M50 ${y}h${[22,17,20][i]}`,I,6)).join(''),
person:()=>p('M12 94q0-40 38-40t38 40z',c1)+p('M38 56l12 14 12-14',cw,5)+c(50,32,24,'#e0a878')+F('M26 30q0-24 24-24t24 24q-10-10-24-10T26 30z','#7a4526')+c(41,34,3.500,I,0)+c(59,34,3.500,I,0)+l('M42 43q8 7 16 0',I,4.500),
team:()=>`<g transform="translate(-8 14) scale(.62)">${SV.person()}</g><g transform="translate(46 14) scale(.62)">${SV.person().replace(c1,cp).replace('#e0a878','#8a5534')}</g><g transform="translate(15 22) scale(.76)">${SV.person().replace(c1,cy).replace('#e0a878','#ffd3ad')}</g>`,
lock:()=>l('M30 46V32a20 20 0 0 1 40 0v14',I,17)+l('M30 46V32a20 20 0 0 1 40 0v14',cs,6)+r(16,42,68,50,12,cy)+F('M62 45h12q7 0 7 8v28q0 8-7 8H60z','#f0ac1c')+c(50,62,7,I,0)+l('M50 64v12',I,7),
key:()=>p('M44 44h46v14h-8v12H70V58H44z',cy)+c(28,51,22,cy)+c(26,51,8,cw),
shield:()=>p('M50 6l38 13v28q0 32-38 47Q12 79 12 47V19z',c1)+F('M50 9l35 12v26q0 29-35 43z',c2)+p('M50 6l38 13v28q0 32-38 47Q12 79 12 47V19z','none')+l('M32 50l13 13 24-27',cw,10),
gear:()=>[0,45,90,135].map(a=>`<g transform="rotate(${a} 50 50)">${r(40,4,20,92,5,cu)}</g>`).join('')+c(50,50,31,cu)+c(50,50,28,cu,0)+c(50,50,13,cw),
clock:()=>c(50,50,42,cy)+c(50,50,31,cw)+l('M50 30v21l14 9',I,7),
paper:()=>p('M16 6h46l22 22v66H16z',cw)+p('M62 6v22h22z',cu)+l('M30 42h40',cp,7)+l('M30 57h40',c1,7)+l('M30 72h26',cy,7),
app:()=>r(8,8,84,84,24,cv)+F('M60 11h12q17 0 17 18v42q0 18-17 18H58z','#7d4ed0')+c(35,36,9,cy,0)+r(52,27,24,18,6,cw,0)+r(26,55,24,18,6,cw,0)+c(64,64,9,cp,0),
cmd:()=>r(5,12,90,74,12,I)+r(9,16,82,14,8,'#4a4254',0)+c(18,23,4,cr,0)+c(30,23,4,cy,0)+c(42,23,4,cg,0)+l('M22 44l13 11-13 11',cg,8)+l('M46 68h26',cw,8),
disc:()=>c(50,50,44,cu)+F('M50 50L82 24A41 41 0 0 1 91 50zM50 50L18 76A41 41 0 0 1 9 50z',cw,'opacity=".6"')+c(50,50,15,cy)+c(50,50,5,I,0),
fire:()=>p('M52 4q30 26 30 56 0 34-32 34T18 62q0-16 12-28 4 11 11 13 5-22 11-43z',co)+F('M50 48q16 14 16 27 0 14-16 14T34 76q0-13 16-28z',cy),
door:()=>l('M6 94h88',I,8)+r(22,6,56,88,6,'#b86f3e')+r(32,18,36,26,4,'#8a4f2b',5)+r(32,54,36,26,4,'#8a4f2b',5)+c(68,50,5,cy,4),
chat:()=>p('M20 10h60q14 0 14 14v30q0 14-14 14H48L28 90V68h-8Q6 68 6 54V24q0-14 14-14z',cg)+[29,50,71].map(x=>c(x,39,5.500,I,0)).join(''),
hand:()=>p('M24 56V30a7 7 0 0 1 13-1V17a7 7 0 0 1 14-1V12a7 7 0 0 1 14 1v13a7 7 0 0 1 13 1v36q0 32-27 32-19 0-29-22L10 50q8-9 14 6z','#ffd3ad')+l('M37 29v18M51 16v28M64 24v22',I,5),
cloud:()=>p('M26 80a22 22 0 0 1-2-44 28 28 0 0 1 54-5 25 25 0 0 1-2 49z',cw)+F('M40 77h36a22 22 0 0 0 3-43q6 26-39 43z',cs),
bigcloud:()=>p('M22 86Q0 84 2 60 4 42 20 40 22 10 52 10 78 10 82 36 100 42 98 64 96 86 76 86z',c1)+F('M50 83h26q18-2 19-20 0-16-14-22 4 26-31 42z',c2),
box:()=>p('M8 32l42-20 42 20v44L50 96 8 76z',co)+F('M50 53l39-19v40L50 92z','#d96a3a')+l('M8 32l42 20 42-20M50 52v44')+p('M28 22l42 20v14l-10 5V47L18 27z',cy,5),
gift:()=>r(12,40,76,54,8,cr)+r(6,28,88,20,6,cp)+F('M42 31h16v60H42z',cy)+l('M42 30v62M58 30v62',I,5)+p('M50 28C30 28 20 8 36 6 46 6 50 28 50 28S54 6 64 6C80 8 70 28 50 28Z',cy),
book:()=>p('M50 22Q30 10 6 16v66q24-6 44 6z',c1)+p('M50 22q20-12 44-6v66q-24-6-44 6z',cw)+l('M62 38q10-4 20-3M62 54q10-4 20-3',cp,6)+l('M18 34q10-1 20 4M18 50q10-1 20 4',cw,6),
globe:()=>c(50,50,42,c1)+F('M26 22q18-6 24 6-8 14-20 14T14 40zM58 44q20-6 30 8-4 24-22 30-10-20-8-38z',cg)+l('M8 50h84M50 8c-28 26-28 58 0 84M50 8c28 26 28 58 0 84',I,4.500)+c(50,50,42,'none'),
trash:()=>p('M20 32h60l-7 62H27z',cs)+r(12,18,76,15,6,c1)+p('M38 18V8h24v10',cw)+l('M40 46l2 34M60 46l-2 34',I,6),
bug:()=>l('M26 40L8 28M74 40l18-12M22 60H4M78 60h18M26 76L10 90M74 76l16 14',I,7)+E(50,60,29,33,cr,6)+F('M50 28v64q26-2 27-32t-27-32z','#d93a56')+E(50,60,29,33,'none',6)+l('M50 32v60',I,5)+p('M30 30q0-18 20-18t20 18z',I)+c(42,24,4,cw,0)+c(58,24,4,cw,0),
eye:()=>p('M4 50q46-56 92 0-46 56-92 0z',cw)+c(50,50,20,c1)+c(50,50,9,I,0)+c(56,44,4,cw,0),
house:()=>p('M16 46h68v48H16z',cw)+F('M54 48h27v43H54z',cs)+p('M4 50L50 8l46 42-10 8-36-32-36 32z',cr)+r(40,62,20,32,3,co)+r(64,58,12,14,2,cy,4),
building:()=>r(18,6,64,88,6,c1)+F('M56 9h20q3 0 3 3v79H56z',c2)+[20,40,60].map(y=>r(28,y,14,12,2,cy,4)+r(56,y,14,12,2,cy,4)).join('')+r(42,78,16,16,2,I,0),
cabinet:()=>r(18,6,64,88,8,cv)+[14,41,68].map(y=>r(26,y,48,20,4,cu,5)+l(`M42 ${y+10}h16`,I,6)).join(''),
plug:()=>l('M38 8v20M62 8v20',I,11)+p('M22 28h56v16q0 24-28 24T22 44z',cv)+l('M50 68q0 16-14 16T22 94',I,14)+l('M50 68q0 16-14 16T22 94',cv,3),
wave:()=>r(4,14,92,72,14,I)+l('M14 50q6-26 12 0t10 0q6-44 13 0t10 0q5-18 10 0t16 0',cy,8),
bell:()=>p('M50 8q30 4 30 40l10 28H10l10-28Q20 12 50 8z',cy)+F('M56 11q22 6 22 36l8 26H56q10-30 0-62z','#f0ac1c')+p('M38 78a12 12 0 0 0 24 0z',co)+c(50,8,5,cy,5),
undo:()=>l('M32 36h26a22 22 0 0 1 0 46H28',I,22)+l('M32 36h26a22 22 0 0 1 0 46H28',cg,10)+p('M38 10L8 36l30 26z',cg),
robot:()=>l('M50 20V8',I,7)+c(50,8,7,cr,5)+r(6,40,14,26,5,cu)+r(80,40,14,26,5,cu)+r(16,20,68,60,18,c1)+r(26,32,48,30,12,I,0)+c(39,46,6,cy,0)+c(61,46,6,cy,0)+l('M40 71h20',I,6),
phone:()=>r(24,4,52,92,14,cv)+r(31,16,38,62,5,'#8fd0ff',5)+F('M36 74l20-54h9v54z','#bfe6ff')+c(50,87,4,I,0),
phone2:()=>p('M8 42q42-40 84 0l-5 18-22-6V42q-15-6-30 0v12l-22 6z',cr)+p('M26 52h48l12 40H14z',cr)+c(50,72,13,cw,5)+c(50,72,4,I,0),
bulb:()=>p('M34 68C8 46 20 8 50 8s42 38 16 60z',cy)+l('M42 40l8 8 8-8M50 48v18',co,6)+r(34,68,32,16,5,cs)+l('M42 92h16',I,7),
desk:()=>l('M16 52v42M84 52v42',I,11)+r(4,40,92,15,5,co)+r(28,10,44,26,5,c1)+l('M50 36v6',I,8)+r(74,26,12,14,3,cy,5),
drum:()=>r(6,30,88,40,20,c2)+F('M26 33h48v10H26z',cg)+r(6,30,88,40,20,'none')+l('M24 31v38M76 31v38',I,6)+r(0,42,10,16,3,cs,5)+r(90,42,10,16,3,cs,5),
zzz:()=>l('M12 60h22L12 90h22',cv,10)+l('M42 34h26L42 66h26',c2,11)+l('M70 8h22L70 36h22',I,10),
hammer:()=>`<g transform="rotate(35 50 50)">${r(42,34,16,62,6,co)}${p('M18 10h52q14 0 14 14l-14 8v6H18q-6 0-6-6V16q0-6 6-6z',cs)}</g>`,
shredder:()=>r(24,4,52,40,4,cw)+l('M34 16h32M34 28h32',c1,5)+r(8,38,84,24,8,cv)+l('M20 50h60',I,7)+[24,37,50,63,76].map((x,i)=>l(`M${x} 66v${[24,18,28,16,24][i]}`,I,10)+l(`M${x} 66v${[24,18,28,16,24][i]}`,cw,3)).join(''),
ups:()=>r(16,8,68,86,10,cn)+r(26,18,48,22,5,cg,5)+l('M34 29h.1M46 29h.1M58 29h12',I,6)+p('M55 46L36 70h13l-5 18 20-26H51z',cy,5),
thermo:()=>c(50,50,44,cw)+c(50,50,31,I,0)+l('M28 62a26 26 0 1 1 44 0',co,6)+`<text x="50" y="60" font-size="28" font-weight="900" text-anchor="middle" fill="#fff">72</text>`,
micro:()=>r(4,18,92,64,9,cs)+r(13,28,52,44,6,I,0)+E(39,58,18,6,co,0)+F('M26 54q13-22 26 0z',cy)+l('M75 32h10M75 44h10',I,6)+c(80,62,7,cr,5),
kitchen:()=>r(10,34,80,60,8,cs)+r(22,56,56,28,5,I,0)+F('M28 80q8-18 14-6 8-16 14 0 8-10 14 6z',co)+[26,42,58,74].map(x=>c(x,45,4,I,0)).join('')+r(28,8,44,18,6,cr)+l('M72 14h18',I,8)+l('M16 32h68',I,8),
dough:()=>E(50,66,44,24,'#ffe9b8',6)+F('M20 72q30 22 62 0-6 16-32 16T20 72z','#f2cf86')+l('M28 58q12-10 26-6',cw,6)+`<g transform="rotate(-18 50 26)">${r(22,16,56,18,8,co)}${r(8,21,14,8,4,cr,5)}${r(78,21,14,8,4,cr,5)}</g>`,
pizza:()=>p('M8 26L50 96 92 26Q50 4 8 26Z',cy)+p('M4 22Q50-8 96 22l-7 13Q50 12 11 35Z','#c9793a')+c(38,42,8,cr,4)+c(62,46,8,cr,4)+c(50,68,7,cr,4),
photo:()=>r(6,12,88,76,8,cw)+r(15,21,70,50,4,c1,5)+c(67,34,7,cy,0)+F('M18 68l20-26 16 18 10-9 18 17z',cG),
magnet:()=>p('M12 10h24v44q0 14 14 14t14-14V10h24v44q0 38-38 38T12 54z',cr)+p('M12 10h24v16H12zM64 10h24v16H64z',cs),
ghost:()=>p('M14 94V46a36 36 0 0 1 72 0v48l-12-11-12 11-12-11-12 11-12-11z',cw)+c(38,46,6,I,0)+c(62,46,6,I,0)+E(50,63,7,9,I,0),
taxi:()=>p('M2 68q0-16 12-18l14-4 12-20h28l14 20 10 4q8 2 8 18v6H2z',cy)+r(40,12,22,13,4,cw,5)+p('M38 46h16V32H45zM60 46h16L67 32h-7z','#8fd0ff',5)+l('M6 60h88',I,4)+c(26,74,12,cn)+c(74,74,12,cn)+c(26,74,3,cs,0)+c(74,74,3,cs,0),
truck:()=>r(2,20,58,50,5,co)+p('M60 36h20l18 18v16H60z',cw)+p('M68 43h9l9 11H68z','#8fd0ff',4)+c(22,74,12,cn)+c(78,74,12,cn)+c(22,74,3,cs,0)+c(78,74,3,cs,0),
heart:()=>p('M50 92C-10 52 10 8 34 12q13 2 16 17 3-15 16-17c24-4 44 40-16 80z',cr)+l('M26 28q-6 4-6 13',cw,7),
drink:()=>p('M22 30h56l-9 64H31z',co)+F('M54 33h20l-8 58H54z','#e2611b')+l('M50 44L62 6h16',I,8)+c(76,28,15,cy)+l('M76 14v28M62 28h28',I,3),
wrench:()=>p('M18 94L6 82l40-40q-7-24 14-36l3 18 14 6 13-11q4 26-20 33L30 82z',cs),
money:()=>r(4,22,92,56,9,cG)+r(13,31,74,38,5,cg,0)+c(50,50,17,cw,5)+l('M57 43q-14-5-14 2t14 7-14 4M50 38v24',I,4.500),
skull:()=>p('M12 46a38 38 0 0 1 76 0q0 16-14 24v20H26V70Q12 62 12 46z',cw)+c(35,48,10,I,0)+c(65,48,10,I,0)+l('M42 78v12M58 78v12M50 60v5',I,6),
music:()=>l('M32 76V20l48-12v56',I,9)+p('M32 20l48-12v14L32 34z',cu)+E(22,78,14,11,cv,6)+E(70,66,14,11,cv,6),
drop:()=>p('M50 4q30 40 30 60a30 30 0 0 1-60 0Q20 44 50 4z',c1)+l('M34 64q0 14 12 18',cw,7),
light:()=>F('M52 30L98 8v84L52 70z','#ffe08a')+p('M34 26h18v48H34z',cy)+r(4,36,32,28,6,cr)+l('M14 50h8',cw,7),
beam:()=>r(4,30,34,40,8,cr)+l('M40 50h56',I,16)+l('M40 50h54',cr,6)+l('M12 42h14M12 56h14',cw,5)+[[-1],[1]].map(([s])=>l(`M88 ${50+s*18}l8 ${s*10}M72 ${50+s*18}l4 ${s*10}`,I,5)).join(''),
label:()=>p('M6 28h60l28 22-28 22H6z',cy)+c(74,50,6,cw,5)+l('M18 42h34M18 58h24',I,7),
ear:()=>p('M26 44q0-36 28-36t28 32q0 18-16 30-6 26-24 24-14-2-14-16',cu)+l('M40 46q0-22 15-22t14 17q0 10-12 16t-9 14',I,6),
bolt:()=>p('M60 4L16 58h26l-8 38 50-56H56z',cy)+F('M58 12L28 52h18z','#ffe9a6'),
gauge:()=>p('M6 72a44 44 0 0 1 88 0v8q0 6-6 6H12q-6 0-6-6z',cw)+l('M20 70a30 30 0 0 1 12-24',cg,11)+l('M40 42a30 30 0 0 1 22 1',cy,11)+l('M70 48a30 30 0 0 1 10 22',cr,11)+l('M50 74L70 50',I,8)+c(50,74,8,I,0),
card:()=>r(4,20,92,60,11,c1)+F('M4 34h92v14H4z',I)+r(14,58,20,12,3,cy,4)+l('M60 65h24',cw,6)+r(4,20,92,60,11,'none'),
badge:()=>r(14,24,72,68,10,cw)+r(40,8,20,24,5,cy)+c(36,54,11,'#e0a878',5)+p('M20 80q0-14 16-14t16 14z',c1,5)+l('M62 50h14M62 64h14M62 78h10',cv,6),
rain:()=>p('M26 58a20 20 0 0 1-2-40 26 26 0 0 1 50-2 21 21 0 0 1 2 42z',cs)+l('M30 70l-8 20M52 70l-8 20M74 70l-8 20',c2,8),
folder:()=>p('M6 24q0-8 8-8h22l10 12h40q8 0 8 8v44q0 8-8 8H14q-8 0-8-8z',cy)+F('M9 42h82v38q0 5-5 5H14q-5 0-5-5z','#ffe08a')+l('M6 42h88',I,5),
foldlock:()=>SV.folder()+`<g transform="translate(46 40) scale(.52)">${SV.lock().replace(cy,cr).replace('#f0ac1c','#d93a56')}</g>`,
pc:()=>r(2,16,64,46,7,cv)+r(10,24,48,30,4,c1,5)+F('M14 50l16-22h12L26 50z','#8fd0ff')+l('M34 62v14M18 80h32',I,8)+r(70,12,28,72,6,cn)+l('M78 26h12M78 38h12',c1,5)+c(84,66,5,cy,4),
server:()=>[8,37,66].map((y,i)=>r(12,y,76,26,7,i%2?cv:c2)+c(26,y+13,5,i==1?cy:cg,0)+c(40,y+13,5,i==2?cy:cg,0)+l(`M56 ${y+13}h20`,I,6)).join(''),
switch:()=>r(4,32,92,38,9,c2)+[14,34,54,74].map(x=>r(x,46,13,14,2,I,0)+c(x+6,40,2.600,cg,0)).join('')+l('M14 74v6M86 74v6',I,8),
projector:()=>r(4,30,84,42,10,cw)+c(64,51,16,cv)+c(64,51,8,'#8fd0ff',4)+l('M16 44h20M16 56h20',I,6)+l('M20 72v10M74 72v10',I,8)+F('M84 42l14-8v34l-14-8z',cy),
search:()=>c(42,42,30,'#8fd0ff')+l('M28 36q4-10 14-12',cw,7)+l('M65 65l24 24',I,20)+l('M66 66l22 22',cy,9),
ink:()=>r(14,26,72,66,9,cn)+r(34,10,32,18,5,cu)+E(50,62,20,20,c1,5),store:()=>p('M14 44h72v50H14z',cw)+r(24,58,20,36,3,co,5)+r(54,58,24,18,3,'#8fd0ff',5)+p('M10 12h80l8 26q-9 12-18 0-9 12-18 0-9 12-18 0-6 8-12 0-6 8-12 0-9 12-18 0z',cr)};
// icon name in the script -> house picture
const PIC={laptop:'laptop',hdd:'hdd35',ssd:'ssd25',ram:'dimm',battery:'battery',board:'matx',cable:'rj45',cables:'cablemess',monitor:'lcd',tv:'lcd',router:'routerbox',mail:'mail',camera:'poecam',printer:'laser',usb:'flash',gpu:'gpu',fan:'fan',psu:'psu',bat:'coincell',cpu:'cores',sat:'gps',tower:'tower',cardr:'tappay',wall:'firewall',firewall:'firewall',strip:'stripoff',crimp:'crimper',toner:'tonerprobe',keyb:'keyboard',road:'narrow',cafe2:'cafe',house2:'building',cloud2:'elastic',
 'laptop!dark':'blankmon','monitor!dark':'blankmon','tv!dark':'blankmon','pc!dark':'blankmon','pc!blue':'bluescreen','paper!line':'pr-line','paper!garb':'pr-garble'};
// what a label is about can pick a better picture. '~' means one of the drawings above
const LAB=[[/^SO-DIMM/,'sodimm2'],[/^DDR5/,'ecc'],[/^(M\.2|NVMe)$/,'m2'],[/^(USB-C|Same plug)/,'usbc'],[/^(End 1|End 2|One cable|Network cable)/,'rj45'],[/^(Copper|Ethernet)/,'utp'],[/^(Cable, TV|TV lines)/,'coax'],[/^(Fiber|Multimode)/,'multi'],[/^Single-mode/,'single'],[/^Laser/,'~beam'],[/^Stripper|^Strip$/,'stripper'],[/^Punchdown/,'punchtool'],[/^Toner( sticks)?$/,'toner'],[/^Thermal/,'receipt'],[/^Impact/,'dotmatrix'],[/^Inkjet/,'inkhead'],[/^Fuser/,'fuser'],[/^Paste$/,'paste'],[/^Cooler/,'sink'],[/^TN/,'fast'],[/^IPS/,'gamut'],[/^OLED/,'oled'],[/^Bluetooth/,'headset'],[/^NFC/,'tappay'],[/^(Badg)/,'nfcbadge'],[/^(Swollen)/,'ph-swell'],[/^Hot$/,'ph-hot'],[/^Container$/,'containers'],[/^(VM$|Virtual machine|Hypervisor)/,'vminside'],[/^(Sandbox|Test it)/,'sandbox'],[/^MDM/,'mdm'],[/^MX$/,'srvmail'],[/^(Backup$|Offsite|1 offsite)/,'cloudfiles'],[/^VPN/,'vpntunnel'],[/^TPM/,'tpm'],[/^ATX/,'matx'],[/^Socket/,'lga'],[/^(Something you are|Same fingerprint|Hash)/,'finger'],[/^Egress/,'egress'],[/^Clicking/,'drivenoise'],[/^Jitter/,'jitter'],[/^Burning/,'pcsmoke'],[/^Beeps/,'pcbeep'],[/^DSL/,'phoneline'],[/^TCP/,'tcp'],[/^UDP/,'udp'],[/^Live call/,'headset'],[/^(Doorbells|Smart devices)/,'iot'],[/^PoE switch/,'switchbox'],[/^(Trojan|Looks like a gift)/,'~gift'],[/^(2\.4 GHz, far|Wi-Fi 5|WEP)/,'wifiold'],[/^(5 GHz|6 GHz|WPA3$)/,'wifinew'],[/^Type 1,/,'type1'],[/^Type 2,/,'type2'],[/^(Shredding)/,'~shredder'],[/^(Analyzer)/,'wifiscan'],[/^(Boot order)/,'bios'],[/^(Safe Mode|Guards)/,'guard'],[/^(PC looks|Register 1)/,'offlinepc'],[/^Quiet week|^Back to normal/,'~cloud'],[/^Holiday/,'~bigcloud'],[/^(Email)$/,'mail'],[/^Private|^(Home|LAN)$/,'~house'],[/^Official store/,'~store'],[/^Board$/,'~team'],[/^(1\. Verify|6\. Scan|Check it)/,'~search'],[/^(COPE)/,'~building'],[/^Diskmgmt|^Disk Management/i,'hdd25'],[/^Data$/,'~folder']];
const BASE=(()=>{try{return new URL('.',document.currentScript.src).href}catch(e){return ''}})(),USED=new Set;
const pick=(n,lab)=>{if(lab)for(const[q,v]of LAB)if(q.test(lab)&&!(v=='~team'&&n!='person')&&!(v=='matx'&&n!='board')&&!(v=='toner'&&n!='ink'))return v;return PIC[n]||'~'+(n=='folder!lock'?'foldlock':n.split('!')[0])};
// draws prop n in a square of side s around (x, y)
const art=(n,x,y,s,lab)=>{const v=pick(n,lab);if(v[0]=='~'){const f=SV[v.slice(1)];if(!f)throw Error('no icon '+n);return `<g class="ic" transform="translate(${x-s*.46} ${y-s*.46}) scale(${s*.92/100})">${f()}</g>`}USED.add(v);return `<image class="ic" href="${BASE}video/pics/${v}.webp" x="${x-s/2}" y="${y-s/2}" width="${s}" height="${s}"/>`};
// ---------- scenes. A frame is 720 x 1280. Pictures and words live between y 130 and 880 and x 60 and 660, captions sit at y 983 ----------
const PAL={1:[['#ff8fa3','#ffb8c4'],['#5cb8ff','#a3d8ff'],['#ffc93c','#ffe08a'],['#c3a6ff','#dccbff'],['#ff8a57','#ffb491']],2:[['#5cb8ff','#a3d8ff'],['#ff8fa3','#ffb8c4'],['#ff8a57','#ffb491'],['#c3a6ff','#dccbff']]},CH=['#5cb8ff','#ffc93c','#ff8fa3','#7fe0a8','#c3a6ff','#ff8a57'];
let MC=null,MW=new Map;const wide=(s,z,w=900)=>{const k=w+s;let v=MW.get(k);if(v==null){MC=MC||document.createElement('canvas').getContext('2d');MC.font=`${w} 100px Gabarito,Figtree,system-ui,sans-serif`;MW.set(k,v=MC.measureText(s).width)}return v*z/100};
const fit=(s,m,z,w)=>Math.min(z,z*m/wide(s,z,w));
const wrap=(s,m,z,w)=>{const o=[''];for(const a of String(s).split(' ')){const q=(o[o.length-1]+' '+a).trim();if(wide(q,z,w)>m&&o[o.length-1])o.push(a);else o[o.length-1]=q}return o};
// the biggest type that fits a box
const block=(s,m,h,z,w=900,lh=1)=>{for(;z>16;z-=2){const L=wrap(s,m,z,w);if(L.length*z*lh<=h&&L.every(l=>wide(l,z,w)<=m))return{z,L}}return{z:16,L:wrap(s,m,16,w)}};
const tx=(x,y,s,z,w=900,f=I,a='middle',m='')=>`<text class="tx" x="${x}" y="${y}" font-size="${z}" font-weight="${w}" fill="${f}" text-anchor="${a}" ${m}>${esc(s)}</text>`;
// lines of text centred on y (or starting at y with top)
const lines=(b,x,y,w=900,f=I,a='middle',lh=1,top=0)=>b.L.map((l,i)=>tx(x,(top?y+b.z*.8:y-(b.L.length-1)*b.z*lh/2+b.z*.34)+i*b.z*lh,l,b.z,w,f,a)).join('');
const pop=(at,h,x,y,k='pop')=>`<g data-p="${at.toFixed(2)},${x},${y},${k}">${h}</g>`,bob=(h,a,f,ph=0,ro=0,x=360,y=500)=>`<g data-b="${a},${f},${ph},${ro},${x},${y}">${h}</g>`,spin=(h,v,x,y)=>`<g data-s="${v},${x},${y}">${h}</g>`;
const hash=s=>{let h=2166136261;for(const x of String(s))h=Math.imul(h^x.charCodeAt(0),16777619);h^=h>>>13;h=Math.imul(h,0x5bd1e995);return(h^h>>>15)>>>0};
const smile=(x,y,s,m)=>`<g data-f transform="translate(${x} ${y}) scale(${s})" ${''}><g class="ye"><ellipse cx="-34" rx="11" ry="14" fill="#fff"/><ellipse cx="34" rx="11" ry="14" fill="#fff"/></g><path d="M-20 ${m?44:28}q20 ${m?-20:20} 40 0" fill="none" stroke="#fff" stroke-width="8"/></g>`;
const BIG='x="-3000" y="-1500" width="6720" height="4300"';
const rays=(x,y,f,n=12,o=.55)=>{let d='';for(let i=0;i<n;i++){const a=i/n*Math.PI*2,b=a+Math.PI/n,R=2600;d+=`M${x} ${y}L${(x+R*Math.cos(a)).toFixed(0)} ${(y+R*Math.sin(a)).toFixed(0)}L${(x+R*Math.cos(b)).toFixed(0)} ${(y+R*Math.sin(b)).toFixed(0)}Z`}return spin(`<path d="${d}" fill="${f}" opacity="${o}"/>`,5,x,y)};
const ROOM={home:['bgtv'],office:['bgcallroom','bgoffice'],shop:['bgcafe'],server:['bgcloset'],school:['bgmeeting'],street:['bgdoors'],desert:['bgfarm'],bench:['bger']};
const BG={dom:([b,l])=>`<rect ${BIG} fill="${b}"/><circle data-c="0" cx="133" cy="190" r="547" fill="${l}"/>`,
 right:([b,l])=>`<rect ${BIG} fill="${b}"/><circle data-c="1" cx="620" cy="620" r="500" fill="${l}"/>`,
 low:([b,l])=>`<rect ${BIG} fill="${b}"/><circle data-c="2" cx="360" cy="980" r="620" fill="${l}"/>`,
 mid:([b,l])=>`<rect ${BIG} fill="${l}"/><circle data-c="1" cx="360" cy="470" r="345" fill="${b}"/>`,
 rays:([b,l],y=470)=>`<rect ${BIG} fill="${b}"/>${rays(360,y,l)}`,
 dark:()=>`<rect ${BIG} fill="${I}"/><circle data-c="0" cx="133" cy="190" r="547" fill="#33263f"/>`,
 night:()=>`<rect ${BIG} fill="#15233f"/><circle data-c="0" cx="140" cy="330" r="330" fill="#43305f"/><circle data-c="1" cx="620" cy="380" r="270" fill="#1d4c70"/>`,
 dots:([b,l])=>{let d='';for(let y=0;y<16;y++)for(let x=-24;x<34;x++)d+=`M${x*90+(y%2)*45} ${y*90-60}h.1`;return `<rect ${BIG} fill="${b}"/><path d="${d}" stroke="${l}" stroke-width="40" stroke-linecap="round" fill="none"/>`},
 beach:()=>`<rect ${BIG} fill="#8fd8ff"/><circle data-c="0" cx="560" cy="300" r="110" fill="#ffe08a"/><rect x="-3000" y="640" width="6720" height="150" fill="#2f9fe0"/><path d="M-1200 652q60-34 120 0${'t120 0'.repeat(26)}" fill="none" stroke="#fff" stroke-width="12"/><rect x="-3000" y="780" width="6720" height="2000" fill="#ffe0a0"/><path d="M-3000 780h6720" stroke="${I}" stroke-width="8"/>`,
 room:(q,n)=>{const v=n.replace(/^/,'');USED.add(v);return `<rect ${BIG} fill="${q[0]}"/><image href="${BASE}video/pics/${v}.webp" x="-62" y="-60" width="844" height="1400" preserveAspectRatio="xMidYMid slice"/>`}};
const topOf={maya:142,dana:122,marcus:128,priya:188,leo:126,kim:130,omar:122,grace:150,nadia:142,hale:94,walt:84,ruth:172,glitch:160,ohm:104};
const hyOf=id=>id=='ohm'?-290:CAST[id].hy,hhOf=id=>id=='ohm'?80:CAST[id].h;
// ---- moods and moves
const FX={zzz:'worried',wow:'joy',q:'think',x:'shock',ghost:'shock',bolt:'shock',ok:'happy',evil:'sly',sad:'sad',music:'joy',light:'happy',fire:'angry',skull:'shock',run:'worried',heart:'joy',beep:'worried',battery:'worried',sweat:'worried',drop:'think',shieldx:'happy',money:'sly',eye:'think',bell:'shock',chat:'ok'};
const HEAR={joy:'happy',happy:'happy',sad:'worried',worried:'worried',shock:'shock',angry:'worried',sly:'angry',think:'ok',ok:'ok'};
const MOVE={ok:[['rest','talk'],['hip','talk'],['hip','point'],['talk','talk'],['rest','thumb']],happy:[['hip','thumb'],['up','rest'],['talk','talk'],['rest','wave'],['hip','point']],joy:[['up','up'],['up','up'],['cheek','cheek']],worried:[['cheek','cheek'],['shrug','shrug'],['rest','chin']],sad:[['shrug','shrug'],['rest','rest'],['cheek','rest']],shock:[['cheek','cheek'],['up','up'],['out','out']],angry:[['hip','point'],['hip','hip'],['up','point']],sly:[['hip','chin'],['hip','thumb'],['wave','hip']],think:[['hip','chin'],['shrug','shrug'],['hip','chin']]};
const moodOf=(who,l)=>{const f=l.c.fx;if(who=='glitch'){if(f=='sad')return'sad';if(f=='x')return'angry';if(f=='sweat')return'worried';if(f=='run')return'joy';return'sly'}if(f=='x'&&who!='maya'&&who!='ohm')return'sad';if(f=='q'&&(who=='maya'||who=='ohm'))return'ok';if(f&&FX[f])return FX[f];if(/^(Stop|Never|Wrong|No[.,o])|dangerous|Don't/.test(l.t)&&/!/.test(l.t))return'shock';if(/!/.test(l.t))return'happy';if(/\?$/.test(l.t)&&who!='maya')return'think';return hash(l.t)%3?'ok':'happy'};
// effects that hang in the air around someone
const AIR={q:['q'],sweat:['drop'],sad:['drop'],zzz:['zzz'],heart:['heart'],wow:null,ok:['check'],x:['x'],ghost:['ghost'],bolt:['bolt'],music:['music'],light:['light'],fire:['fire'],skull:['skull'],run:['clock'],beep:['bell'],battery:['battery'],drop:['drop'],shieldx:['shield'],money:['money'],eye:['eye'],bell:['bell'],chat:['chat'],evil:null};
const spark=(x,y,s,f=cy)=>`<path transform="translate(${x} ${y}) scale(${s})" d="M0-50Q14-14 50 0 14 14 0 50-14 14-50 0-14-14 0-50Z" fill="${f}" stroke="${I}" stroke-width="${6/s}"/>`;
const ticks=(x,y,R,f=cy)=>[-52,-26,0,26,52].map(a=>`<g transform="translate(${x} ${y}) rotate(${a})"><path d="M-9 ${-R}L-5 ${-R+34}H5L9 ${-R}Z" fill="${f}" stroke="${I}" stroke-width="6"/></g>`).join('');
const confetti=(sd,at)=>{let h='';for(let i=0;i<18;i++){const q=hash(sd+i),x=40+q%640,d=(q>>>8)%90/100;h+=`<g data-d="${(at+d).toFixed(2)},${x},${(q>>>5)%2?1:-1},${260+q%170}"><rect x="-10" y="-16" width="20" height="32" rx="5" fill="${CH[i%6]}" stroke="${I}" stroke-width="5"/></g>`}return h};
function air(fx,sd,at,x,y,R,top){if(!fx)return'';if(fx=='wow')return pop(at+.05,ticks(x,y,Math.max(R+34,(top||0)+14)),x,y)+confetti(sd,at);if(fx=='evil')return pop(at+.1,bob(spark(x-R-10,y-R*.5,.9,'#b6f03c')+spark(x+R+20,y-R*.2,.7,'#b6f03c'),8,3,0),x,y);
 const v=(AIR[fx]||[fx])[0];if(!v)return'';const A=[[x+R+44,y-R*.55,150,14],[x-R-44,y-R*.2,120,-12],[x+R+34,y+R*.62,96,-8]];return A.slice(0,fx=='ok'||fx=='battery'||fx=='chat'||fx=='shieldx'||fx=='light'||fx=='run'||fx=='money'?1:3).map(([a,b,s,ro],i)=>{a=Math.max(60+s/2,Math.min(660-s/2,a));return pop(at+.12+i*.16,bob(`<g transform="rotate(${ro} ${a} ${b})">${art(v,a,b,s)}</g>`,9,2.300,i*2,3,a,b),a,b)}).join('')}
// ---- building blocks. `ch` places a rig: x, feet height y, scale, who, mood, pose
const ch=(S,id,x,y,s,m,pose,o={})=>{const n=S.rigs.length;S.rigs.push({id,x,y,s,m,pose,gx:o.gx||0,flip:o.flip,item:o.item,probe:o.probe});return `<g ${o.shadow===0?'':''}data-rig="${n}" data-in="${o.from||'up'},${o.at!=null?o.at.toFixed(2):''}" transform="translate(${x} ${y}) scale(${s})">${s<2&&o.from!='no'&&!o.sh?`<ellipse cx="0" cy="2" rx="96" ry="13" fill="${I}" opacity=".22"/>`:''}${chr(id,m)}</g>`};
const chip=(name,x,y,at,o={})=>{const z=o.z||46,w=wide(name,z)+52,a=o.a||0;return pop(at,`<g transform="translate(${x} ${y}) rotate(${a})"><rect x="0" y="${-z*.86}" width="${w}" height="${z*1.720}" rx="${z*.86}" fill="${I}"/>${tx(w/2,z*.34,name,z,900,cy)}</g>`,x+w/2,y)};
const nameOf=id=>CAST[id].n;
const portrait=(S,id,x,y,R,m,f,o={})=>{const u='c'+(++UID),s=R*.9/(hhOf(id)+topOf[id]*.55);return `<clipPath id="${u}"><circle cx="${x}" cy="${y}" r="${R}"/></clipPath><circle cx="${x}" cy="${y}" r="${R}" fill="${f}"/><g clip-path="url(#${u})">${ch(S,id,x,y+R*.12-hyOf(id)*s,s,m,o.pose||['rest','rest'],{from:'no',gx:o.gx})}</g><circle cx="${x}" cy="${y}" r="${R}" fill="none" stroke="${I}" stroke-width="10"/>`};
const pose=(m,sd)=>{const a=MOVE[m]||MOVE.ok;return a[hash(sd)%a.length]};
const cam=(h,z=1)=>`<g data-cam="${z}">${h}</g>`;
// every scene returns the picture; S carries the clip, line and shot
const X={
close(S){const id=S.who,m=S.m,s=Math.min(2.800,Math.max(2.100,560/(topOf[id]+78))),hy=150+Math.min(topOf[id],150)*s,x=360+(S.sd%2?-24:24),fy=hy-hyOf(id)*s,ps=pose(m,S.sd+'p');
 return cam(ch(S,id,x,fy,s,m,ps,{gx:S.sd%2?.5:-.5})+air(S.fx,S.sd,S.a,x,hy,96*s,topOf[id]*s)+(S.first?chip(nameOf(id),70,815,S.a+.3,{a:-4,z:56}):''))},
react(S){const id=S.who,s=id=='ohm'?3:3.100,hy=490,x=360,fy=hy-hyOf(id)*s;return cam(ch(S,id,x,fy,s,S.m,['rest','rest'],{gx:0,from:'zoom'})+air(S.fx,S.sd,S.a,x,hy-30,200)+(S.first?chip(nameOf(id),70,800,S.a+.3,{a:-4,z:56}):''),1.6)},
hold(S){const id=S.who,s=Math.min(2.350,Math.max(1.900,470/(topOf[id]+78))),hy=150+Math.min(topOf[id],150)*s,fy=hy-hyOf(id)*s,c=id=='ohm'?{y1:-70}:CAST[id],py=Math.min(750,fy+(c.y1-50)*s);
 return cam(ch(S,id,360,fy,s,S.m,['hold','hold'])+pop(S.a+.18,bob(art(S.p,360,py,300),6,2.200,0,2,360,py),360,py,'up')+air(S.fx,S.sd,S.a,360,hy,96*s,topOf[id]*s)+(S.first?chip(nameOf(id),70,825,S.a+.3,{a:-5,z:50}):''))},
bubble(S){const id=S.who,L=S.sd%2,x=L?505:215,s=id=='hale'?1.450:1.620,fy=1096,bx=L?66:290,t=hyOf(id)*s+fy-topOf[id]*s,top=150,H=Math.min(300,Math.max(236,t-top+10)),w=364,cx=bx+w/2,cy0=top+H/2,tail=L?`M${bx+w-140} ${top+H-10}L${bx+w-40} ${top+H+70}L${bx+w-66} ${top+H-20}Z`:`M${bx+140} ${top+H-10}L${bx+40} ${top+H+70}L${bx+66} ${top+H-20}Z`;
 return cam(ch(S,id,x,fy,s,S.m,pose(S.m,S.sd+'p'),{gx:L?-.8:.8})+pop(S.a+.1,`<path d="${tail}" fill="#fff" stroke="${I}" stroke-width="12"/><rect x="${bx}" y="${top}" width="${w}" height="${H}" rx="60" fill="#fff" stroke="${I}" stroke-width="10"/><path d="${tail}" fill="#fff"/>`+pop(S.a+.25,bob(art(S.p||AIR[S.fx]?.[0]||'chat',cx,cy0,Math.min(H-34,240)),5,2.400,1,3,cx,cy0),cx,cy0),L?bx+w-60:bx+60,top+H)+(S.first?chip(nameOf(id),L?70:460,838,S.a+.35,{a:L?-4:4,z:46}):''),.8)},
two(S){const a=S.pair[0],b=S.pair[1],pr=S.p&&S.p!='-',s=pr?1.380:1.620,fy=pr?1092:1106,md=q=>q==S.who?S.m:HEAR[S.m]||'ok',ps=q=>q==S.who?pose(S.m,S.sd+'p').map(k=>k=='shrug'?'talk':k):['rest','rest'],y0=pr?300:0;
 return cam((pr?pop(S.a+.05,`<circle cx="360" cy="290" r="150" fill="#fff" stroke="${I}" stroke-width="10"/>`+bob(art(S.p,360,290,212),5,2.100,0,3,360,290),360,290):'')+ch(S,a,190,fy,s,md(a),ps(a),{gx:.9,from:'left'})+ch(S,b,532,fy,s,md(b),ps(b),{gx:-.9,from:'right'})+(S.first?chip(nameOf(S.who),S.who==a?66:430,pr?500:200,S.a+.3,{a:S.who==a?-4:4,z:44}):''))},
comic(S){const a=S.pair[0],b=S.pair[1],u='k'+(++UID),q=S.q,up=S.who==a,md=k=>k==S.who?S.m:HEAR[S.m]||'ok',D=up?80:-80,c1a='M-3000-1500H'+(410+D)+'L'+(310+D)+' 2800H-3000Z',f=(id,x,g)=>{const on=id==S.who,s=on?2:1.320,hy=on?430:470;return ch(S,id,x,hy-hyOf(id)*s+(id=='ruth'||id=='glitch'?60:0),s,md(id),on?['rest',S.m=='joy'?'up':'talk']:['rest','rest'],{gx:g,from:g>0?'left':'right'})};
 return cam(`<clipPath id="${u}"><path d="${c1a}"/></clipPath><clipPath id="${u}b"><path d="M${410+D}-1500H3720V2800H${310+D}Z"/></clipPath><g clip-path="url(#${u})"><rect ${BIG} fill="${q[1]}"/>${f(a,up?230:165,.8)}</g><g clip-path="url(#${u}b)"><rect ${BIG} fill="${q[0]==CH[0]?'#ffc93c':'#5cb8ff'}"/>${f(b,up?572:500,-.8)}</g><path d="M${410+D}-1500L${310+D} 2800" stroke="${I}" stroke-width="16"/>`+(S.fx&&AIR[S.fx]?pop(S.a+.2,bob(art(AIR[S.fx][0],up?560:160,215,120),7,2.500,0,5,up?560:160,215),up?560:160,215):'')+(S.first?chip(nameOf(S.who),up?70:400,800,S.a+.3,{a:up?-4:4,z:50}):''),.3)},
beauty(S){const id=S.who,L=S.sd%2,y=395;return cam(pop(S.a,`<circle cx="360" cy="${y}" r="236" fill="#fff" stroke="${I}" stroke-width="12"/>`,360,y)+pop(S.a+.1,bob(art(S.p,360,y,380),8,1.800,0,3,360,y),360,y,'stamp')+pop(S.a+.35,spark(130,240,.9)+spark(600,560,.7,cp),360,y)+pop(S.a+.45,spark(604,220,.6,cg),604,220)+pop(S.a+.2,portrait(S,id,L?170:550,745,118,S.m,S.q[2]||cy,{gx:L?.6:-.6}),L?170:550,745)+(S.first?chip(nameOf(id),L?310:226,770,S.a+.4,{z:44}):'')+(S.fx&&S.fx!='q'&&AIR[S.fx]?pop(S.a+.5,bob(art(AIR[S.fx][0],L?590:130,640,110),6,2.500,0,4,L?590:130,640),L?590:130,640):'')+(S.fx=='wow'?confetti(S.sd,S.a):''))},
call(S){const a=S.pair[0],b=S.pair[1],on=S.who==a,big=[on?215:505,420],sm=[on?540:180,450],o=on?b:a,cc=on?cu:cy;let bars='';for(let i=0;i<34;i++)bars+=`<rect data-w="${i}" x="${98+i*15.600}" y="640" width="8" height="60" rx="4" fill="${cc}"/>`;
 return tx(360,196,'Help desk',36,800,'#b9c8e6')+`<text class="tx" data-t0 x="360" y="236" font-size="30" font-weight="800" fill="#7fe0a8" text-anchor="middle">0:00</text>`+`<circle data-pulse cx="${big[0]}" cy="${big[1]}" r="172" fill="none" stroke="${cc}" stroke-width="8"/>`+portrait(S,S.who,...big,150,S.m,cc,{gx:on?.6:-.6,pose:['rest',S.who=='ohm'?'rest':'phone']})+`<g opacity=".6">${portrait(S,o,...sm,104,HEAR[S.m]||'ok',on?cy:cu,{gx:on?-.6:.6})}</g>`+tx(big[0],612,nameOf(S.who),38,900,'#fff')+tx(sm[0],596,nameOf(o),28,800,'#8fa3c8')+bars+(S.p&&S.p!='-'?pop(S.a+.2,`<rect x="230" y="720" width="260" height="150" rx="36" fill="#fff" stroke="${I}" stroke-width="8"/>`+art(S.p,360,795,126),360,795):S.fx&&AIR[S.fx]?pop(S.a+.2,bob(art(AIR[S.fx][0],360,790,120),5,2.500,0,4,360,790),360,790):'')},
// ---- boards
board(S){return BOARD[S.v](S)},
term(S){const L=S.c.s.split(' / ').map(x=>x.trim()),z=Math.min(60,...L.map(l=>540/(Math.max(...l.split(' ').length>3?wrap(l,540,46,900).map(q=>q.length):[l.length])*.602)));const all=[];L.forEach((l,i)=>{const n=Math.floor(532/(Math.max(z,28)*.602)),o=[''];for(const w of l.split(' ')){const q=(o[o.length-1]+' '+w).trim();if(q.length>n&&o[o.length-1])o.push(w);else o[o.length-1]=q}o.forEach((q,j)=>all.push([q,i,j]))});
 const Z=Math.max(z,28),H=Math.max(300,all.length*Z*1.450+126),y=S.peek?Math.min(470,870-H):250;let k=0;const pk=S.peek?peek(S,y+20):'';
 return cam(pk+pop(S.a,`<rect x="66" y="${y}" width="588" height="${H}" rx="34" fill="${I}" stroke="#fff" stroke-width="8"/><path d="M70 ${y+64}V${y+38}q0-34 34-34h512q34 0 34 34v26z" fill="#4a4254"/>${[cr,cy,cg].map((q,i)=>c(104+i*36,y+34,11,q,0)).join('')}`,360,y+H/2)+all.map(([l,i,j],n)=>{const at=S.a+.35+i*Math.min(1.300,(S.b-S.a)*.32)+j*.2,cmdl=/^[$]|^net use|^sfc|^echo/.test(l)||(j&&/^[$]|^net use|^sfc/.test(all[n-1][0]));k++;return `<text class="tx" data-ty="${at.toFixed(2)}" x="94" y="${y+76+(n+.75)*Z*1.450}" font-size="${Z}" font-weight="700" style="font-family:ui-monospace,Menlo,Consolas,'DejaVu Sans Mono',monospace" fill="${cmdl?cg:'#fff'}" xml:space="preserve">${esc(l)}</text>`}).join(''),.3)},
note(S){const L=S.c.s.split(' / '),n=L.length,y=S.peek?450:210,H=S.peek?410:480,h=(H-110)/n;return cam((S.peek?peek(S,y+20):'')+pop(S.a,`<g transform="rotate(-2 360 ${y+H/2})"><path d="M80 ${y}H640V${y+H-80}L560 ${y+H}H80Z" fill="#ffe08a" stroke="${I}" stroke-width="10"/><path d="M640 ${y+H-80}H560V${y+H}Z" fill="#fff" stroke="${I}" stroke-width="10"/><path d="M340 ${y-34}h40l-6 40h-28z" fill="${cr}" stroke="${I}" stroke-width="7"/><circle cx="360" cy="${y-34}" r="28" fill="${cr}" stroke="${I}" stroke-width="8"/>${L.map((l,i)=>{const b=block(l,500,h-6,n==1?92:n==2?70:52,900,1.050);return pop(S.a+.3+i*Math.min(1.100,(S.b-S.a)*.7/n),lines(b,360,y+46+h*(i+.5),900,n>1&&i==n-1?'#b3203a':I,'middle',1.050),360,y+46+h*(i+.5))}).join('')}</g>`,360,y+H/2,'stamp'),.4)},
words(S){const id=S.who,W=S.c.s||S.clip.t,b=block(W,580,300,132,900,.980),h=b.L.length*b.z*.980,s=1.500,y0=160,top=y0+h+30,fy=Math.max(1096,top+topOf[id]*s-hyOf(id)*s),x=S.sd%2?470:250,dark=S.v;
 return cam(ch(S,id,x,fy,s,S.m,pose(S.m=='ok'?'happy':S.m,S.sd+'p'),{gx:x>360?-.4:.4})+b.L.map((l,i)=>pop(S.a+i*.22,tx(66,y0+b.z*.8+i*b.z*.980,l,b.z,900,dark?cy:I,'start','letter-spacing="-1.5"'),66,y0+b.z*.5+i*b.z,'left')).join('')+pop(S.a+.4,spark(x>360?170:560,Math.max(top+70,640),.8,cp),x>360?170:560,Math.max(top+70,640)),.5)},
remember(S){const id=S.who,P0=S.c.k.split(/(?<=[.?!])\s+(?=\w)/),n=P0.length,top=330,g=16,tot=520,wt=P0.map(q=>Math.max(16,q.length)),sum=wt.reduce((a,b)=>a+b,0),off=hash(S.clip.id)%6;let y=top;
 return cam(tx(66,240,'Remember',84,900,S.g=='beach'?I:cy,'start','letter-spacing="-2"')+pop(S.a+.05,portrait(S,id,566,206,88,'happy',S.q[0],{gx:-.5}),570,212)+P0.map((q,i)=>{const H=(tot-g*(n-1))*(.35/n+.65*wt[i]/sum),b=block(q,520,H-26,n==1?84:64,900,1.040),yy=y;y+=H+g;return pop(S.a+.15+i*Math.min(.5,(S.b-S.a)*.2),`<rect x="66" y="${yy.toFixed(1)}" width="588" height="${H.toFixed(1)}" rx="32" fill="${CH[(off+i*2)%6]}"/>`+lines(b,360,yy+H/2,900,I,'middle',1.040),360,yy+H/2,i%2?'right':'left')}).join(''),.3)},
// ---- the first beat
title(S){const cl_=S.clip,idea=cl_.kind=='idea',v=S.v,q=S.q,b=block(cl_.t,588,v==2?210:250,idea?112:124,900,.960),pill=`Core ${cl_.exam}, ${cl_.s}`,g=idea?(S.sd%2?'maya':'ohm'):cl_.g,yT=214,h=b.L.length*b.z*.960,y1=yT+h+26;
 const head=chip(pill,66,172,S.a-.2,{z:28})+b.L.map((l,i)=>pop(S.a-.3+i*.08,tx(66,yT+b.z*.8+i*b.z*.960,l,b.z,900,I,'start','letter-spacing="-2"'),66,yT+b.z*.5,'soft')).join('');
 if(v==0){const it=cl_.hook,N=it.length,w=Math.min(196,(588-14*(N-1))/N),x0=360-(w*N+14*(N-1))/2,y=Math.max(y1+20,520),H=300;return head+it.map((o,j)=>pop(S.a-.1+j*.09,bob(face(x0+j*(w+14),y,w,H,CH[(j+(q[0]==CH[0]?1:0))%6],o,0),6,3,j*1.300),x0+j*(w+14)+w/2,y+H/2,'up')).join('')}
 const s=idea?1.700:g=='hale'?1.550:1.720,x=S.sd%3?250:470,pr=cl_.p!='-'?cl_.p:cl_.hook[0]?cl_.hook[0].i:'bulb',lab=cl_.p=='-'&&cl_.hook[0]?cl_.hook[0].f:'',px=x<360?530:190,fy=Math.max(1120,y1+topOf[g]*s-hyOf(g)*s+10),py=Math.max(y1+150,650),m=idea?'happy':S.gm;
 return ch(S,g,x,fy,s,m,idea?['hip',x<360?'point':'thumb']:pose(m,S.sd),{gx:x<360?.8:-.8,at:S.a-.3})+pop(S.a+.02,`<circle cx="${px}" cy="${py}" r="122" fill="#fff" stroke="${I}" stroke-width="10"/>`+bob(art(pr,px,py,176,lab),6,2.400,0,4,px,py),px,py)+head+(idea?'':'')}
};
// dark card with a little face, a coloured panel, a picture and a label
function face(x,y,w,H,f,o,at,m){const pw=w-22,ih=Math.min(pw-24,H*.42),top=y+(w>240?92:70),ph=H-(top-y)-11,hasD=o.d&&!o.nd,tb=block(o.t,pw-16,hasD?ph*.24:ph*.36,w>300?64:w>240?52:42),dh=hasD?block(o.d,pw-20,ph*.27,w>300?38:30,700,1.040):null,art_=Math.min(ph-(tb.L.length*tb.z)-(dh?dh.L.length*dh.z*1.040+8:0)-34,pw-20);const cx=x+w/2;let ty=top+12+art_+8;
 return `<rect x="${x}" y="${y}" width="${w}" height="${H}" rx="30" fill="${I}"/>${smile(cx,y+(w>240?46:36),w>240?.72:.6,o.x)}<rect x="${x+11}" y="${top}" width="${pw}" height="${ph}" rx="20" fill="${f}"/>${art(o.i,cx,top+12+art_/2,art_,o.f)}${lines(tb,cx,ty,900,I,'middle',1,1)}${dh?lines(dh,cx,ty+tb.L.length*tb.z+6,700,I,'middle',1.040,1):''}`}
function peek(S,y){const id=S.who,s=id=='ohm'?1.050:1.250,hy=y-hhOf(id)*s-16;return ch(S,id,360,hy-hyOf(id)*s,s,S.m,['rest','rest'],{from:'up'})+air(S.fx&&S.fx!='wow'?S.fx:'',S.sd,S.a,360,hy,110)}
const bar=S=>{if(S.clip.kind!='idea')return{h:'',y:190,H:670};const b=block(S.clip.t,588,150,84,900,.980);return{h:b.L.map((l,i)=>tx(66,150+b.z*.8+i*b.z*.980,l,b.z,900,I,'start','letter-spacing="-1.5"')).join(''),y:Math.round(150+b.L.length*b.z*.980+34),get H(){return 872-this.y}}};
const tone=(o,i,off=0)=>o.x?'#ff8fa3':o.k?'#7fe0a8':CH[(i+off)%6];
const arrow=(x,y,ro,at)=>pop(at,`<g transform="translate(${x} ${y}) rotate(${ro})"><circle r="34" fill="${cy}" stroke="${I}" stroke-width="8"/><path d="M-14 0H12M2-12L14 0 2 12" fill="none" stroke="${I}" stroke-width="9"/></g>`,x,y);
const BOARD={
// cards side by side, with the speaker looking over the top or a headline
cards(S){const it=S.it,n=it.length,B=bar(S),pk=!B.h,y=pk?(n>2?500:470):B.y,H=pk?(n>2?360:400):Math.min(n>2?420:480,B.H),g=n>2?12:20,w=Math.min(n==1?360:320,(588-g*(n-1))/n),x0=360-(w*n+g*(n-1))/2,off=S.off;
 return cam((pk?peek(S,y+20):B.h)+it.map((o,i)=>pop(o.at,bob(face(x0+i*(w+g),y,w,H,tone(o,i,off),o),4,2.500,i*1.500),x0+i*(w+g)+w/2,y+H/2,'up')).join('')+(S.chain?it.slice(1).map((o,i)=>arrow(x0+(i+1)*(w+g)-g/2,y+H*.5,0,o.at+.1)).join(''):''),.3)},
rows(S){const it=S.it,n=it.length,B=bar(S),pk=!B.h&&S.v2,y0=pk?470:B.h?B.y:n>3?210:250,Hh=(pk?400:B.h?Math.min(B.H,n*190):n>3?650:560),g=14,h=Math.min(178,(Hh-g*(n-1))/n);
 return cam((pk?peek(S,y0+16)+`<rect x="48" y="${y0-16}" width="624" height="${it.length*(h+g)-g+32}" rx="44" fill="#ece4f4" stroke="${I}" stroke-width="10"/>`:B.h)+it.map((o,i)=>{const y=y0+i*(h+g),ic=h-20,x=66+ic+30,m=588-ic-30-24,tb=block(o.t,m,o.d?h*.5:h*.8,o.d?60:64),db=o.d?block(o.d,m,h*.38,38,700,1):null,ty=o.d?y+h*.3:y+h/2;const on=f=>`<rect x="66" y="${y}" width="588" height="${h}" rx="${Math.min(34,h*.28)}" fill="${f?I:'#fff'}"/><rect x="76" y="${y+10}" width="${ic}" height="${ic}" rx="24" fill="${tone(o,i,S.off)}"/>${art(o.i,76+ic/2,y+10+ic/2,ic*.84,o.f)}${lines(tb,x,ty,900,f?'#fff':I,'start')}${db?lines(db,x,y+h*.72,700,f?'#fff':I,'start'):''}`;
  return pop(o.at,`<g data-on="${o.at.toFixed(2)},${(it[i+1]?it[i+1].at:1e6).toFixed(2)}">${on(1)}</g><g data-off="${o.at.toFixed(2)},${(it[i+1]?it[i+1].at:1e6).toFixed(2)}">${on(0)}</g>`,360,y+h/2,'left')+(S.chain&&i?arrow(66+10+ic/2,y-g/2,90,o.at+.1).replace(/r="34"/,'r="24"').replace('stroke-width="8"','stroke-width="6"').replace('M-14 0H12M2-12L14 0 2 12','M-10 0H8M0-9L9 0 0 9'):'')}).join(''),.3)},
// two halves of the screen
split(S){const it=S.it,q=S.q,off=S.off,mid=505,f=[tone(it[0],0,off),tone(it[1],1,off)];if(f[0]==f[1])f[1]='#fff';return it.map((o,i)=>{const cy_=i?700:318,L=i%2,ix=L?510:206,tb=block(o.t,310,o.d?110:170,76),db=o.d?block(o.d,310,100,40,700,1.040):null,tx0=L?66:344,H=tb.L.length*tb.z+(db?db.L.length*db.z*1.040+10:0),y=cy_-H/2,edge=i?`M-3000 ${mid+200}L3720 ${mid-200}V2800H-3000Z`:`M-3000-1500H3720V${mid-200}L-3000 ${mid+200}Z`;
  return pop(i?o.at-.05:S.a-.5,`<path d="${edge}" fill="${f[i]}" ${i?`stroke="${I}" stroke-width="14"`:''}/>`,360,i?1500:0,i?'rise':'none')+pop(o.at,bob(art(o.i,ix,cy_,264,o.f),5,2.200,i*2,3,ix,cy_),ix,cy_)+pop(o.at+.12,lines(tb,tx0,y,900,I,'start',1,1)+(db?lines(db,tx0,y+tb.L.length*tb.z+8,700,I,'start',1.040,1):''),tx0+140,cy_,L?'left':'right')}).join('')+(S.chain?arrow(360,mid,90,it[1].at+.15):'')},
poster(S){const o=S.it[0],B=bar(S),pk=!B.h,y=pk?460:B.y,H=pk?410:Math.min(500,B.H),L=S.sd%2;
 if(!pk){const w=350,x=L?66:304,id=S.who,s=1.150;return cam(B.h+ch(S,id,L?560:160,Math.max(1070,y+topOf[id]*s-hyOf(id)*s+20),s,S.m,['rest',L?'rest':'point'],{gx:L?-.8:.8})+pop(o.at,bob(face(x,y,w,H,tone(o,0,S.off),o),5,2.200,0),x+w/2,y+H/2,'up'),.4)}
 return cam(peek(S,y+20)+pop(o.at,`<rect x="110" y="${y}" width="500" height="${H}" rx="44" fill="${I}"/><rect x="124" y="${y+14}" width="472" height="${H-28}" rx="32" fill="${tone(o,0,S.off)}"/>`+(()=>{const tb=block(o.t,440,o.d?64:100,66),db=o.d?block(o.d,440,64,38,700,1):null,th=tb.L.length*tb.z+(db?db.L.length*db.z+6:0),a=H-28-th-40;return bob(art(o.i,360,y+24+a/2,a,o.f),4,2.200,0,3,360,y+24+a/2)+lines(tb,360,y+24+a+8,900,I,'middle',1,1)+(db?lines(db,360,y+24+a+14+tb.L.length*tb.z,700,I,'middle',1,1):'')})(),360,y+H/2,'up'),.4)},
grid(S){const it=S.it,B=bar(S),n=it.length,g=16,w=(588-g)/2,y0=B.h?B.y:180,h=Math.min(330,((B.h?B.H:690)-g)/2);return cam(B.h+it.map((o,i)=>{const last=n==3&&i==2,x=last?66:66+(i%2)*(w+g),y=y0+(i>>1)*(h+g),ww=last?588:w,tb=block(o.t,last?320:w-32,o.d?46:h*.32,46),db=o.d?block(o.d,last?320:w-32,h*.27,36,700,1.020):null,th=tb.L.length*tb.z+(db?db.L.length*db.z*1.020+4:0),a=Math.min(h-th-44,190);
  return pop(o.at,`<rect x="${x}" y="${y}" width="${ww}" height="${h}" rx="34" fill="${tone(o,i,S.off)}" stroke="${I}" stroke-width="10"/>`+(last?art(o.i,190,y+h/2,Math.min(200,h-50),o.f)+lines(tb,310,y+h/2-th/2,900,I,'start',1,1)+(db?lines(db,310,y+h/2-th/2+tb.L.length*tb.z+4,700,I,'start',1.020,1):''):art(o.i,x+w/2,y+18+a/2,a,o.f)+lines(tb,x+w/2,y+h-th-20,900,I,'middle',1,1)+(db?lines(db,x+w/2,y+h-th-20+tb.L.length*tb.z+4,700,I,'middle',1.020,1):'')),x+ww/2,y+h/2,'stamp')+(S.chain&&i?arrow(i==2?360:360,i==2?y0+h+g/2:y+h/2,i==2?(n==4?135:90):0,o.at+.1):'')}).join(''),.3)},
// a path that zigzags down
path(S){const it=S.it,n=it.length,B=bar(S),y0=B.h?B.y:180,g=n>2?26:40,h=Math.min(250,((B.h?B.H:690)-g*(n-1))/n),w=470;return cam(B.h+it.map((o,i)=>{const L=i%2,x=L?654-w:66,y=y0+i*(h+g),tw=Math.min(h,196),ic=tw-30,m=w-tw-26,tb=block(o.t,m,o.d?h*.5:h-40,50),db=o.d?block(o.d,m,h*.38,34,700,1.020):null,th=tb.L.length*tb.z+(db?db.L.length*db.z+4:0),ty=y+h/2-th/2;
  return pop(o.at,`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="36" fill="${I}"/><rect x="${x+12}" y="${y+12}" width="${tw-18}" height="${h-24}" rx="26" fill="${tone(o,i,S.off)}"/>${art(o.i,x+tw/2+3,y+h/2,ic*.82,o.f)}`+lines(tb,x+tw+10,ty,900,'#fff','start',1,1)+(db?lines(db,x+tw+10,ty+tb.L.length*tb.z+4,700,'#fff','start',1.020,1):''),x+w/2,y+h/2,L?'right':'left')+(S.chain&&i?arrow(360,y-g/2,L?60:120,o.at+.12):'')}).join(''),.3)}
};
// ---------- captions: a few words at a time, the spoken one in yellow ----------
const GLUE=[/\bRAID (?:\d+|zero|one|five|six|ten)\b/g,/\bWi-Fi \d\b/g,/\b[Tt]ype (?:\d|one|two)\b/g,/\b[\d.,]+ (?:GHz|GB|TB|km|V|W|volts|gigs|meters|PCs)\b/g,/\bsfc \/scannow/g,/\bbootrec \/rebuildbcd/g,/\b[Nn]et use\b/g,/\b[Pp]ort \d+/g,/\btwo point four\b/g,/\bSFC scan now\b/g,/\bAll in One\b/g,/\bMac OS\b/g];
const LONG={'169.254':22,'802.11':20,'172.16':20,'172.31':20,'192.168':22,'127.0.0.1':20,'8.8.8.8':14,'3389':18,'443':13,'22':8,'744':14,DHCP:12,DNS:9,SSH:9,HTTPS:13,NFC:9,RDP:9,VPN:9,USB:9,MDM:9,CYOD:12,BYOD:12,COPE:5,PoE:8,UPS:8,SLA:8,SOP:8,WPA:12,WPA2:14,WPA3:14,WEP:5,NTFS:12,SFC:9,PCL:9,TCP:9,UDP:9,GPT:9,MBR:9,LCD:9,OLED:6,SSD:9,SSDs:10,CPU:9,'2.4':9,'3.3':9,exFAT:7,FAT32:12,ipconfig:11,tracert:10};
const weigh=w=>w.split('\u00a0').reduce((a,q)=>{const b=q.replace(/[^\w.]|\.$/g,'');return a+(LONG[b]||Math.max(2,b.length))+1},0)+(/[.?!]$/.test(w)?5:/[,:]$/.test(w)?3:0);
// when each word is said. e holds how open the mouth is every 0.08 s, so the pauses in it pin the sentences down
function timing(l,e){let s=l.t;for(const g of GLUE)s=s.replace(g,m=>m.replace(/ /g,'\u00a0'));const W=s.split(' '),m=W.map(weigh),n=W.length,at=Array(n+1);at[0]=l.a;at[n]=l.b;let i0=0;
 const runs=[];for(let i=Math.ceil(l.a/.08)+2,z=0;i<=l.b/.08;i++){if(e[i]==='0')z++;else{if(z>1)runs.push([(i-z)*.08,i*.08]);z=0}}
 const fill=(p,q)=>{let sum=0;for(let i=p;i<q;i++)sum+=m[i];let c=at[p];for(let i=p;i<q;i++){if(i>p)at[i]=c;c+=m[i]/sum*(at[q]-at[p])}};
 fill(0,n);for(let i=0;i<n-1;i++)if(/[.?!,:]$/.test(W[i])){const g=at[i+1],hard=!/[,:]$/.test(W[i]);let b=null;for(const r of runs){const d=Math.abs(r[1]-g)-(r[1]-r[0])*1.500;if(r[1]>at[i0]+.12*(i+1-i0)&&r[1]<l.b-.1*(n-1-i)&&Math.abs(r[1]-g)<(hard?.75:.45)&&(b==null||d<b[0]))b=[d,r[1]]}if(b){at[i+1]=b[1];fill(i0,i+1);i0=i+1;fill(i0,n)}}
 const G=[[]];W.forEach((w,i)=>{const g=G[G.length-1],len=g.reduce((a,q)=>a+W[q].length+1,0);if(g.length&&(g.length>=(len<9?4:3)||len+w.length>17||/[.,?!:]$/.test(W[g[g.length-1]])))G.push([]);G[G.length-1].push(i)});
 return{W:W.map(w=>w.replace(/\u00a0/g,' ')),at,G}}
const capOf=(T,t)=>{let g=0;while(g+1<T.G.length&&t>=T.at[T.G[g+1][0]]-.04)g++;let on=T.G[g][0];for(const i of T.G[g])if(t>=T.at[i]-.04)on=i;return[g,on]};
const CZ=85,CW=456;
function capHtml(T,g,on){const Q=T.G[g].map(i=>({i,u:T.W[i].toUpperCase().replace(/[.,:]+$/,'')}));let rows=[Q];const full=r=>r.map(q=>q.u).join(' ');if(Q.length>1&&wide(full(Q),CZ)>CW){let b=null;for(let k=1;k<Q.length;k++){const w=Math.max(wide(full(Q.slice(0,k)),CZ),wide(full(Q.slice(k)),CZ));if(!b||w<b[0])b=[w,k]}rows=[Q.slice(0,b[1]),Q.slice(b[1])]}
 const z=Math.min(CZ,...rows.map(r=>fit(full(r),CW,CZ))),sp=z*.36,o=[];rows.forEach((r,j)=>{const w=r.reduce((a,q)=>a+wide(q.u,z),0)+sp*(r.length-1);let x=-w/2;const y=(j-(rows.length-1)/2)*z*1.020+z*.35;for(const q of r){const ww=wide(q.u,z),h=q.i===on;o.push([h,`<g transform="translate(${(x+ww/2).toFixed(1)} ${y.toFixed(1)})"${h?' data-now':''}><text class="cap" text-anchor="middle" font-size="${z.toFixed(1)}" font-weight="900" fill="${h?'#ffe81f':'#fff'}" stroke="#000" stroke-width="${(z*.2).toFixed(1)}" stroke-linejoin="round" paint-order="stroke">${esc(q.u)}</text></g>`]);x+=ww+sp}});
 return o.sort((a,b)=>a[0]-b[0]).map(q=>q[1]).join('')}
// ---------- the plan: which scene each line gets. Everything comes from the clip's id, so a clip always looks the same ----------
const FILES=[],CLIPS=(window.TOONS&&TOONS.clips||[]).map(([id,t,g,p_,bg,o,d,l,e])=>{const[,x,s,k]=/^up-(\d)-([\d.]+)(-i\d+)?$/.exec(id),f=`voice/${x}-${s}.mp3`;if(!FILES.includes(f))FILES.push(f);return{id,exam:+x,s,kind:k?'idea':'story',t,g,p:p_,bg,o,d,l,e,f}});
const cues=s=>{const o={};if(s)s.split(/;(?=(?:bg|p|b|s|fx|k):)/).forEach(q=>{const i=q.indexOf(':');o[q.slice(0,i)]=q.slice(i+1)});return o};
const items=b=>b.split(/[>|](?=\w+=)/).map(q=>{const i=q.indexOf('='),f=q.slice(i+1),n=q.slice(0,i),j=f.indexOf(', ');return{i:n,f,t:j>0?f.slice(0,j):f,d:j>0?f.slice(j+2,j+3).toUpperCase()+f.slice(j+3):'',x:n=='x',k:n=='check'}});
const FAR=['up-1-2.1','up-1-2.7','up-2-2.8','up-2-3.4','up-2-4.7','up-2-4.9'];// people who are on the phone, not in the room
const norm=s=>s.toLowerCase().replace(/[^a-z0-9.]/g,'').replace(/\.$/,'');
function when(it,T,l){// each card lands when its word is said, or evenly when it isn't
 const w=T.W.map(norm);let from=0,last=-1;const at=it.map(o=>{const ks=(o.t+' '+o.d).split(' ').map(norm).filter(q=>q.length>2||/\d/.test(q));for(let i=from;i<w.length;i++)if(ks.some(k=>w[i]==k||(k.length>3&&w[i].length>3&&(w[i].startsWith(k.slice(0,Math.max(4,k.length-2)))||k.startsWith(w[i].slice(0,Math.max(4,w[i].length-2))))))){from=i+1;return T.at[i]-.08}return null});
 const n=it.length,D=l.b-l.a,lim=l.b-Math.min(1,D*.3);if(at[0]==null||at[0]>l.a+D*.6)at[0]=l.a+.05;for(let i=1;i<n;i++)if(at[i]==null){let j=i;while(j<n&&at[j]==null)j++;const z=j<n?at[j]:Math.max(at[i-1]+.3,l.a+D*.72);for(let k=i;k<j;k++)at[k]=at[i-1]+(z-at[i-1])*(k-i+1)/(j-i+(j<n?1:0))}
 for(let i=0;i<n;i++){at[i]=Math.min(at[i],lim-(n-1-i)*.25);if(i)at[i]=Math.max(at[i],at[i-1]+.25)}it.forEach((o,i)=>o.at=at[i]);return it}
function plan(C){if(C.plan)return C.plan;const idea=C.kind=='idea',q=PAL[C.exam][C.s[0]-1],h=hash(C.id),acc=[CH.map((q,i)=>[q,['#a3d8ff','#ffe08a','#ffb8c4','#b9f5d0','#dccbff','#ffb491'][i]]).filter(v=>v[0]!=q[0]&&v[0]!='#7fe0a8')][0];
 const L=C.l.map(([w,a,b,t,c_])=>({who:w=='M'?'maya':w=='O'?'ohm':C.g,a,b,t,c:cues(c_)}));const out=[],seen={},hook=[],rm=ROOM[C.bg]||ROOM.office,room=rm[h%rm.length];
 for(const l of L){l.T=timing(l,C.e);if(l.c.b){l.it=when(items(l.c.b),l.T,l);l.chain=/>\w+=/.test(l.c.b)&&!/\|\w+=/.test(l.c.b);for(const o of l.it)if(hook.length<3&&!hook.some(z=>z.t==o.t||pick(z.i,z.f)==pick(o.i,o.f))&&!o.x&&o.t.length<15&&!/^(An?|Not|This|All|What|Who|When|Old|New|Your?|It|Then|\d) |^(When|Who|Home|Original|\d+\. )/.test(o.t))hook.push({...o,nd:1})}}
 C.hook=hook;C.L=L;let kind='',bg='',bv='',prop=C.p&&C.p!='-'?C.p:'';
 const add=(l,i,a,b,k,o={})=>{const sd=hash(C.id+'/'+out.length+k),pal=k=='react'||(sd%5==0&&k!='board'&&k!='title')?acc[sd%acc.length]:q;
  let B={title:['dom','right','rays','low'],close:['dom','right','rays','low','dots','room','mid'],react:['rays','dots'],hold:['rays','dom','low','room','mid'],bubble:['dom','right','low','room'],two:['room','room','dom','right'],comic:['dom'],beauty:['rays','dots'],call:['night'],board:['dom','right','low','dots'],term:['dom','right','low'],note:['right','dom','dots'],words:['dom','low','rays'],remember:['dark']}[k];
  if(k=='title'&&o.v==0)B=['dom'];if(o.v===true)B=['dark'];if(idea)B=B.filter(z=>z!='room').concat(k=='two'?['low']:[]);let g=B[sd%B.length];if(g==bg&&B.length>1)g=B[(B.indexOf(g)+1)%B.length];if(g==bg&&B.length>2)g=B.find(z=>z!=bg);if(l&&l.c.bg)g='beach';
  bg=g;kind=k;out.push({l,i,a,b,k,sd,q:[...pal,acc[(sd>>>4)%acc.length][0]],g,room,...o})};
 const first=l=>{const f=!seen[l.who];seen[l.who]=1;return f};
 let tv=h%5;const mood0=L[0]?moodOf(L[0].who,L[0]):'ok';tv=(idea?hook.length>1&&tv<3:hook.length>2&&tv<1)?0:1+tv%2;add(null,-1,-1,L[0].a-.06,'title',{v:tv,gm:mood0});
 L.forEach((l,i)=>{const a=l.a-.06,b=L[i+1]?L[i+1].a-.06:C.d+9,D=l.b-l.a,own=l.c.p;if(own)prop=own;const m=moodOf(l.who,l),prev=L[i-1],guest=idea?'maya':C.g,
   pair=idea?['maya','ohm']:l.who==guest?[guest,prev&&prev.who!=guest?prev.who:(L[i+1]&&L[i+1].who!=guest?L[i+1].who:'maya')]:hash(C.id+i)%4==0&&prev&&prev.who!=guest&&prev.who!=l.who?['maya','ohm']:[guest,l.who],
   base=()=>({m,fx:l.c.fx||'',p:prop,pair,first:first(l)}),far=FAR.includes(C.id);
  const talk=(x,y,ok)=>{const f=l.c.fx,icon=f&&AIR[f]&&!/^(sad|sweat|run)$/.test(f)&&AIR[f];let c_=ok&&own?['hold','beauty','bubble','two']:['close','two','close',...(idea?['two']:['comic']),...(icon?['bubble']:[]),...(f&&f!='q'&&f!='ok'?['react','react']:[]),...(y-x<2.600?['react']:[]),...(prop&&!idea?['two']:[])];if(far)c_=c_.concat(ok&&own?['call']:['call','call','call']);
    if(l.c.bg)c_=own?['hold','close']:['close'];let k=c_[hash(C.id+'.'+i+'.'+x.toFixed(2))%c_.length];if(k==kind){const z=c_.filter(q=>q!=kind);if(z.length)k=z[hash(C.id+i)%z.length]}
    const o=base();if(k=='bubble'&&!(ok&&own))o.p=icon?'':prop||'chat';if(k=='two'&&!(ok&&own))o.p=icon?icon[0]:prop||(hook[0]?hook[0].i:'bulb');if(k=='call'&&!own)o.p='';add(l,i,x,y,k,o)};
  // a good place to cut: where a sentence or a caption ends
  const cut=(x)=>{let b_=null;l.T.G.forEach((g,j)=>{if(!j)return;const t=l.T.at[g[0]]-.06,e=/[.?!,:]$/.test(l.T.W[g[0]-1])?0:.6,d=Math.abs(t-x)+e;if(b_==null||d<b_[0])b_=[d,t]});return b_?b_[1]:x};
  if(l.c.k){add(l,i,a,b,'remember',base());return}
  if(l.c.b){const it=l.it,n=it.length,z=it[n-1].at;let x=a,y=b;if(it[0].at-l.a>1.500){x=it[0].at-.12;talk(a,x,0)}const tail=D>4.800&&l.b-z>3.800?cut(z+2.500):0;if(tail&&l.b-tail>1.150&&tail>z+1.700)y=tail;
   let V=n==1?['poster','poster','cards']:n==2?['cards','split','split','rows','path']:n==3?['cards','rows','path','grid','rows2']:['rows','grid'];if(l.chain)V=n==2?['path','cards','split','rows']:n==3?['path','cards','rows','rows2']:['rows','grid'];V=V.filter(v=>v.replace('2','')!=bv);if(!V.length)V=['split'];let v=V[hash(C.id+'b'+i)%V.length];bv=v.replace('2','');
   const o=base();add(l,i,x,y,'board',{...o,v:v.replace('2',''),v2:v=='rows2',it,chain:l.chain,off:hash(C.id)%6,p:prop});if(y<b)talk(y,b,0);return}
  if(l.c.s){if(l.c.s==C.t){const again=out.some(z=>z.k=='words');const y=D>4.500?cut(l.a+Math.max(2.600,Math.min(3.400,D*.55))):0,ok=y&&l.b-y>1.200;add(l,i,a,ok?y:b,'words',{...base(),v:again});if(ok){if(l.b-y>5.200){const z=cut((y+l.b)/2);talk(y,z,0);talk(z,b,0)}else talk(y,b,0)}return}const dark=/^[$]|net use|sfc /.test(l.c.s),o=base(),rows=l.c.s.split(' / ').length;o.peek=dark?kind!='term':rows<3&&hash(C.id+i)%2==0||rows<2;o.fx='';const last=x=>{const y=l.b-x>5?cut(x+3.400):0;return y&&l.b-y>1.200?y:0},wait=D>6?cut(l.a+Math.min(2.200,D*.3)):0;if(wait&&wait-a>1.300){talk(a,wait,0);const y=last(wait);add(l,i,wait,y||b,dark?'term':'note',{...o,first:false});if(y)talk(y,b,0)}else{const y=last(a);add(l,i,a,y||b,dark?'term':'note',o);if(y)talk(y,b,0)}return}
  const end=l.b;if(D>8.200){const x=cut(l.a+D/3),y=cut(l.a+D*2/3);if(y-x>1.200&&x-a>1.200){talk(a,x,1);talk(x,y,0);talk(y,b,0);return}}
  if(D>4.300){const x=cut(l.a+D*.5);if(x-a>1.300&&end-x>1.300){talk(a,x,1);talk(x,b,0);return}}
  talk(a,b,1)});
 return C.plan=out}
// ---------- the player: one shared Audio (so one tap unlocks sound for all), a clock, and the drawing ----------
const still=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;
let AU=null,OWN=null;const audio=()=>{if(!AU){AU=new Audio;AU.preload='auto';for(const n of['seeked','loadedmetadata','error','pause','ended','timeupdate','playing'])AU.addEventListener(n,()=>OWN&&OWN._au(n))}return AU};
let FONT=null;const font=()=>FONT||(FONT=(document.fonts?Promise.all([document.fonts.load('900 40px Gabarito','Aa'),document.fonts.load('700 40px Gabarito','Aa')]):Promise.resolve()).then(()=>{MW.clear();return 1}).catch(()=>1));
const CSS=`:host{display:block;position:relative;overflow:hidden;contain:layout paint;aspect-ratio:9/16;background:${I};user-select:none;-webkit-user-select:none}:host([hidden]){display:none}.f{position:absolute;inset:0;overflow:hidden}svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible;pointer-events:none}.g{will-change:transform;transform-origin:50% 44%}text{font-family:Gabarito,Figtree,system-ui,sans-serif}`;
const SVGT=c_=>`<svg class="${c_}" viewBox="0 0 720 1280" preserveAspectRatio="xMidYMid slice" aria-hidden="true" stroke-linecap="round" stroke-linejoin="round"></svg>`;
class Clip extends HTMLElement{
 constructor(){super();this._r=this.attachShadow({mode:'open'})}
 _init(C,o){this._C=C;this._o=o||{};this._t=0;this._on=false;this._m=!!this._o.muted;this._v=1;this._rate=1;this._loop=!!this._o.loop;this._end=false;this._seen=false;this._cur=-1;this._tu=0;this._still=still();plan(C);
  this._r.innerHTML=`<style>${CSS}</style><div class="f">${SVGT('g')+SVGT('m')+SVGT('c')}</div>`;[this._bg,this._ma,this._ca]=this._r.querySelectorAll('svg');
  this._ro=typeof ResizeObserver=='function'?new ResizeObserver(e=>{const b=e[0].contentRect;if(b.width&&b.height){const v='xMidYMid '+(b.width/b.height>.62?'meet':'slice');if(v!=this._pa){this._pa=v;for(const s of[this._bg,this._ma,this._ca])s.setAttribute('preserveAspectRatio',v)}}}):null;this._ro&&this._ro.observe(this);
  this._draw();font().then(()=>{if(!this._dead){this._cur=-1;this._draw()}});this._later=setTimeout(()=>{for(const n of['loadedmetadata','loadeddata','canplay'])this._say(n)},0);return this}
 _say(n){if(!this._dead)this.dispatchEvent(new Event(n))}
 // ---- the parts of a <video> the app uses
 get clip(){return this._C.id}get duration(){return this._C.d}get paused(){return!this._on}get ended(){return this._end}get readyState(){return this._dead?0:4}get networkState(){return 1}get seeking(){return false}get videoWidth(){return 720}get videoHeight(){return 1280}get error(){return null}
 get currentTime(){return this._t}set currentTime(v){v=+v;if(this._dead||!isFinite(v))return;this._seek(v);this._say('seeking');this._say('timeupdate');this._say('seeked')}
 get loop(){return this._loop}set loop(v){this._loop=!!v}
 get volume(){return this._v}set volume(v){this._v=cl(+v);if(OWN==this)AU.volume=this._v;this._say('volumechange')}
 get playbackRate(){return this._rate}set playbackRate(v){v=+v;if(!(v>0))return;this._rate=Math.max(.25,Math.min(4,v));if(OWN==this){AU.defaultPlaybackRate=AU.playbackRate=this._rate;this._bell()}this._say('ratechange')}
 get muted(){return this._m}set muted(v){v=!!v;if(v==this._m)return;this._m=v;this._say('volumechange');if(!this._on)return;if(v){this._free()}else this._sound().catch(()=>this.pause())}
 load(){}
 play(){if(this._dead)return Promise.reject(new DOMException('This clip is gone','AbortError'));if(this._on)return Promise.resolve();if(this._end||this._t>=this._C.d-.02){this._t=0;this._cur=-1}this._end=false;this._on=true;this._seen=true;this._last=0;this._warm();
  const go=()=>{cancelAnimationFrame(this._raf);this._raf=requestAnimationFrame(n=>this._tick(n));this._bell()};this._say('play');if(this._m||this._fake){go();this._say('playing');return Promise.resolve()}
  go();return this._sound().then(()=>this._say('playing'),e=>{if(this._on){this._halt();this._say('pause')}throw e})}
 pause(){if(!this._on)return;this._halt();this._say('timeupdate');this._say('pause')}
 destroy(){if(this._dead)return;this._halt();this._dead=true;clearTimeout(this._later);clearTimeout(this._warmT);this._ro&&this._ro.disconnect();this._R=null;this._r.innerHTML=''}
 connectedCallback(){if(this._C&&!this._dead)this._draw()}
 disconnectedCallback(){queueMicrotask(()=>{if(!this.isConnected){if(this._on)this.pause();this._free()}})}
 // ---- sound
 _halt(){this._on=false;cancelAnimationFrame(this._raf);clearTimeout(this._bellT);this._free();if(!this._dead)this._draw()}
 _free(){if(OWN!=this)return;OWN=null;this._ready=false;AU.pause();AU.removeAttribute('src');try{AU.load()}catch(e){}if(this._blob){URL.revokeObjectURL(this._blob);this._blob=null}}
 _sound(){const a=audio(),C=this._C;if(OWN&&OWN!=this){const o=OWN;o._free();if(o._on)o.pause()}OWN=this;this._ready=false;this._want=C.o+this._t;this._try=0;a.muted=false;a.volume=this._v;a.src=BASE+C.f;a.defaultPlaybackRate=a.playbackRate=this._rate;try{a.currentTime=this._want}catch(e){}
  return this._start()}
 _start(){return AU.play().catch(e=>{if(OWN!=this)return;if(e.name=='NotAllowedError'){this._free();throw e}if(e.name=='AbortError'||this._blobbing)return;this._whole()})}
 _au(n){const a=AU;if(n=='pause'){if(this._on&&this._ready&&!a.ended&&!this._blobbing&&a.paused)this.pause();return}if(n=='error'){if(a.getAttribute('src'))this._whole();return}if(this._blobbing)return;
  if(n=='loadedmetadata'){if(this._want!=null&&Math.abs(a.currentTime-this._want)>.05)a.currentTime=this._want;else if(!a.seeking)this._want=null,this._ready=true}
  else if(n=='seeked'){if(this._want!=null&&Math.abs(a.currentTime-this._want)>1.200&&!this._blob)return this._whole();this._want=null;this._ready=true}
  else if(n=='playing'){if(!a.seeking&&this._want!=null&&Math.abs(a.currentTime-this._want)<1.200){this._want=null;this._ready=true}}
  else if(n=='ended'||n=='timeupdate'){if(this._on&&this._ready&&(a.ended||a.currentTime-this._C.o>=this._C.d))this._done()}}
 // some servers can't start in the middle of a file, and some fail: load the whole file, and go on without sound if that fails too
 _whole(){if(this._blobbing||OWN!=this)return;if(this._blob){this._quiet();return}this._blobbing=true;this._ready=false;this._want=this._C.o+this._t;AU.pause();fetch(BASE+this._C.f).then(r_=>{if(!r_.ok)throw 0;return r_.blob()}).then(b=>{this._blobbing=false;if(OWN!=this||!this._on)return;this._blob=URL.createObjectURL(b);AU.src=this._blob;AU.playbackRate=this._rate;this._want=this._C.o+this._t;AU.play().catch(e=>{if(OWN!=this||e.name=='AbortError')return;if(e.name=='NotAllowedError')this.pause();else this._quiet()})}).catch(()=>{this._blobbing=false;if(OWN==this)this._quiet()})}
 _quiet(){this._free();this._fake=true;this._last=0}
 _bell(){clearTimeout(this._bellT);if(this._on)this._bellT=setTimeout(()=>{if(!this._on)return;if(OWN==this&&this._ready?AU.currentTime-this._C.o>=this._C.d-.012:document.hidden&&(OWN!=this)){if(OWN!=this)this._t=this._C.d;this._done()}else this._bell()},Math.max(12,(this._C.d-(OWN==this&&this._ready?AU.currentTime-this._C.o:this._t))/this._rate*1e3-8))}
 _done(){if(!this._on)return;if(this._loop){this._t=0;this._cur=-1;if(OWN==this){this._ready=false;this._want=this._C.o;AU.currentTime=this._want;if(AU.paused)AU.play().catch(()=>{})}this._last=0;this._draw();this._bell();this._say('timeupdate');return}
  this._t=this._C.d;this._end=true;this._halt();this._say('timeupdate');this._say('pause');this._say('ended')}
 _seek(v){this._t=Math.max(0,Math.min(this._C.d,v));this._end=false;this._seen=true;if(this._on&&OWN==this&&!this._blobbing){this._ready=false;this._want=this._C.o+this._t;try{AU.currentTime=this._want}catch(e){}}this._last=0;this._draw();if(this._on)this._bell()}
 _tick(n){if(!this._on)return;const dt=this._last?Math.min(.25,(n-this._last)/1e3)*this._rate:0;this._last=n;
  if(OWN==this){if(this._ready){const g=AU.currentTime-this._C.o;if(g!==this._g){this._g=g;this._gn=n}let t=this._t+dt;const d=g-t;t=Math.abs(d)>.12?g:t+d*.1;if(n-this._gn>260)t=Math.min(this._t,g+.05);this._t=Math.max(0,t);if(g>=this._C.d){this._done();if(!this._on)return}}}
  else this._t+=dt;
  if(this._t>=this._C.d&&(OWN!=this||AU.currentTime-this._C.o>=this._C.d-.03)){this._done();if(!this._on)return}this._t=Math.min(this._t,this._C.d);this._draw();if(n-this._tu>220){this._tu=n;this._say('timeupdate')}this._raf=requestAnimationFrame(q=>this._tick(q))}
 // fetch the pictures of the coming scenes before they are needed
 _warm(){if(this._hot)return;this._hot=true;const P0=this._C.plan;let i=0;const go=()=>{if(this._dead||i>=P0.length)return;for(const h of pics(this._C,P0[i++])){const im=new Image;im.src=h}this._warmT=setTimeout(go,60)};this._warmT=setTimeout(go,120)}
 // ---- drawing
 _draw(){if(this._dead||!this._C)return;const C=this._C,t=!this._seen?(this._o.poster??.6):this._t,P0=C.plan;let i=P0.length-1;while(i>0&&t<P0[i].a)i--;if(i!=this._cur){this._cur=i;this._scene(P0[i])}
  const s=P0[i],R_=this._R,st=this._still,sa=s.i<0?0:s.a,k=t-sa+.1,l=s.l,talk=l&&t<l.b&&t>=l.a-.06,en=talk?+(C.e[Math.floor(t/.08)]||0):0;
  // camera
  const u=cl((t-sa)/Math.max(2,Math.min(9,(s.b>C.d?C.d:s.b)-sa)));const room=s.g=='room';if(!st){this._bg.style.transform=room?`scale(${(1.040+.07*u).toFixed(4)})`:'';for(const c_ of R_.circ){const q=c_.v;c_.n.setAttribute('transform',`translate(${(26*Math.sin(t*.8+q*2)).toFixed(1)} ${(18*Math.cos(t*.6+q)).toFixed(1)})`)}
   for(const c_ of R_.cam){const z=1+.045*c_.v*u+.05*Math.min(1,c_.v+.4)*Math.exp(-k*9);c_.n.setAttribute('transform',`translate(360 540) scale(${z.toFixed(4)}) translate(-360 -540)`)}
   for(const q of R_.spin)q.n.setAttribute('transform',`rotate(${(t*q.v[0]).toFixed(2)} ${q.v[1]} ${q.v[2]})`);
   for(const q of R_.bob){const[a,f,p_,ro,x,y]=q.v;q.n.setAttribute('transform',`translate(0 ${(a*Math.sin(t*f+p_)).toFixed(1)})${ro?` rotate(${(ro*Math.sin(t*f*.8+p_)).toFixed(2)} ${x} ${y})`:''}`)}}
  for(const q of R_.pop){const kk=t-q.at,on=kk>=0||q.k=='none';let v=!on?-1:st||kk>.5?1:back((kk+.03)/.36);if(q.o===v)continue;q.o=v;q.n.style.display=on?'':'none';if(!on)continue;if(v===1){q.n.removeAttribute('transform');continue}const{x,y}=q;
   q.n.setAttribute('transform',q.k=='pop'?`translate(${x} ${y}) scale(${Math.max(.01,v).toFixed(3)}) translate(${-x} ${-y})`:q.k=='soft'?`translate(${x} ${y}) scale(${(.85+.15*v).toFixed(3)}) translate(${-x} ${-y})`:q.k=='stamp'?`translate(${x} ${y}) scale(${(1.700-.7*v).toFixed(3)}) translate(${-x} ${-y})`:q.k=='up'?`translate(0 ${((1-v)*620).toFixed(1)})`:q.k=='rise'?`translate(0 ${((1-out(kk/.4))*900).toFixed(1)})`:q.k=='left'?`translate(${((1-v)*-560).toFixed(1)} 0)`:q.k=='right'?`translate(${((1-v)*560).toFixed(1)} 0)`:'')}
  for(const q of R_.tog){const v=t>=q.a&&t<q.b;const w=q.on?v:!v;if(q.o!==w){q.o=w;q.n.style.display=w?'':'none'}}
  for(const q of R_.type){const n=st?1e6:Math.max(0,Math.floor((t-q.at)*46));const v=q.s.slice(0,n);if(q.o!==v){q.o=v;q.n.textContent=v}}
  for(const q of R_.conf){const kk=t-q.v[0],y=-60+kk*q.v[3]+190*kk*kk,on=!st&&kk>0&&y<1400;if(on||q.o!==on){q.o=on;q.n.style.display=on?'':'none';if(on)q.n.setAttribute('transform',`translate(${(q.v[1]+30*Math.sin(kk*3+q.v[1])).toFixed(1)} ${y.toFixed(1)}) rotate(${(kk*260*q.v[2]).toFixed(0)}) scale(${Math.cos(kk*7).toFixed(2)} 1)`)}}
  if(R_.bars.length)R_.bars.forEach((n,j)=>{const hh=talk?14+(en+.4)*Math.abs(Math.sin(j*1.700+(st?0:t*9))*Math.cos(j*.6))*22+(j%3)*4*en:8;n.setAttribute('y',(666-hh/2).toFixed(1));n.setAttribute('height',hh.toFixed(1))});
  if(R_.pulse){const q=st?0:(t*.9)%1;R_.pulse.setAttribute('r',(154+q*34).toFixed(1));R_.pulse.setAttribute('opacity',(.7*(1-q)).toFixed(2))}
  if(R_.t0){const v='0:'+String(Math.floor(t)%60).padStart(2,'0');if(R_.t0.textContent!=v)R_.t0.textContent=v}
  if(R_.face.length){const b=!st&&(t*1.100)%2.200<.1;if(R_.fb!==b){R_.fb=b;for(const n of R_.face)n.style.transform=b?'scaleY(.15)':''}}
  for(const q of R_.rigs){const d=q.d,at=q.at,kk=t-at+.08,e=st||kk>.6||d.from=='no'?1:back(kk/.42),dx=d.from=='left'?(1-e)*-460:d.from=='right'?(1-e)*460:0,dy=d.from=='up'?(1-e)*420:0,sc=d.s*(d.from=='zoom'?.86+.14*e:1),on=l&&d.id==l.who&&talk,hop=st?0:on?-Math.abs(Math.sin(t*5.200))*5*en/2:0;
   const v=`translate(${(d.x+dx).toFixed(1)} ${(d.y+dy+hop).toFixed(1)}) scale(${sc.toFixed(3)})`;if(q.o!==v){q.o=v;q.n.setAttribute('transform',v)}q.rig.draw(t,kk,on?en:0,d.m,!!on,d.gx,st)}
  // words
  if(!l||t<l.a-.04||t>l.b+.5){if(this._cap!==''){this._cap='';this._ca.innerHTML=''}}else{const[g,on]=capOf(l.T,t),key=s.i+'.'+g+'.'+on;if(this._cap!==key){this._cap=key;this._ca.innerHTML=`<g data-z>${capHtml(l.T,g,on)}</g>`;this._cg=this._ca.firstChild;this._cn=this._ca.querySelector('[data-now]>text')}
   const z=st?1:.8+.2*back((t-l.T.at[l.T.G[g][0]]+.06)/.16);this._cg.setAttribute('transform',`translate(313 983) scale(${z.toFixed(3)})`);if(this._cn)this._cn.setAttribute('transform',`scale(${(st?1.060:1+.08*back((t-l.T.at[on]+.04)/.12)).toFixed(3)})`)}}
 _scene(s){const S=stage(this._C,s),m=this._ma,b=this._bg;b.innerHTML=S.back;m.innerHTML=S.html;b.style.transform='';const R_=this._R={},A=(r_,q)=>[...r_.querySelectorAll(q)],nums=v=>v.split(',').map(Number);
  R_.circ=A(b,'[data-c]').map(n=>({n,v:+n.dataset.c}));R_.spin=[...A(b,'[data-s]'),...A(m,'[data-s]')].map(n=>({n,v:nums(n.dataset.s)}));R_.cam=A(m,'[data-cam]').map(n=>({n,v:+n.dataset.cam}));R_.bob=A(m,'[data-b]').map(n=>({n,v:nums(n.dataset.b)}));
  R_.pop=A(m,'[data-p]').map(n=>{const[at,x,y,k]=n.dataset.p.split(',');return{n,at:+at,x:+x,y:+y,k}});R_.tog=A(m,'[data-on],[data-off]').map(n=>{const on='on'in n.dataset,[a,z]=nums(on?n.dataset.on:n.dataset.off);return{n,a,b:z,on}});R_.type=A(m,'[data-ty]').map(n=>({n,at:+n.dataset.ty,s:n.textContent}));R_.conf=A(m,'[data-d]').map(n=>({n,v:nums(n.dataset.d)}));R_.bars=A(m,'[data-w]');R_.pulse=m.querySelector('[data-pulse]');R_.t0=m.querySelector('[data-t0]');R_.face=A(m,'[data-f] .ye');
  R_.rigs=A(m,'[data-rig]').map(n=>{const d=S.rigs[+n.dataset.rig],[f,at]=n.dataset.in.split(',');d.from=f;return{n,d,at:at?+at:s.i<0?-.3:s.a,rig:new Rig(n,d.id,{pose:d.pose})}})}
}
// builds one scene: the backdrop and the picture
function stage(C,s){const S={...s,clip:C,a:s.i<0?0:s.a,b:Math.min(s.b,s.l?s.l.b:s.b),who:s.l?s.l.who:'maya',c:s.l?s.l.c:{},rigs:[]};const back_=s.g=='room'?BG.room(s.q,s.room):BG[s.g](s.q);let html=X[s.k](S);if(s.g=='room')html+=`<path d="M-3000-1500H0V2800H-3000zM720-1500H3720V2800H720z" fill="${s.q[0]}"/>`;return{back:back_,html,rigs:S.rigs}}
const pics=(C,s)=>{const S=stage(C,s);return[...new Set((S.back+S.html).match(/href="[^"]+"/g)||[])].map(h=>h.slice(6,-1))};
if(!customElements.get('cert-toon'))customElements.define('cert-toon',Clip);
const BY=new Map(CLIPS.map(q=>[q.id,q]));
const Toon=(id,o)=>{const C=BY.get(id);if(!C)throw Error('No clip '+id);const e=document.createElement('cert-toon')._init(C,o);e.setAttribute('aria-label','Cartoon: '+C.t);e.setAttribute('role','img');return e};
Toon.list=CLIPS.map(C=>({id:C.id,exam:C.exam,s:C.s,kind:C.kind,title:C.t,d:C.d,lines:C.l.map(([w,,,t])=>({who:nameOf(w=='M'?'maya':w=='O'?'ohm':C.g),t}))}));
const LI=new Map(Toon.list.map(q=>[q.id,q]));Toon.get=id=>LI.get(id)||null;
Toon.files=FILES;// every sound file, for saving offline
Toon.pics=(window.TOONS&&TOONS.pics||[]).map(q=>`video/pics/${q}.webp`);// every picture the clips use
Toon.draw=(id,o)=>pics(BY.get(id),BY.get(id).plan[o]);
// head and shoulders of one character, for the rest of the app
Toon.bust=(id,m='ok')=>{if(id!='ohm'&&!CAST[id])return'';const y=hyOf(id)-172;return `<svg class="bust tn" viewBox="-138 ${y+6} 276 300" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${chr(id,m)}</svg>`};
window.Toon=Toon;
})();
