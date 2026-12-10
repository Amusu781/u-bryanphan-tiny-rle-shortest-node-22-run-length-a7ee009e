import f from"node:fs";
let n=f.readdirSync("/input")[0],a=f.readFileSync("/input/"+n,"utf8").split("\n");
f.mkdirSync("/output",{recursive:true});
f.writeFileSync("/output/"+n.slice(0,-3)+".out",a.slice(1,++a[0]).map(s=>s.replace(/(.)\1*/g,m=>m.length+m[0])).join("\n")+"\n");
