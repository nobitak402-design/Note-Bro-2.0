(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.NoteBroOfflineAnalysis=api;})(typeof globalThis!=='undefined'?globalThis:this,function(){
'use strict';
function ema(values,period){if(!Array.isArray(values)||values.length<period)return null;const k=2/(period+1);let value=values.slice(0,period).reduce((a,b)=>a+b,0)/period;for(const price of values.slice(period))value=price*k+value*(1-k);return value}
function rsi(values,period=14){if(!Array.isArray(values)||values.length<=period)return null;let gains=0,losses=0;for(let i=1;i<=period;i++){const d=values[i]-values[i-1];if(d>0)gains+=d;else losses-=d}let avgGain=gains/period,avgLoss=losses/period;for(let i=period+1;i<values.length;i++){const d=values[i]-values[i-1];avgGain=(avgGain*(period-1)+Math.max(0,d))/period;avgLoss=(avgLoss*(period-1)+Math.max(0,-d))/period}if(avgLoss===0)return 100;return 100-(100/(1+avgGain/avgLoss))}
function analyze(input={}){
 const closes=Array.isArray(input.closes)?input.closes.map(Number):[];
 const o=Number(input.open),h=Number(input.high),l=Number(input.low),c=Number(input.close);
 if(closes.length<22||closes.length>200||closes.some(x=>!Number.isFinite(x)||x<=0))throw new Error('Enter 22 to 200 valid closing prices, oldest first.');
 if(![o,h,l,c].every(Number.isFinite)||Math.min(o,h,l,c)<=0||h<Math.max(o,c,l)||l>Math.min(o,c,h))throw new Error('Latest candle OHLC values are invalid.');
 if(!['balanced','strong'].includes(input.mode||'balanced'))throw new Error('Unsupported analysis mode.');
 const series=closes[closes.length-1]===c?closes:closes.concat(c);
 const fast=ema(series,9),slow=ema(series,21),momentum=series.at(-1)-series.at(-4),rsiValue=rsi(series);
 const range=h-l,body=Math.abs(c-o),bodyRatio=range?body/range:0;
 const candleDir=c>o?'UP':c<o?'DOWN':'FLAT';
 const candleStrong=bodyRatio>=.55&&(candleDir==='UP'?(h-c)/range<=.25:(c-l)/range<=.25);
 const trend=fast>slow?'UP':fast<slow?'DOWN':'FLAT';
 const momentumDir=momentum>0?'UP':momentum<0?'DOWN':'FLAT';
 const rsiDir=rsiValue>=52&&rsiValue<=68?'UP':rsiValue>=32&&rsiValue<=48?'DOWN':'FLAT';
 const votes={trend,momentum:momentumDir,candle:candleStrong?candleDir:'FLAT',rsi:rsiDir};
 const scores={UP:Object.values(votes).filter(x=>x==='UP').length,DOWN:Object.values(votes).filter(x=>x==='DOWN').length};
 const needed=(input.mode||'balanced')==='strong'?4:3;
 const direction=scores.UP>=needed&&scores.UP>scores.DOWN?'UP':scores.DOWN>=needed&&scores.DOWN>scores.UP?'DOWN':'NO SIGNAL';
 const confirmations=Math.max(scores.UP,scores.DOWN);
 const status=direction!=='NO SIGNAL'?'SIGNAL':confirmations>=2?'WAITING FOR CONFIRMATION':'NO SIGNAL';
 const notes=['EMA 9/21: '+trend,'Recent momentum: '+momentumDir,'Latest candle: '+(candleStrong?candleDir+' strong body':'not a strong confirmation'),'RSI(14): '+rsiValue.toFixed(1)+' ('+rsiDir+')'];
 return Object.freeze({engine:'NOTE BRO Offline Technical Engine',mode:input.mode||'balanced',status,signal:direction,verified:false,entryTime:'',timeframe:String(input.timeframe||''),rationale:notes.join('. ')+'.',risk:'Offline technical scoring only. This is not a trained vision model and does not read screenshot pixels.',missingConfirmation:direction==='NO SIGNAL'?'Wait for more candle and indicator agreement.':'',metrics:Object.freeze({ema9:Number(fast.toFixed(6)),ema21:Number(slow.toFixed(6)),rsi14:Number(rsiValue.toFixed(2)),momentum:Number(momentum.toFixed(6)),votes:Object.freeze(votes),upScore:scores.UP,downScore:scores.DOWN,required:needed})});
}
return Object.freeze({ema,rsi,analyze});
});
