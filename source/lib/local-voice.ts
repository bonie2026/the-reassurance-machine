import 'server-only';
import {fork,type ChildProcess} from 'node:child_process';
import path from 'node:path';
import {randomUUID} from 'node:crypto';
type Result={audio:string;seconds:number};
type Pending={resolve:(value:Result)=>void;reject:(error:Error)=>void;timer:ReturnType<typeof setTimeout>};
type Engine={child:ChildProcess;pending:Map<string,Pending>};
const state=globalThis as typeof globalThis&{kokoroEngine?:Engine};
function engine(){
 if(state.kokoroEngine?.child.connected)return state.kokoroEngine;
 const child=fork(path.join(process.cwd(),'voice-service/worker.mjs'),[],{execArgv:[],stdio:['ignore','ignore','ignore','ipc']});
 const current:Engine={child,pending:new Map()};state.kokoroEngine=current;
 child.on('message',(message:Result&{id:string;error?:string})=>{const job=current.pending.get(message.id);if(!job)return;clearTimeout(job.timer);current.pending.delete(message.id);if(message.error)job.reject(new Error(message.error));else job.resolve({audio:message.audio,seconds:message.seconds});});
 const fail=()=>{for(const job of current.pending.values()){clearTimeout(job.timer);job.reject(new Error('Local voice stopped. Please retry.'));}current.pending.clear();if(state.kokoroEngine===current)state.kokoroEngine=undefined;};
 child.on('exit',fail);child.on('error',fail);
 return current;
}
export function localVoice(text:string,partner:string):Promise<Result>{
 const current=engine();if(current.pending.size>=2)return Promise.reject(new Error('Voice is busy.'));
 const id=randomUUID();return new Promise((resolve,reject)=>{const timer=setTimeout(()=>{current.pending.delete(id);reject(new Error('Local voice timed out.'));current.child.kill();},60000);current.pending.set(id,{resolve,reject,timer});current.child.send({id,text:text.slice(0,1500),partner},error=>{if(!error)return;clearTimeout(timer);current.pending.delete(id);reject(new Error('Local voice is unavailable.'));});});
}
