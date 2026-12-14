/* Local sound files. Track offsets follow the original archive time code. */
(() => {
  'use strict';
  const traces = {"night":"WKJaVYbZfZdfUIHHIffVfdZfZdfUffIIIIUYbZfZdfVffIHVOIMNKJJJIMOIIIII17zprOwpR7swSlZKW6zypxlSJIJJMNMKIHHWJJIJJJIOJIIIHIIWOIIg8kv0ehrxyzgt0jJt51itSMIfy+18x3/w1pmPr/23/1qe1XII1jzzi1g5vZ6kfNVN","preview":"P1vgRTQSVQSw+3UT7+qUo+7SR2++++++bPw++++++pQSRRPOQOPOPQOPQx/+++++pSp+++/++wSb++++++2QR7+++++7QQ3++++++YQQOQQQRPQPROQRS2+xTa++ZRx++++/+pQp++++++xSX++++++3QQPOQPRPzvmUSQRQRVXbceXXURQSRROE","pen":"JKKL273npx4uvkQ/ywk18vyl0igLKTT/yzstyjoiexWw7lqTKKx+00ny4wpvPKociy4su5zoTJNKcVPQMQPMLabYMKKJ46hvznwxPKJNJKKKKKKJJJJKKKKKJJJzzlstPJJJd04plursSJJJJKKLMKJKJJKKKx+vQ1y7lwgg/0ytpqiKKKJJRPJJ","pen-class":"GGGGGGGGGGGGGGGFGGGGGGGGGGFFGXW/+/23+syql9a7/t0WDCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCC","pen-wall":"IIJKKJIKJIIJJIKJJIJJKIJKJJJKKIHJKIJJJJJJHJJJJJJKKJIIJJJKIJJIJJIIJJKKJKJHHJJKKKJKIJJIIJKJKKJI//q8/y9+TJJPIJKJKKKIIJJJKJJLJJIJJKKJJKJIHJIJKJKJJJJJJJJJJKJKIJIJKJKJKJJIKJKJIKKKIJJJJIJJJJIJ","ship":"TSLKKw/2gqxbmyZNOy1eevVfQSKKLKLKJp78souTKk/xiaNu/4ZNKcxuYQjYUPMMNMMMNLSNLNLMLLKLKKLe+6nwnrqhjkWOdNNKKNMKKLJLKg2m8aPupdsXbkXmezUngqNMKJLLLMMLLLPKOLMd2yjsgroQKJIJKLMx3fVOvkPMLMNNNMLJLKLH","ship-ice":"JMOOLQNNMPPNPLQNOPOPNNMNOLLMLMNNLNNNOMPNPLPNNQLLNMNNOOONMMNPOLPQ//9/8251l1kZiaSPPNPPMMONONOOOQNNOOLONNLONNLLNNNQPOMPNOLNMQOOQMMLMKMLMQPLJNPLPNQNNQPNQPNONONMNOOLNMNNQMNRNMMMRPPNMMMMKMMJ","grad":"HHIHHIKu42/2vYxkbU6ki74nXQNZ+5odzvfs5pYstYcnw33wkTPMSs40bbw4114nx5qudVTSTVSRTTVVRTSUTPROKIIIIIJu/u64ztwqkYNLJIIOOPURRNRURSVNTSRQQPNNQUTOUSTSTOOKIIHIIIHHb/60tpvsnbf1mf2qhtmdPMKIHHIHHHHE","grad-pool":"ILKKLKJJLLKKKLKJMJKKLMNKMKIKKJJJKKLLMLJLOMJMJMJLKMKIJKKJNLLMJKMKKIKJOLKKLMKJJMMNJJKKJIJKIJKKLLs0v24fTPNLJMu6l7xjV+40rmWRPONT//pwzk/5omdwr1xp2ungscSPNLMLJKLLNLLLKKJJKKLJLJLNLKJKMJJMKKKI","end":"JGNLJLJKKNJIaROMLLJJKKKJNLIJNUTMNNMMJNJLKIJMOOMILLNNMKJLIKKHKJIIK45//3uriu5/+7maYq2omhXXYio10lfcbf23yzhdhfzujfdky3tifcWXTSRPPNOMLNNLKLJLNLJMONIKKKJJKKJGKKLMONLIKIMJKKLMLKLILMIILMMLJJFC"};
  const tapes = {
    home:    {title:'20080613_家庭录像.mp3', bytes:99744, length:16, tracks:[['home']]},
    preview: {title:'B6_0517 试听', length:8, tracks:[['preview']]},
    night:   {title:'B6_0517 原带', length:27, tracks:[['night']]},
    end:     {title:'4 号间 · 水听器', length:8, tracks:[['end']]},
    grad:    {title:'毕业典礼 · 同期录音', length:17, tracks:[
      ['grad','左路 · 典礼现场'], ['grad-pool','右路 · 池底水听器']
    ]},
    ship:    {title:'归汛号 · 返航录音', length:19, tracks:[
      ['ship','驾驶台'], ['ship-ice','冰下水听器']
    ]},
    pen:     {title:'家庭复评 · 面谈室 2 号机', length:48, offset:130, tracks:[
      ['pen','面谈混音'], ['pen-class','课堂原带'], ['pen-wall','墙内拾音']
    ]}
  };
  const svg = art => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${art}</svg>`;
  const musicFile = svg('<path fill="#ed9345" stroke="none" d="M2 0h13l7 7v15a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2Z"/><path fill="#ffc787" stroke="none" d="M15 0v7h7Z"/><path stroke="white" d="M13 16V9l3 1.5"/><ellipse fill="white" stroke="none" cx="10.7" cy="16.5" rx="3.2" ry="2.6"/>');
  const play = svg('<path fill="currentColor" d="M6 4 20 12 6 20Z"/>');
  const pause = svg('<path stroke-width="4" d="M8 5v14M16 5v14"/>');
  const replay = svg('<path d="M4 4v6h6M4 10a8.6 8.6 0 1 1 1 7"/>');
  const clock = s => new Date(Math.floor(s+.0001)*1000).toISOString().slice(14,19);
  const stamp = ({offset=0,length},at) => clock(offset+at)+' / '+clock(offset+length);
  function trace(name){
    const chars='ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/';
    const amps=traces[name];
    const d=[...amps].map((v,i)=>{
      const h=2+chars.indexOf(v)*.251;
      return 'M'+(i*2+1)+' '+(19-h).toFixed(2)+'v'+(2*h).toFixed(2);
    }).join('');
    const wave=`<svg viewBox="0 0 ${amps.length*2} 38" preserveAspectRatio="none" aria-hidden="true"><path stroke="currentColor" stroke-width="1.25" d="${d}"/></svg>`;
    return wave+wave+'<i></i>';
  }
  function recording(t){
    const channels=t.tracks.length===1?'':`<div class="tp-tracks" role="group" aria-label="切换声道">${t.tracks.map(([,label],i)=>
      `<button type="button" data-trk="${i}" aria-pressed="${i===0}">${label}</button>`).join('')}</div>`;
    const time=stamp(t,0);
    return `<div class="tp-top"><strong>${t.title}</strong><span class="tp-time">${time}</span></div>
      ${channels}
      <div class="tp-controls">
        <button type="button" class="tp-play" aria-label="播放">${play}</button>
        <div class="tp-wave"><div class="tp-art">${trace(t.tracks[0][0])}</div>
          <input type="range" min="0" max="${t.length}" value="0" step="0.05" aria-label="录音进度" aria-valuetext="${time}">
        </div>
        <button type="button" class="tp-replay" aria-label="从头重听" title="从头重听">${replay}</button>
      </div>`;
  }
  function fileCard(t,source){
    return `<div class="tp-file">
      <div><div class="tp-name">${t.title}</div>
       <div class="tp-meta"><span>${(t.bytes/1024).toFixed(1)} KB</span><span class="tp-time">${stamp(t,0)}</span></div>
      </div>${musicFile}
    </div>
    <div class="tp-controls">
      <button type="button" class="tp-play" aria-label="播放录音">${play}</button>
      <div class="tp-wave"><div class="tp-art"><i></i></div>
        <input type="range" min="0" max="${t.length}" value="0" step="0.05" aria-label="录音进度" aria-valuetext="${stamp(t,0)}">
      </div>
      <a class="tp-download" href="${source}" download="${t.title}">${ic('Download')}下载原文件</a>
    </div>`;
  }
  window.tape = id => {
    const t=tapes[id];
    if(!t)return '';
    const source='audio/'+t.tracks[0][0]+'.mp3';
    const content=id==='home'?fileCard(t,source):recording(t);
    return `<div class="hj-rec" role="group" data-tape="${id}" data-chan="0" aria-label="${t.title}">
      <audio preload="metadata" src="${source}"></audio>
      ${content}<span class="tp-error" role="status"></span>
    </div>`;
  };

  let active=null;
  function display(root,at){
    const t=tapes[root.dataset.tape];
    at=Math.max(0,Math.min(at,t.length));
    const time=stamp(t,at);
    const seek=root.querySelector('.tp-wave input');
    seek.value=at;
    seek.setAttribute('aria-valuetext',time);
    root.querySelector('.tp-time').textContent=time;
    root.querySelector('.tp-art').style.setProperty('--played',(100*at/t.length)+'%');
  }
  function playState(root,playing){
    root.classList.toggle('tp-playing',playing);
    const b=root.querySelector('.tp-play');
    const label=playing?'暂停':'播放';
    b.innerHTML=playing?pause:play;
    b.setAttribute('aria-label',root.dataset.tape==='home'?label+'录音':label);
  }
  function start(root){
    const media=root.querySelector('audio');
    if(active&&active!==media)active.pause();
    active=media;
    root.querySelector('.tp-error').textContent='';
    if(media.error)media.load();
    media.play().catch(err=>{
      if(err.name==='AbortError'||!root.isConnected)return;
      playState(root,false);
      root.querySelector('.tp-error').textContent='播放失败，请重试';
    });
  }
  function jump(root,at){
    const target=Math.min(at,tapes[root.dataset.tape].length-.02);
    root.querySelector('audio').currentTime=target;
    display(root,target);
  }
  function channel(root,target){
    if(target===+root.dataset.chan)return;
    const t=tapes[root.dataset.tape], media=root.querySelector('audio');
    const playing=!media.paused;
    const at=media.ended||media.currentTime>=t.length-.09?0:media.currentTime;
    media.pause();
    root.dataset.chan=target;
    root.querySelectorAll('[data-trk]').forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.trk===target)));
    const name=t.tracks[target][0];
    root.querySelector('.tp-art').innerHTML=trace(name);
    root.querySelector('.tp-error').textContent='';
    media.src='audio/'+name+'.mp3';
    media.load();
    jump(root,at);
    if(playing)start(root);
  }
  // file: documents may play a sibling MP3 but ignore the download attribute.
  // Only the local player's download button needs an embedded copy of the bytes.
  let localRecording;
  function readLocalRecording(){
    if(!localRecording)localRecording=new Promise((resolve,reject)=>{
      const script=document.createElement('script');
      script.src='audio/home-file.js';
      script.onload=()=>{
        script.remove();
        resolve(window.hhHomeFile);
        delete window.hhHomeFile;
      };
      script.onerror=()=>{script.remove();reject(new Error('Missing recording'))};
      document.head.append(script);
    });
    return localRecording;
  }
  async function downloadLocal(link){
    const error=link.closest('.hj-rec').querySelector('.tp-error');
    error.textContent='';
    try{
      const data=Uint8Array.from(atob(await readLocalRecording()),c=>c.charCodeAt(0));
      const url=URL.createObjectURL(new Blob([data],{type:'audio/mpeg'}));
      const save=document.createElement('a');
      save.download=link.download;
      save.href=url;
      try{save.click()}finally{setTimeout(()=>URL.revokeObjectURL(url),1000)}
    }catch{
      localRecording=null;
      error.textContent='下载失败，请重试';
    }
  }
  document.addEventListener('click',e=>{
    const link=e.target.closest('.tp-download');
    if(link&&location.protocol==='file:'){
      e.preventDefault();
      downloadLocal(link);
      return;
    }
    const b=e.target.closest('.hj-rec button');
    if(!b)return;
    e.preventDefault();
    const root=b.closest('.hj-rec'), a=root.querySelector('audio');
    if(b.hasAttribute('data-trk'))channel(root,+b.dataset.trk);
    else if(b.classList.contains('tp-play')){
      if(a.paused){
        if(a.ended)jump(root,0);
        start(root);
      }else{
        a.pause();
        display(root,a.currentTime);
        playState(root,false);
      }
    }else if(b.classList.contains('tp-replay')){
      jump(root,0);start(root);
    }
  });
  document.addEventListener('input',e=>{
    if(e.target.matches('.tp-wave input'))jump(e.target.closest('.hj-rec'),+e.target.value);
  });
  for(const event of ['play','pause','ended','timeupdate','error']){
    document.addEventListener(event,e=>{
      const a=e.target;
      if(a.tagName!=='AUDIO')return;
      const root=a.closest('.hj-rec');
      if(!root)return;
      if(event==='error'){
        root.querySelector('.tp-error').textContent='录音载入失败';
        playState(root,false);
        return;
      }
      if(event==='play')playState(root,true);
      if((event==='pause'||event==='ended')&&a.paused){
        playState(root,false);
        if(active===a)active=null;
      }
      if(a.readyState>=1)display(root,a.ended?tapes[root.dataset.tape].length:a.currentTime);
    },true);
  }
  function stop(){if(active){active.pause();active=null;}}
  window.addEventListener('pagehide',stop);
  document.addEventListener('page-ready',stop);
  document.addEventListener('close',e=>{if(active&&e.target.contains(active))stop()},true);
})();
