export type SpeechDriver={speak:(text:string,end:()=>void,error:()=>void)=>void;cancel:()=>void};
export type PlaybackState={playing:boolean;index:number;error:boolean};
export function createPlayback(driver:SpeechDriver,notify:(s:PlaybackState)=>void){
 let token=0;
 function stop(){token++;driver.cancel();notify({playing:false,index:-1,error:false});}
 function play(lines:readonly string[]){
  const run=++token;driver.cancel();
  function advance(i:number){
   if(run!==token)return;
   if(i>=lines.length){notify({playing:false,index:-1,error:false});return;}
   notify({playing:true,index:i,error:false});
   let settled=false;
   const fail=()=>{if(run!==token||settled)return;settled=true;token++;driver.cancel();notify({playing:false,index:-1,error:true});};
   try{driver.speak(lines[i],()=>{if(run!==token||settled)return;settled=true;advance(i+1);},fail);}catch{fail();}
  }
  advance(0);
 }
 return {play,stop};
}
