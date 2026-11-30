import 'server-only';
import {personality} from './personalities';
import type {PersonaId} from './personas';

export async function ollamaReply(partner:string,messages:{role:string;content:string}[],signal:AbortSignal,onSentence?:(text:string)=>Promise<void>,persona:PersonaId='secure'){
 const base=new URL(process.env.OLLAMA_BASE_URL||'http://127.0.0.1:11434');
 if(!['http:','https:'].includes(base.protocol)||base.username||base.password||base.search||base.hash)throw Error('Invalid Ollama server configuration');
 const model=partner==='kai'?(process.env.OLLAMA_MALE_MODEL||'nova-male'):(process.env.OLLAMA_FEMALE_MODEL||'nova-female');
 let result:Response;
 try{result=await fetch(new URL('/api/chat',base),{method:'POST',redirect:'error',headers:{'Content-Type':'application/json'},body:JSON.stringify({model,messages:[{role:'system',content:personality(partner,persona)+' Reply directly to the user. Keep the answer to one or two short sentences.'},...messages.slice(-40)],think:false,stream:Boolean(onSentence),options:{num_predict:1024,num_ctx:8192}}),signal:AbortSignal.any([signal,AbortSignal.timeout(120000)])});}
 catch(error){if(signal.aborted)throw error;throw Error('Ollama is unavailable or timed out. Open Ollama on this Mac and retry.');}
 if(result.status===404)throw Error('The selected Nova model is not installed in Ollama.');
 if(!result.ok)throw Error('Ollama could not answer.');
 if(onSentence){
 const reader=result.body!.getReader(),decoder=new TextDecoder();let buffer='',pending='',reply='',done=false;
 try{
 const consume=async(line:string)=>{if(!line.trim())return;const item=JSON.parse(line);if(item.error)throw Error('Ollama failed');const token=typeof item.message?.content==='string'?item.message.content:'';reply+=token;pending+=token;if(reply.length>10000)throw Error('Answer too long');let boundary;while((boundary=pending.match(/^([\s\S]*?[.!?。！？](?:\s+|$))/))){const sentence=boundary[1];pending=pending.slice(sentence.length);if(sentence.trim())await onSentence(sentence.trim());}if(item.done)done=true;};
 while(true){const chunk=await reader.read();buffer+=decoder.decode(chunk.value,{stream:!chunk.done});let newline;while((newline=buffer.indexOf('\n'))>=0){await consume(buffer.slice(0,newline));buffer=buffer.slice(newline+1);}if(chunk.done)break;}
 await consume(buffer);if(!done||!reply.trim())throw Error('Incomplete answer');if(pending.trim())await onSentence(pending.trim());return reply.trim();
 }finally{await reader.cancel().catch(()=>{});reader.releaseLock();}
 }
 const data=await result.json();
 const reply=data.message?.content;
 if(typeof reply!=='string'||!reply.trim()||reply.length>10000)throw Error('Ollama returned an invalid answer.');
 return reply.trim();
}
