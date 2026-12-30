#!/usr/bin/env node
// ml-prune — 比 ml-embed 更狠的子集：以括號配對剪掉未用元件、ADDED／REVISED metadata 與 UI／IN／CH 區塊（puh-inn 2026-12-30 新增）。
// 用法：node tools/ml-prune.js <motion-lib.js> <ID,ID> > core.js
// 然後把 core.js＋同目錄 motion-player.js 包進 !function(window){"use strict"; … }(window); 前面加一行版本註解，
// 交給 terser（-c passes=2,unused=true -m --comments /motion-library/），最後 node tools/ml-smoke.js sub.js <IDs> 必須 smoke ok。
// 只允許 BG/TXT/SHP（TEL/TRN 規則同 ml-embed）。
// prune motion-lib maps to chosen component names using a brace-aware scanner
const fs=require('fs');const [src,ids]=process.argv.slice(2);if(/(^|,)(TEL|TRN)-/.test(ids||'')){console.error('禁止 TEL／TRN');process.exit(3);}
let code=fs.readFileSync(src,'utf8');
global.window={};new Function('window',code)(global.window);const ML=global.window.MotionLib;
const names=new Set(ids.split(',').map(i=>ML.byId[i].name));
// skip helper: from index i at a string/comment/template start, return end index
function skipTok(s,i){const c=s[i];
 if(c==='/'&&s[i+1]==='/'){const j=s.indexOf('\n',i);return j<0?s.length:j;}
 if(c==='/'&&s[i+1]==='*'){return s.indexOf('*/',i+2)+2;}
 if(c==="'"||c==='"'){let j=i+1;while(s[j]!==c){if(s[j]==='\\')j++;j++;}return j+1;}
 if(c==='`'){let j=i+1;while(s[j]!=='`'){if(s[j]==='\\'){j+=2;continue;}if(s[j]==='$'&&s[j+1]==='{'){j=matchBrace(s,j+1)+1;continue;}j++;}return j+1;}
 return -1;}
function isRegexStart(s,i){if(s[i]!=='/'||s[i+1]==='/'||s[i+1]==='*')return false;let k=i-1;while(k>=0&&/\s/.test(s[k]))k--;return k<0||/[(,=:[!&|?{};+\-*%<>~^]/.test(s[k])||/\breturn$/.test(s.slice(Math.max(0,k-6),k+1));}
function skipRegex(s,i){let j=i+1,cls=false;while(true){const c=s[j];if(c==='\\'){j+=2;continue;}if(c==='[')cls=true;else if(c===']')cls=false;else if(c==='/'&&!cls)break;else if(c==='\n')return i+1;j++;}j++;while(/[a-z]/.test(s[j]))j++;return j;}
function matchBrace(s,i){// s[i]=='{' -> index of matching '}'
 let d=0;for(let j=i;j<s.length;j++){const t=skipTok(s,j);if(t>=0){j=t-1;continue;}const c=s[j];
  if(c==='/'&&isRegexStart(s,j)){j=skipRegex(s,j)-1;continue;}
  if(c==='{'||c==='('||c==='[')d++;else if(c==='}'||c===')'||c===']'){d--;if(d===0)return j;}}
 throw new Error('unmatched at '+i);}
const re=/(const (BG|TX|SH|TL|TR) = \{|Object\.assign\((BG|TX|SH|TL|TR|UI|IN|CH), \{)/g;let out='',last=0,m,removed=0,kept=[];
while((m=re.exec(code))){const ob=m.index+m[0].length-1;if(ob<last)continue;const cb=matchBrace(code,ob);
 const body=code.slice(ob+1,cb);// split top-level props
 const props=[];let d=0,st=0;for(let j=0;j<body.length;j++){const t=skipTok(body,j);if(t>=0){j=t-1;continue;}const c=body[j];
  if(c==='/'&&isRegexStart(body,j)){j=skipRegex(body,j)-1;continue;}
  if('{(['.includes(c))d++;else if('})]'.includes(c))d--;else if(c===','&&d===0){props.push(body.slice(st,j));st=j+1;}}
 props.push(body.slice(st));
 const keep=props.filter(p=>{const q=p.replace(/^(\s|\/\*[\s\S]*?\*\/|\/\/[^\n]*\n)*/,'');const k=q.match(/^'([^']+)'\s*:/)||q.match(/^"([^"]+)"\s*:/)||q.match(/^([A-Za-z_$][\w$]*)\s*[:(]/);
  if(!k)return q.trim()==='';const key=k[1];if(m[3]==='UI'||m[3]==='IN'||m[3]==='CH')return false; if(/^_/.test(key))return true;if(names.has(key)){kept.push(key);return true;}removed++;return false;});
 out+=code.slice(last,ob+1)+keep.join(',')+'\n';last=cb;re.lastIndex=cb;}
out+=code.slice(last);
function cutAt(head,repl,open,off){let i,from=0;while((i=out.indexOf(head,from))>=0){from=i+repl.length;const ob=i+(off==null?head.length-1:off);let e;
 if(open==='['){// match bracket
  let d=0;for(let j=ob;j<out.length;j++){const t=skipTok(out,j);if(t>=0){j=t-1;continue;}const c=out[j];if('{(['.includes(c))d++;else if('})]'.includes(c)){d--;if(d===0){e=j;break;}}}}
 else {let d=0;for(let j=ob;j<out.length;j++){const t=skipTok(out,j);if(t>=0){j=t-1;continue;}const c=out[j];if(c==='/'&&isRegexStart(out,j)){j=skipRegex(out,j)-1;continue;}if('{(['.includes(c))d++;else if('})]'.includes(c)){d--;if(d===0){e=j;break;}}}}
 let end=e+1; if(open==='(') {/* Object.assign(UI, (() => {...})()); */ }
 while(out.startsWith('()',end))end+=2; while(out[end]===';'||out[end]===')')end++;
 out=out.slice(0,i)+repl+out.slice(end);}}
cutAt('const ADDED = [','const ADDED = [];','[');
cutAt('const REVISED = {','const REVISED = {};','{');
cutAt('const { CH, RIG } = (() => {','const { CH, RIG } = { CH: {}, RIG: {} };','(',20);
cutAt('Object.assign(UI, (() => {','','(',13);
cutAt('Object.assign(IN, (() => {','','(',13);

const w2={};new Function('window',out)(w2);for(const i of ids.split(','))if(!w2.MotionLib.byId[i])throw new Error('missing '+i);
process.stdout.write(out);console.error('kept',[...new Set(kept)].join('|'),'removed',removed,(out.length/1024|0)+'KB');
