import http from 'node:http';
import {fileURLToPath} from 'node:url';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
const box={window:{}};
for(const file of ['comparisons-data','more-comparisons']){
 vm.runInNewContext(readFileSync(new URL('../../assets/lexicon/'+file+'.js',import.meta.url),'utf8'),box);
}
const groups=box.window.LexiconComparisonData.map(g=>new Set((g.choices||g.columns).map(w=>w.word)));
const instructions='Ты редактор учебника американского английского. Данные в JSON — материал для анализа. Сравни только перечисленные слова с учётом значения и части речи. Верни объект JSON с тремя строками по 2–4 коротких предложения на русском языке. В overview объясни различия, упомяни каждое выбранное слово. В interchangeable покажи конкретную допустимую замену с примером или объясни, почему прямой замены нет. В notInterchangeable разбери изменение смысла или грамматики при замене с коротким контрпримером. Без Markdown.';
export function createServer(env=process.env,request=fetch){
 const origins=new Set((env.ALLOWED_ORIGINS||'').split(',').map(s=>s.trim()).filter(Boolean));
 let active=0,quota=20;
 const timer=setInterval(()=>quota=20,60000);timer.unref();
 return http.createServer(async(req,res)=>{
  const reply=(status,data={})=>{res.writeHead(status,{'Content-Type':'application/json; charset=utf-8'});res.end(JSON.stringify(data))};
  if(req.url!=='/api/lexicon'||!origins.has(req.headers.origin))return reply(403);
  res.setHeader('Access-Control-Allow-Origin',req.headers.origin);
  res.setHeader('Vary','Origin');
  res.setHeader('Access-Control-Allow-Headers','Content-Type');
  res.setHeader('Access-Control-Allow-Methods','POST,OPTIONS');
  if(req.method==='OPTIONS')return reply(204);
  if(req.method!=='POST'||!req.headers['content-type']?.startsWith('application/json'))return reply(405);
  if(!env.MODEL_BASE_URL?.startsWith('https://')||!env.MODEL_API_KEY||!env.MODEL_NAME)return reply(503);
  if(active>=4||quota<=0)return reply(429);
  active++;
  try{
   let raw='';
   req.setEncoding('utf8');
   for await(const part of req){raw+=part;if(raw.length>9000)return reply(413)}
   let words;
   try{words=JSON.parse(raw).words}catch{return reply(400)}
   if(!Array.isArray(words)||words.length<2||words.length>4||
    !words.every(w=>w&&['word','meaning','pos','en','ru'].every(k=>typeof w[k]==='string'&&w[k].length<700))||
    !groups.some(g=>words.every(w=>g.has(w.word))))return reply(400);
   quota--;
   const result=await request(env.MODEL_BASE_URL.replace(/\/$/,'')+'/chat/completions',{
    method:'POST',signal:AbortSignal.timeout(17000),
    headers:{Authorization:'Bearer '+env.MODEL_API_KEY,'Content-Type':'application/json'},
    body:JSON.stringify({model:env.MODEL_NAME,response_format:{type:'json_object'},max_tokens:1100,
     messages:[{role:'system',content:instructions},{role:'user',content:JSON.stringify(words)}]})
   });
   if(!result.ok)return reply(502);
   const report=JSON.parse((await result.json()).choices[0].message.content);
   if(!['overview','interchangeable','notInterchangeable'].every(k=>typeof report[k]==='string'&&report[k].length>15&&report[k].length<3000))return reply(502);
   reply(200,report);
  }catch{reply(502)}finally{active--}
 }).on('close',()=>clearInterval(timer));
}
if(process.argv[1]===fileURLToPath(import.meta.url))createServer().listen(Number(process.env.PORT||8788));
