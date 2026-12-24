import sharp from "sharp"; import fs from "fs";
const files=JSON.parse(fs.readFileSync(process.argv[2]));
const groups={
 set:[73,88], neck:[32,47], drop:[0,7], stud:[112,131], bangle:[138,150], chain:[151,165],
 ringw:[26,31], ringm:[132,137], nath:[89,103], pin:[104,111], pendant:[48,67],
};
const skip=new Set([152-0===0?0:-1,161]); // 161 has a spec table
const cropBottom={neck:0.13,pin:0.0};
let n=0; const blur={};
for(const [g,[a,b]] of Object.entries(groups)){
  let k=1;
  for(let i=a;i<=b;i++){
    if(i===161) continue;
    let g2=g; if(g==="bangle"&&i===152)g2="bangle"; 
    const src="Products/"+files[i];
    const m=await sharp(src).metadata();
    let img=sharp(src).rotate();
    const cb=cropBottom[g]||0;
    if(cb) img=img.extract({left:0,top:0,width:m.width,height:Math.round(m.height*(1-cb))});
    if(g==="stud"){const w=Math.round(m.width*0.58),h=Math.round(w*1.25);img=img.extract({left:Math.round((m.width-w)/2),top:Math.max(0,Math.round(m.height*0.47-h/2)),width:w,height:Math.min(h,m.height)});}
    const name=`${g}-${String(k).padStart(2,"0")}`;
    const buf=await img.resize({width:1600,height:1600,fit:"inside",withoutEnlargement:true}).webp({quality:90,effort:5,smartSubsample:true}).toBuffer();
    fs.writeFileSync(`public/images/${name}.webp`,buf);
    const tiny=await sharp(buf).resize(16).webp({quality:40}).toBuffer();
    blur[`/images/${name}.webp`]="data:image/webp;base64,"+tiny.toString("base64");
    k++;n++;
  }
}
// bangle-14 = idx152 ; fine. 
fs.writeFileSync("lib/blur.json",JSON.stringify(blur));console.log(n);
