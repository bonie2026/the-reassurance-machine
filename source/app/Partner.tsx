"use client";
import {useRef,useState,useEffect,useCallback} from "react";
import {SimliClient,LogLevel} from "simli-client";
import {PERSONA_LABELS,type PersonaId} from "@/lib/personas";
import "./partner.css";
import SlotMachineEntry from "./SlotMachineEntry";
type Message={role:"user"|"assistant";content:string};
type Recognition={lang:string;continuous:boolean;interimResults:boolean;onresult:((e:{results:{length:number;[key:number]:{[key:number]:{transcript:string}}}})=>void)|null;onerror:(()=>void)|null;onend:(()=>void)|null;start:()=>void;stop:()=>void};
export default function Partner(){
 const partner="sofia";
 const [entered,setEntered]=useState(false),[entryFinished,setEntryFinished]=useState(false),[status,setStatus]=useState("idle"),[caption,setCaption]=useState(""),[error,setError]=useState(""),[text,setText]=useState(""),[busy,setBusy]=useState(false),[listening,setListening]=useState(false),[persona,setPersona]=useState<PersonaId>("secure");
 const automaticStart=useRef<()=>void>(()=>{});
 const personaRef=useRef<PersonaId>("secure");
 const revealPage=useCallback((selected:PersonaId)=>{personaRef.current=selected;setPersona(selected);setEntered(true);automaticStart.current();},[]),finishEntry=useCallback(()=>setEntryFinished(true),[]);
 const transitionAudio=useRef<HTMLAudioElement|null>(null);
 const startTransitionSound=useCallback(()=>{transitionAudio.current?.pause();const track=new Audio("/sounds/slot-stop.mp3");track.volume=0.5;transitionAudio.current=track;void track.play().catch(()=>undefined);},[]);
 const video=useRef<HTMLVideoElement>(null),audio=useRef<HTMLAudioElement>(null),client=useRef<SimliClient|null>(null),epoch=useRef(0),messages=useRef<Message[]>([]),recognition=useRef<Recognition|null>(null),controller=useRef<AbortController|null>(null);
 const [heard,setHeard]=useState("");
 const heardRef=useRef("");
 const released=useRef(false);
 const sent=useRef(false);
 const [chatOpen,setChatOpen]=useState(false),[transcript,setTranscript]=useState<Message[]>([]),[draft,setDraft]=useState("");
 const histories=useRef<Record<string,Message[]>>({}),logEnd=useRef<HTMLDivElement>(null),chatToggle=useRef<HTMLButtonElement>(null),chatInput=useRef<HTMLTextAreaElement>(null);
 function contextMessages(items:Message[]){let budget=14000;const result:Message[]=[];for(const message of items.slice(-40).reverse()){if(message.content.length>budget)break;result.unshift(message);budget-=message.content.length;}return result;}
 function appendMessage(message:Message){messages.current=[...messages.current,message];histories.current[personaRef.current]=messages.current;setTranscript([...messages.current]);}
 function closeChat(){setChatOpen(false);chatToggle.current?.focus();}
 useEffect(()=>{logEnd.current?.scrollIntoView({block:"nearest",behavior:"smooth"});},[transcript,chatOpen]);
 useEffect(()=>{if(chatOpen)chatInput.current?.focus();},[chatOpen]);
 const name="Nova";
 const localChat=useRef(false);
 const holdToTalk=useRef(false);
 function stop(){epoch.current++;controller.current?.abort();recognition.current?.stop();recognition.current=null;setListening(false);const old=client.current;client.current=null;void old?.stop().catch(()=>{});setStatus("idle");setBusy(false);}
 useEffect(()=>{const close=()=>{epoch.current++;controller.current?.abort();recognition.current?.stop();void client.current?.stop().catch(()=>{});};window.addEventListener("pagehide",close);return()=>{window.removeEventListener("pagehide",close);close();};},[]);
 async function speak(question:string,greeting=false,ticket=epoch.current){
  if(!client.current&&!localChat.current)return;setBusy(true);setError("");client.current?.ClearBuffer();controller.current?.abort();const abort=new AbortController();controller.current=abort;
  if(!greeting)appendMessage({role:"user",content:question});
  try{const response=await fetch("/api/partner",{method:"POST",headers:{"Content-Type":"application/json","Accept":"application/x-ndjson"},body:JSON.stringify({partner,persona:personaRef.current,messages:contextMessages(messages.current),greeting,textOnly:localChat.current}),signal:abort.signal});
  let assistantIndex=-1;
  const receive=(data:{reply?:string;audio?:string;error?:string;warning?:string})=>{if(ticket!==epoch.current||abort.signal.aborted)return;if(data.error)throw Error(data.error);if(data.warning)setError(data.warning);if(data.reply){setCaption(data.reply);if(assistantIndex<0){assistantIndex=messages.current.length;appendMessage({role:'assistant',content:data.reply});}else{messages.current=messages.current.map((message,index)=>index===assistantIndex?{role:'assistant',content:data.reply!}:message);histories.current[personaRef.current]=messages.current;setTranscript([...messages.current]);}}if(data.audio){const pcm=Uint8Array.from(atob(data.audio),character=>character.charCodeAt(0));for(let offset=0;offset<pcm.length;offset+=6000)client.current?.sendAudioData(pcm.subarray(offset,offset+6000));}};
  if(response.headers.get('content-type')?.includes('application/x-ndjson')){const reader=response.body!.getReader(),decoder=new TextDecoder();let buffer='',complete=false;try{while(true){const chunk=await reader.read();buffer+=decoder.decode(chunk.value,{stream:!chunk.done});let newline;while((newline=buffer.indexOf('\n'))>=0){const line=buffer.slice(0,newline);buffer=buffer.slice(newline+1);if(line.trim()){const event=JSON.parse(line);receive(event);if(event.done)complete=true;}}if(chunk.done)break;}if(!complete)throw Error('The reply was interrupted. Please retry.');}finally{await reader.cancel().catch(()=>{});reader.releaseLock();}}
  else{const data=await response.json();if(!response.ok)throw Error(data.error);receive(data);}}
  catch(e){if(ticket===epoch.current&&!abort.signal.aborted)setError(e instanceof Error?e.message:"Could not reply.");}finally{if(ticket===epoch.current)setBusy(false);}
 }
 async function start(){stop();const ticket=epoch.current;setStatus("starting");setError("");setCaption("");
 try{const configResponse=await fetch('/api/partner-config');if(!configResponse.ok)throw Error('Could not load conversation settings.');const config=await configResponse.json();if(ticket!==epoch.current)return;localChat.current=!config.avatarEnabled;if(localChat.current){setStatus('live');setChatOpen(true);await speak('',true,ticket);return;}
 const response=await fetch("/api/simli-token",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({partner})});const data=await response.json();if(!response.ok)throw Error(data.error);if(ticket!==epoch.current)return;
 const sdk=new SimliClient(data.session_token,video.current!,audio.current!,null,LogLevel.ERROR);client.current=sdk;
 sdk.on("stop",()=>{if(client.current===sdk)stop();});sdk.on("error",()=>{if(client.current===sdk){stop();setError("Simli could not connect. Check your quota, face and network.");}});
 await sdk.start();if(ticket!==epoch.current){void sdk.stop();return;}setStatus("live");await speak("",true,ticket);
 }catch(e){if(ticket===epoch.current){stop();setError(e instanceof Error?e.message:"Could not connect.");}}}
 automaticStart.current=()=>{void start();};
 useEffect(()=>{
  const down=(event:KeyboardEvent)=>{
   const target=event.target as HTMLElement|null;
   if(event.code!=="Space"||event.repeat||event.altKey||event.ctrlKey||event.metaKey||!entered||status!=="live"||target?.isContentEditable||/^(INPUT|TEXTAREA|SELECT|BUTTON)$/.test(target?.tagName??""))return;
   event.preventDefault();
   holdToTalk.current=true;
   if(!recognition.current)mic();
  };
  const up=(event:KeyboardEvent)=>{
   if(event.code!=="Space"||!holdToTalk.current)return;
   event.preventDefault();
   holdToTalk.current=false;
   released.current=true;
   recognition.current?.stop();
  };
  const blur=()=>{if(holdToTalk.current){holdToTalk.current=false;recognition.current?.stop();}};
  window.addEventListener("keydown",down);window.addEventListener("keyup",up);window.addEventListener("blur",blur);
  return()=>{window.removeEventListener("keydown",down);window.removeEventListener("keyup",up);window.removeEventListener("blur",blur);};
 });
 function mic(){if(listening){holdToTalk.current=false;released.current=true;recognition.current?.stop();return;}const w=window as typeof window&{SpeechRecognition?:new()=>Recognition;webkitSpeechRecognition?:new()=>Recognition};const Constructor=w.SpeechRecognition||w.webkitSpeechRecognition;if(!Constructor){setError("Voice input is unavailable in this browser. You can type below.");return;}const r=new Constructor();recognition.current=r;heardRef.current="";setHeard("");released.current=false;sent.current=false;r.lang="en-US";r.continuous=false;r.interimResults=true;r.onresult=e=>{const question=Array.from({length:e.results.length},(_,i)=>e.results[i][0].transcript).join(" ").trim();heardRef.current=question;setHeard(question);if(released.current&&question&&!sent.current){sent.current=true;void speak(question);}};r.onend=()=>{setListening(false);recognition.current=null;if(released.current&&heardRef.current&&!sent.current){sent.current=true;void speak(heardRef.current);}else if(!heardRef.current)setHeard("No speech detected. Try again.");};r.onerror=()=>{setListening(false);setError("Microphone could not start. You can still type.");};try{r.start();setListening(true);}catch{setError("Microphone is unavailable.");}}
 return <>
 {entered&&<div className={`nova-page print-chat dolly-arrival${chatOpen?" chat-open":""}`} onKeyDown={e=>{if(e.key==="Escape"&&chatOpen){e.preventDefault();closeChat();}}}><header className="nova-header"><span className="nova-brand" aria-hidden="true">✳</span><div className="nova-header-actions"><button className="nova-chat-toggle" ref={chatToggle} aria-label={chatOpen?"Close conversation":"Open conversation"} aria-expanded={chatOpen} aria-controls="chat-panel" onClick={()=>chatOpen?closeChat():setChatOpen(true)}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 11a8 8 0 0 1-8 8H6l-4 3V11a9 9 0 0 1 18 0Z"/><path d="M7 10h8m-8 4h5"/></svg></button></div></header>
 <main className="nova-stage"><section className="nova-frame" aria-label={`${name} live avatar`}><video ref={video} autoPlay playsInline muted/><audio ref={audio} autoPlay/>{status!=="live"&&<div className="nova-welcome">{status==="starting"?<span className="avatar-loading" role="status" aria-label="Connecting to Nova">•••</span>:<button className="avatar-start" aria-label="Reconnect to Nova" onClick={()=>void start()}>↗</button>}{status==="starting"&&<button className="nova-cancel" onClick={stop} aria-label="Cancel">×</button>}</div>}</section>
 <div className="nova-interaction">{error&&<p role="alert" className="nova-error">{error}</p>}{(listening||heard)&&<div className="nova-heard" role="status" aria-live="polite"><small>{listening?(holdToTalk.current?"● LISTENING · RELEASE SPACE TO SEND":"● LISTENING · TAP MIC TO SEND"):(sent.current?"SENT":"VOICE INPUT")}</small><p>{heard||"Listening…"}</p></div>}{status==="live"&&<><div className="nova-caption" aria-live="polite"><small>{busy?"…":listening?"◉":`${name} / ${PERSONA_LABELS[persona]}`}</small><p>{caption}</p></div><form onSubmit={e=>{e.preventDefault();if(text.trim()&&!busy){void speak(text.trim());setText("");}}}><button type="button" aria-label="Enable microphone" aria-pressed={listening} onClick={mic}>◉</button><input aria-label="Message your partner" placeholder="" value={text} onChange={e=>setText(e.target.value)} maxLength={1500}/><button disabled={busy} aria-label="Send message">↑</button></form><div className="nova-actions"><button className="nova-panel-mic" aria-label={listening?"Stop listening":"Microphone"} aria-pressed={listening} onClick={mic}>◉</button><button aria-label="Pause reply" title="Pause reply" onClick={()=>{controller.current?.abort();client.current?.ClearBuffer();setBusy(false);}}>Ⅱ</button><button aria-label="End conversation" title="End conversation" onClick={stop}>■</button></div></>}</div></main>
 {chatOpen&&<aside id="chat-panel" className="nova-chat" aria-label={`Conversation with ${name}`}><div className="nova-chat-heading"><div><small>⋯</small><h2 className="sr-only">{name}</h2></div><button aria-label="Close conversation panel" onClick={closeChat}>×</button></div><div className="nova-chat-log" role="log" aria-label="Conversation history" aria-live="polite">{transcript.length===0?<p className="nova-chat-empty" aria-hidden="true"> </p>:transcript.map((message,index)=><article key={index} className={`nova-chat-message ${message.role}`}><span className="sr-only">{message.role==="user"?"You":name}</span><p>{message.content}</p></article>)}{busy&&<p className="nova-chat-empty" aria-label={`${name} is thinking`}>…</p>}<div ref={logEnd}/></div><form className="nova-chat-compose" onSubmit={e=>{e.preventDefault();if(draft.trim()&&!busy&&status==="live"){void speak(draft.trim());setDraft("");}}}><textarea ref={chatInput} aria-label="Type a message" placeholder="" value={draft} onChange={e=>setDraft(e.target.value)} maxLength={1500} rows={2} onKeyDown={e=>{if(e.key==="Enter"&&!e.shiftKey&&!e.nativeEvent.isComposing){e.preventDefault();e.currentTarget.form?.requestSubmit();}}}/><button aria-label="Send chat message" disabled={status!=="live"||busy||!draft.trim()}>↑</button></form>{status!=="live"&&<button className="nova-chat-start" aria-label="Start a conversation" disabled={status==="starting"} onClick={()=>void start()}>{status==="starting"?"…":"↗"}</button>}</aside>}
 </div>}
 {!entryFinished&&<SlotMachineEntry onEnter={revealPage} onComplete={finishEntry} onSpinStart={startTransitionSound}/>}
 </>;
}
