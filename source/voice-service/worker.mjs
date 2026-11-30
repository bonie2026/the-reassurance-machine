import {KokoroTTS} from 'kokoro-js';
import {env} from '@huggingface/transformers';
import path from 'node:path';
env.cacheDir=path.join(import.meta.dirname,'models');
let model;
async function voice(text,partner){
 model??=KokoroTTS.from_pretrained('onnx-community/Kokoro-82M-v1.0-ONNX',{dtype:'q8',device:'cpu'});
 const tts=await model;
 const audio=await tts.generate(text,{voice:partner==='kai'?'am_michael':'af_heart',speed:1});
 // Low-pass resampling from 24 kHz to the 16 kHz mono PCM Simli accepts.
 const samples=audio.audio,rate=audio.sampling_rate,step=rate/16000;
 const count=Math.floor(samples.length/step),pcm=Buffer.alloc(count*2);
 const cutoff=Math.min(1,16000/rate)*.94;
 for(let i=0;i<count;i++){
  const center=i*step;let sum=0,weights=0;
  for(let k=Math.ceil(center-16);k<=Math.floor(center+16);k++){
   if(k<0||k>=samples.length)continue;
   const d=k-center,x=Math.PI*d*cutoff;
   const sinc=Math.abs(x)<1e-8?1:Math.sin(x)/x;
   const window=.5+.5*Math.cos(Math.PI*d/16);
   const w=cutoff*sinc*window;sum+=samples[k]*w;weights+=w;
  }
  const value=Math.max(-1,Math.min(1,sum/(weights||1)));
  pcm.writeInt16LE(Math.round(value*(value<0?32768:32767)),i*2);
 }
 return {audio:pcm.toString('base64'),seconds:count/16000};
}
let chain=Promise.resolve();
process.on('message',message=>{chain=chain.then(async()=>{try{const result=await voice(message.text,message.partner);process.send?.({id:message.id,...result});}catch{model=undefined;process.send?.({id:message.id,error:'Local voice could not generate audio.'});}});});
process.on('disconnect',async()=>{try{const tts=await model;await tts?.model.dispose();}catch{}process.exit(0);});
