const fs=require("fs"),vm=require("vm");const c={console,Math,window:{}};c.window=c;vm.createContext(c);
for(const f of ["core.js","gens.js","gens-tle.js","gens-phy.js","gens-phy1.js"])vm.runInContext(fs.readFileSync(require("path").join(__dirname,"..","..","public")+"/"+f,"utf8"),c);
const katex=(()=>{const k={window:{},console};k.self=k.window;vm.createContext(k);vm.runInContext(fs.readFileSync(require("path").join(__dirname,"..","..","public","vendor","katex","katex.min.js"),"utf8"),k);return k.window.katex})();
const chk=(t,where)=>{const re=/\$\$([\s\S]+?)\$\$|\$([^$]+)\$/g;let m;while((m=re.exec(t))){try{katex.renderToString(m[1]||m[2],{throwOnError:true,strict:"ignore"})}catch(e){throw new Error(where+" KaTeX: "+e.message.slice(0,100)+" <- "+(m[1]||m[2]))}}};
const ids=process.argv.slice(2);let bad=0;
for(const id of ids){const G=c.GENS[id]; if(!G){console.log("pas de générateur",id);bad++;continue;}
 for(const k in G){for(let i=0;i<400;i++){let e;try{e=G[k].gen();
   const all=JSON.stringify(e); if(/\$\{/.test(all))throw new Error("${ non interpolé : "+all.slice(0,150));
   if(e.tex)katex.renderToString(e.tex,{throwOnError:true,displayMode:true,strict:"ignore"});
   chk(e.ask,"ask");(e.s||[]).forEach(x=>chk(x,"s"));(e.qcm||[]).forEach(x=>chk(x,"qcm"));
   if(e.qcm){if(new Set(e.qcm).size!==e.qcm.length||e.qcm.length<3)throw new Error("qcm "+JSON.stringify(e.qcm))}
   else if(!e.none&&(!e.ans||!e.ans.length||e.ans.some(v=>typeof v!=="number"||isNaN(v))))throw new Error("ans "+JSON.stringify(e.ans));
   const j=JSON.parse(JSON.stringify(e)); if(!e.qcm&&!e.none&&j.ans.some(v=>v===null))throw new Error("ans non JSON");
 }catch(err){bad++;console.log("✗",id,k,err.message.slice(0,300));break;}}
 const e=G[k].gen();console.log("✔",id,k,"|",(e.tex||"")+" | "+e.ask.slice(0,80)+" | ",e.qcm?e.qcm[0]:JSON.stringify(e.ans));}}
process.exitCode=bad?1:0;
