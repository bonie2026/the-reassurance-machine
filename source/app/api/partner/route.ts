import {rejectUnlessSessionsAllowed,noStoreJson} from "@/lib/server-env";
import {personality,greeting as novaGreeting} from "@/lib/personalities";
import {localVoice} from "@/lib/local-voice";
import {ollamaReply} from "@/lib/ollama";
import {PERSONAS,type PersonaId} from "@/lib/personas";
export const runtime="nodejs";
let jobs=0;
export async function POST(request:Request){
 const refused=rejectUnlessSessionsAllowed();if(refused)return refused;
 if(request.headers.get("origin") && new URL(request.headers.get("origin")!).host!==request.headers.get("host"))return noStoreJson({error:"Local access only."},403);
 if(jobs>=2)return noStoreJson({error:"Voice is busy. Try again."},429);
 jobs++;let streaming=false;
 try{
 const raw=await request.text();if(raw.length>20000)return noStoreJson({error:"Message is too long."},413);
 let body;try{body=JSON.parse(raw);}catch{return noStoreJson({error:"Invalid JSON."},400);}
 if(!body||typeof body!=="object")return noStoreJson({error:"Invalid request."},400);
 const {partner,messages,greeting,textOnly}=body;if(!["sofia","kai"].includes(partner))return noStoreJson({error:"Unknown partner."},400);
 const persona=(PERSONAS as readonly string[]).includes(body.persona)?body.persona as PersonaId:"secure";
 let reply=novaGreeting(partner,persona);
 if(!greeting){
 if(!Array.isArray(messages)||!messages.length||messages.length>40||messages.some((m:{role:string;content:string})=>!m||!["user","assistant"].includes(m.role)||typeof m.content!=="string"||!m.content.trim())||messages.at(-1).role!=="user")return noStoreJson({error:"Invalid message."},400);
 if((process.env.AI_PROVIDER||"ollama")==="ollama"){
 if(request.headers.get('accept')==='application/x-ndjson'){
 streaming=true;const abort=new AbortController();const signal=AbortSignal.any([request.signal,abort.signal]);
 return new Response(new ReadableStream({
 async start(controller){const encoder=new TextEncoder();const send=(event:unknown)=>{signal.throwIfAborted();controller.enqueue(encoder.encode(JSON.stringify(event)+'\n'));};
 try{let full='';await ollamaReply(partner,messages,signal,async sentence=>{full+=(full?' ':'')+sentence;send({reply:full});if(!textOnly){const {audio}=await localVoice(sentence,partner);send({audio});}},persona);send({done:true});}catch(error){console.error('Nova reply failed:',error);if(!signal.aborted)send({error:error instanceof Error?error.message:'Could not complete the reply.'});}finally{jobs--;if(!signal.aborted)controller.close();}},
 cancel(){abort.abort();}
 }),{headers:{'Content-Type':'application/x-ndjson','Cache-Control':'no-store','X-Accel-Buffering':'no'}});
 }
 try{reply=await ollamaReply(partner,messages,request.signal,undefined,persona);}catch{return noStoreJson({error:"Nova could not connect to Ollama. Check the server connection and selected model."},503);}
 }else{
 if(!process.env.AI_API_KEY)return noStoreJson({error:"Original AI configuration is missing."},503);
 const result=await fetch((process.env.AI_BASE_URL||"https://api.groq.com/openai/v1").replace(/\/$/,"")+"/chat/completions",{method:"POST",headers:{Authorization:"Bearer "+process.env.AI_API_KEY,"Content-Type":"application/json"},body:JSON.stringify({model:process.env.AI_MODEL||"openai/gpt-oss-20b",max_tokens:1024,messages:[{role:"system",content:personality(partner,persona)},...messages.slice(-40)]}),signal:AbortSignal.timeout(25000)});
 if(!result.ok){const error=result.status===429?"The online AI rate limit was reached. Please wait and retry.":result.status===401?"The online AI API key was rejected.":"The online AI service could not answer (HTTP "+result.status+").";return noStoreJson({error},502);}
 const data=await result.json();reply=data.choices?.[0]?.message?.content;if(typeof reply!=="string"||!reply)return noStoreJson({error:"The online AI returned no reply. Please retry."},502);
 }
 }
 if(textOnly===true)return noStoreJson({reply});
 try{const {audio}=await localVoice(reply,partner);return noStoreJson({reply,audio});}
 catch(error){console.error('Nova local voice failed:',error);return noStoreJson({reply,warning:"Nova replied, but local speech is unavailable. You can continue by text."});}
 }catch(error){console.error('Nova request failed:',error);return noStoreJson({error:"Could not reach the AI service or the request timed out. Check your internet connection and retry."},502);}
 finally{if(!streaming)jobs--;}
}
