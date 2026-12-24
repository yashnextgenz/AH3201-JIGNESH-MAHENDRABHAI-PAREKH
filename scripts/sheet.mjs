import sharp from "sharp"; import fs from "fs"; import path from "path";
const dir="Products"; const out=process.argv[2];
const files=fs.readdirSync(dir).filter(f=>/\.jpe?g$/i.test(f)).sort();
fs.writeFileSync(out+"/index.json",JSON.stringify(files,null,1));
const W=230,H=290,C=7,R=4,per=C*R;
for(let s=0;s*per<files.length;s++){
  const items=files.slice(s*per,(s+1)*per);
  const comps=[];
  for(let i=0;i<items.length;i++){
    const idx=s*per+i;
    const buf=await sharp(path.join(dir,items[i])).rotate().resize(W-6,H-6,{fit:"contain",background:"#222"}).toBuffer();
    const label=Buffer.from(`<svg width="60" height="26"><rect width="60" height="26" fill="#000" opacity=".75"/><text x="6" y="19" font-size="18" fill="#fff" font-family="Arial">${idx}</text></svg>`);
    const x=(i%C)*W,y=Math.floor(i/C)*H;
    comps.push({input:buf,left:x+3,top:y+3},{input:label,left:x+3,top:y+3});
  }
  await sharp({create:{width:C*W,height:R*H,channels:3,background:"#222"}}).composite(comps).jpeg({quality:70}).toFile(`${out}/sheet${s}.jpg`);
}
console.log(files.length);
