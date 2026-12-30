/* تصميم ختمة الطالب والكابشن: يُحمَّل عند الضغط على الصورة فقط */
let fonts,ims={};const done=new Map;
const load=u=>new Promise((ok,no)=>{const i=new Image;i.onload=()=>ok(i);i.onerror=()=>no(new Error("img"));i.src=u});
const tpl=u=>ims[u]||=load(u).catch(e=>{delete ims[u];throw e});
const F="KhAr,KhLa,Tahoma,sans-serif",N="KhLa,sans-serif";
const font=()=>fonts||=(async()=>{
  const f=[new FontFace("KhAr","url(na.woff2)",{weight:"700",unicodeRange:"U+600-6FF,U+FB50-FEFF"}),new FontFace("KhLa","url(nl.woff2)",{weight:"700"})];
  await Promise.all(f.map(async e=>document.fonts.add(await e.load())));
})().catch(e=>{fonts=null;throw e});
const ap=["","الأول","الثاني","الثالث","الرابع","الخامس","السادس","السابع","الثامن","التاسع","العاشر","الحادي عشر","الثاني عشر","الثالث عشر","الرابع عشر","الخامس عشر","السادس عشر","السابع عشر","الثامن عشر","التاسع عشر","العشرون"],tu=n=>ap[n]||"رقم "+n,Go=n=>(n||"").replace("الصف","المستوى");
var jl=n=>{let e=n.split(" ");return/^(عبد|أبو|ابو)$/.test(e[0])||/^(الدين|الله|الإسلام)$/.test(e[1]||"")?e.slice(0,2).join(" "):e[0]},lp=n=>n>=90?"مُمْتَاز":n>=80?"جَيِّد جِدًّا":n>=70?"جَيِّد":"";function up(n,e){let t=Go(n.grade);if(e==="h")return`🌿 حافظ جديد رقم (${n.num||""}) للعام الدراسي 2026 - 2027 🌿
قال رسول الله ﷺ: «خيركم من تعلم القرآن وعلمه» 🤍
🎉 نبارك للطالب ${n.name} 🎉 📚 ${t}
بمناسبة إتمام حفظ كتاب الله، مع الشكر لمعلميه، والتهنئة لوالديه وأسرته.
نسأل الله أن يثبته على القرآن ويجعله من أهله وخاصته. 🤲🏻📖
#مدرسة_التابعين_الشرعية_ب #ختمة_القرآن #غزة`;let r=n.tscore?`
🏅🌟 ${[lp(n.tscore),`بنسبة ${n.tscore}%`].filter(Boolean).join(" — ")} 🌟🏅`:"";return e==="m"?`🌟🏆 مِنْ إِنْجَازَاتِ مَدْرَسَتِنَا الغَرَّاءِ 🏆🌟
📖✨ سَرْدُ كِتَابِ اللهِ كَامِلًا عَلَى جَلْسَةٍ وَاحِدَةٍ ✨📖
🌿 بفضل الله تعالى وكرمه، أتمَّ الطالب المتميّز:
💚🌹 ${n.name} 🌹💚
📚 ${t}
🎙️ سرد القرآن الكريم كاملًا على جلسة واحدة${n.num?`، وهو السارد ${tu(+n.num)} خلال هذا العام`:""}.${r}
🎉🌹 نبارك هذا الإنجاز المبارك لمدرستنا الغرّاء، ولمشايخنا ومعلمينا الأفاضل، وللشيخ المشرف على تحفيظه، ولوالديه وأهله الكرام، سائلين الله تعالى أن يبارك فيه، وأن يجعل القرآن العظيم ربيع قلبه، ونور صدره، ورفعةً له في الدنيا والآخرة.
🌺 هنيئًا لك يا ${jl(n.name)} هذا الإنجاز العظيم، وهنيئًا لوالديك هذا الشرف المبارك! 🌺
🏫 مدرسة التابعين الشرعية (ب)
📖✨ بالقرآن نرتقي، وبالعلم نبني الأجيال.`:`🌟🏆 مِنْ إِنْجَازَاتِ مَدْرَسَتِنَا الغَرَّاءِ 🏆🌟
📖✨ إِنْجَازٌ قُرْآنِيٌّ مُبَارَكٌ ✨📖
🌿 بفضل الله تعالى وكرمه، أتمَّ الطالب المتميّز:
💚🌹 ${n.name} 🌹💚

📖 اجتاز الطالب ${t} في تثبيت كتاب الله تعالى وتسميعه على ثلاث جلسات، في إنجازٍ قرآنيٍّ مباركٍ يعكس عظيم اجتهاده وحرصه على حفظ كتاب الله وإتقانه.${r}

🎉🌹 نبارك هذا الإنجاز المبارك لمدرستنا الغرّاء، ولمشايخنا ومعلمينا الأفاضل، وللشيخ المشرف على تحفيظه، ولوالديه وأهله الكرام، سائلين الله تعالى أن يبارك فيه، وأن يجعل القرآن العظيم ربيع قلبه، ونور صدره، ورفعةً له في الدنيا والآخرة.
🤲🏻💐 اللهم اجعله من أهل القرآن وخاصّته، وارزقه العمل بكتابك، واجعله قُرّة عينٍ لوالديه، وانفع به الإسلام والمسلمين.

🌺 هنيئًا لك يا ${jl(n.name)} هذا الإنجاز العظيم، وهنيئًا لوالديك هذا الشرف المبارك! 🌺
🏫 مدرسة التابعين الشرعية (ب)
📖✨ بالقرآن نرتقي، وبالعلم نبني الأجيال.`}
function T(n,e,t,r,i,s,o,c,a=700){n.font=`${a} ${s}px ${o}`;const u=n.measureText(e).width;if(u>i){s*=i/u;n.font=`${a} ${s}px ${o}`}n.textAlign="center";n.textBaseline="alphabetic";n.direction="rtl";n.fillStyle=c;n.fillText(e,t,r-(u>i?(1-i/u)*s*.25:0))}
/* خط العناوين من جوجل للسارد فقط، ولا ننتظره أكثر من ثانية ونصف */
const alex=()=>Promise.race([Promise.all(["700 40px Alexandria","600 40px Alexandria"].map(e=>document.fonts.load(e,"حفاظ 12").catch(()=>{}))),new Promise(r=>setTimeout(r,1500))]);
/* تحميل مسبق حتى يظهر التصميم فورًا عند الضغط */
export const warm=k=>Promise.all([tpl("t-"+k+".webp"),font(),k==="m"&&tpl("t-mf.webp"),k==="m"&&alex()]).catch(()=>{});
const grad=(c,a,b,x,y)=>{const g=c.createLinearGradient(0,a,0,b);g.addColorStop(0,x);g.addColorStop(1,y);return g};
const wave=c=>{const p=[[900,876],[960,883],[1040,891],[1120,895.5],[1200,896],[1280,891.5],[1360,881],[1440,865],[1520,843],[1600,813],[1690,776]];c.beginPath();c.moveTo(900,941);c.lineTo(900,876);for(let i=1;i<p.length-1;i++)c.quadraticCurveTo(p[i][0],p[i][1],(p[i][0]+p[i+1][0])/2,(p[i][1]+p[i+1][1])/2);c.lineTo(1690,776);c.lineTo(1690,941);c.closePath()};
const arch={
 m:new Path2D("M182 872V424C182 380 200 352 238 340C236 288 262 236 316 212C360 194 412 176 447 128C482 170 534 184 580 198C590 216 598 230 610 236C644 256 668 292 668 332C700 346 712 372 712 412V872Z"),
 t:new Path2D("M158 941V404C168 372 176 344 208 330C222 292 250 262 300 254C334 226 372 226 384 226C396 226 434 226 468 254C518 262 550 292 562 330C594 344 608 372 616 404V941Z")};
async function draw(e,k,src){
  const [t,p,fr]=await Promise.all([tpl("t-"+k+".webp"),src?load(src):null,k==="m"?tpl("t-mf.webp"):null,font(),k==="m"&&alex()]);
  const cv=document.createElement("canvas");cv.width=1672;cv.height=941;const c=cv.getContext("2d");c.imageSmoothingQuality="high";
  c.drawImage(t,0,0,1672,941);
  if(p&&k==="h"){
    const w=736,h=w*p.naturalHeight/p.naturalWidth,o=document.createElement("canvas");o.width=w;o.height=Math.ceil(h);
    const q=o.getContext("2d");q.imageSmoothingQuality="high";q.drawImage(p,0,0,w,h);
    q.globalCompositeOperation="destination-in";const g=q.createLinearGradient(0,0,110,0);g.addColorStop(0,"#0000");g.addColorStop(.5,"#0009");g.addColorStop(1,"#000");q.fillStyle=g;q.fillRect(0,0,w,o.height);
    c.drawImage(o,1672-w,Math.min(0,Math.max(-12,941-h)));
    c.save();wave(c);c.clip();c.drawImage(t,0,0,1672,941);c.restore();
  }else if(p){
    const [x,y,w,h]=k==="m"?[182,118,530,756]:[158,226,458,715],z=Math.max(w/p.naturalWidth,h/p.naturalHeight),a=p.naturalWidth*z,b=p.naturalHeight*z;
    c.save();c.clip(arch[k]);c.drawImage(p,x+w/2-a/2,y+h-b,a,b);c.restore();
    c.save();c.lineJoin="round";c.strokeStyle="#c98f2c";c.lineWidth=11;c.stroke(arch[k]);c.strokeStyle="#ffe39a";c.lineWidth=5;c.stroke(arch[k]);c.restore();
  }
  if(fr)c.drawImage(fr,140,780,790,161);
  if(k==="h"){
    if(e.num)T(c,String(e.num),794,247,122,100,N,grad(c,170,250,"#f0bd45","#d99a22"));
    T(c,e.name,535,494,800,94,F,"#04502c");T(c,Go(e.grade),537,721,320,45,F,"#fff");
  }else if(k==="m"){
    const s="Alexandria,Tahoma",o="#0c4a42";
    if(e.num){T(c,String(e.num),167,127,72,90,N,grad(c,60,130,"#ffeaa8","#d9a032"));T(c,"السارد "+tu(+e.num),167,197,186,25,s,"#fff");T(c,String(e.num),1187,900,120,46,N,o)}
    T(c,"سرد القرآن الكريم كاملًا"+(e.tscore?" بتقدير "+e.tscore+"٪":""),1184,449,520,34,s,o,600);
    T(c,e.name,1190,690,540,64,F,o);if(e.grade)T(c,e.grade.replace("الصف ",""),1193,801,240,37,F,o);
  }else{T(c,e.name,1138,773,560,68,F,"#fff");T(c,Go(e.grade),1126,861,360,46,F,"#0a4b3b")}
  return cv;
}
/* r: بيانات الطالب، k: القسم (h حافظ، t مثبّت، m سارد)، src: رابط الصورة */
export function info(r,k){
  const e={name:r.name,grade:r.grade||"",num:k==="m"?r.sard:r.num,tscore:k==="m"?r.score:k==="t"?r.tscore:null};
  return{e,text:up(e,k),file:(k==="h"?"ختمة "+(e.num||""):k==="m"?"السارد "+(e.num||""):"تثبيت")+" - "+e.name+".jpg"};
}
export async function design(r,k,src){
  const {e}=info(r,k),id=JSON.stringify([e,k,src&&src.slice(-60)]);
  if(done.has(id))return done.get(id);
  const cv=await draw(e,k,src);
  const p=new Promise((ok,no)=>cv.toBlob(b=>b?ok(b):no(new Error("blob")),"image/jpeg",.93));
  if(src){done.set(id,p);p.catch(()=>done.delete(id));if(done.size>12)done.delete(done.keys().next().value)}
  return p;
}
