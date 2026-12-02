export type SpeechDriver={speak:(text:string,end:()=>void,error:()=>void)=>void;cancel:()=>void};
export type PlaybackState={playing:boolean;index:number;error:boolean;completed?:boolean};
export function createPlayback(driver:SpeechDriver,notify:(s:PlaybackState)=>void,timeoutMs=0){
 let token=0,timer:ReturnType<typeof setTimeout>|undefined;
 const clear=()=>{if(timer!==undefined){clearTimeout(timer);timer=undefined;}};
 function stop(){token++;clear();driver.cancel();notify({playing:false,index:-1,error:false});}
 function play(lines:readonly string[]){
  const run=++token;clear();driver.cancel();
  function advance(i:number){
   if(run!==token)return;
   if(i>=lines.length){notify({playing:false,index:-1,error:false,completed:lines.length>0});return;}
   notify({playing:true,index:i,error:false});
   let settled=false;
   const fail=()=>{if(run!==token||settled)return;settled=true;clear();token++;driver.cancel();notify({playing:false,index:-1,error:true});};
   if(timeoutMs>0)timer=setTimeout(fail,timeoutMs);
   try{driver.speak(lines[i],()=>{if(run!==token||settled)return;settled=true;clear();advance(i+1);},fail);}catch{fail();}
  }
  advance(0);
 }
 return {play,stop};
}
