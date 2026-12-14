/* Stand-alone time-coded recordings. No network or microphone permissions. */
(() => {
  'use strict';
  const traces = {"night":"WKJaVYbZfZdfUIHHIffVfdZfZdfUffIIIIUYbZfZdfVffIHVOIMNKJJJIMOIIIII17zprOwpR7swSlZKW6zypxlSJIJJMNMKIHHWJJIJJJIOJIIIHIIWOIIg8kv0ehrxyzgt0jJt51itSMIfy+18x3/w1pmPr/23/1qe1XII1jzzi1g5vZ6kfNVN","preview":"P1vgRTQSVQSw+3UT7+qUo+7SR2++++++bPw++++++pQSRRPOQOPOPQOPQx/+++++pSp+++/++wSb++++++2QR7+++++7QQ3++++++YQQOQQQRPQPROQRS2+xTa++ZRx++++/+pQp++++++xSX++++++3QQPOQPRPzvmUSQRQRVXbceXXURQSRROE","pen":"JKKL273npx4uvkQ/ywk18vyl0igLKTT/yzstyjoiexWw7lqTKKx+00ny4wpvPKociy4su5zoTJNKcVPQMQPMLabYMKKJ46hvznwxPKJNJKKKKKKJJJJKKKKKJJJzzlstPJJJd04plursSJJJJKKLMKJKJJKKKx+vQ1y7lwgg/0ytpqiKKKJJRPJJ","pen-class":"GGGGGGGGGGGGGGGFGGGGGGGGGGFFGXW/+/23+syql9a7/t0WDCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCC","pen-wall":"IIJKKJIKJIIJJIKJJIJJKIJKJJJKKIHJKIJJJJJJHJJJJJJKKJIIJJJKIJJIJJIIJJKKJKJHHJJKKKJKIJJIIJKJKKJI//q8/y9+TJJPIJKJKKKIIJJJKJJLJJIJJKKJJKJIHJIJKJKJJJJJJJJJJKJKIJIJKJKJKJJIKJKJIKKKIJJJJIJJJJIJ","home":"GHHITKHTLIQRk+4mk0ck2zfeurpSK2/+5dXz5nSeopVMUJHPQIHUJZ/4ZYrjyfgzbwnfaNJh02YvrUy3vtaSKIJLMKIHHHIw2pu3wemseuYqncOKIHt66pyogxrfXrgjsnmkWNJIHH09qXqq4ZunhNJU/xiwygTKTLHRPHJUNSINSJQRHHHHHIHF","ship":"TSLKKw/2gqxbmyZNOy1eevVfQSKKLKLKJp78souTKk/xiaNu/4ZNKcxuYQjYUPMMNMMMNLSNLNLMLLKLKKLe+6nwnrqhjkWOdNNKKNMKKLJLKg2m8aPupdsXbkXmezUngqNMKJLLLMMLLLPKOLMd2yjsgroQKJIJKLMx3fVOvkPMLMNNNMLJLKLH","ship-ice":"JMOOLQNNMPPNPLQNOPOPNNMNOLLMLMNNLNNNOMPNPLPNNQLLNMNNOOONMMNPOLPQ//9/8251l1kZiaSPPNPPMMONONOOOQNNOOLONNLONNLLNNNQPOMPNOLNMQOOQMMLMKMLMQPLJNPLPNQNNQPNQPNONONMNOOLNMNNQMNRNMMMRPPNMMMMKMMJ","grad":"HHIHHIKu42/2vYxkbU6ki74nXQNZ+5odzvfs5pYstYcnw33wkTPMSs40bbw4114nx5qudVTSTVSRTTVVRTSUTPROKIIIIIJu/u64ztwqkYNLJIIOOPURRNRURSVNTSRQQPNNQUTOUSTSTOOKIIHIIIHHb/60tpvsnbf1mf2qhtmdPMKIHHIHHHHE","grad-pool":"ILKKLKJJLLKKKLKJMJKKLMNKMKIKKJJJKKLLMLJLOMJMJMJLKMKIJKKJNLLMJKMKKIKJOLKKLMKJJMMNJJKKJIJKIJKKLLs0v24fTPNLJMu6l7xjV+40rmWRPONT//pwzk/5omdwr1xp2ungscSPNLMLJKLLNLLLKKJJKKLJLJLNLKJKMJJMKKKI","end":"JGNLJLJKKNJIaROMLLJJKKKJNLIJNUTMNNMMJNJLKIJMOOMILLNNMKJLIKKHKJIIK45//3uriu5/+7maYq2omhXXYio10lfcbf23yzhdhfzujfdky3tifcWXTSRPPNOMLNNLKLJLNLJMONIKKKJJKKJGKKLMONLIKIMJKKLMLKLILMIILMMLJJFC"};
  const header = [
    [0,'机号','开机，轻响两下。'],
    [.5,'第一组','短　短　短　长　长'],
    [2.5,'第二组','长　长　长　长　长'],
    [5.1,'第三组','短　短　长　长　长'],
    [6.96,'现场','按键声，纸张翻动。']
  ];
  const tapes = {
    preview:{ title:'B6 试听片段', length:8, tracks:[
      ['preview','试听',header]
    ]},
    night:{ title:'B6 夜班原带', length:27, tracks:[
      ['night','原声',[...header,
        [9.4,'女声','等一下。再听一次，听完整。'],
        [13.4,'现场','翻纸声。按下放音键。'],
        [17.5,'童声','江澄姐姐，今天来接我，好不好？'],
        [21,'近处女声','她从来不这么叫我！你们把门打开！'],
        [24.6,'女声','那平常怎么叫呢？']
      ]]
    ]},
    pen:{title:'家庭复评 · 02:10 起', length:48, offset:130, tracks:[
      ['pen','面谈混音',[
        [0,'室内','按下播放键。'],
        [1,'老师','下面这段是星期二录的。您听听，她现在说话多大方。'],
        [8,'童声','妈妈，今天让江澄姐姐来接我，好不好？'],
        [13,'母亲','她在家从来不这么叫她姐。'],
        [16.15,'老师','嗯？那平常怎么叫呢？'],
        [20,'室内','笔落地。滚了两下。椅子向后挪。'],
        [24,'童声','妈妈，笔在你脚后面。'],
        [27,'室内','很久没有人讲话。'],
        [32,'母亲','……你刚才说，这是星期二录的？'],
        [37,'室内','纸张摩擦。'],
        [41,'老师','沈妈妈，刚刚那个称呼，您还没告诉我。'],
        [46.6,'室内','关机。']
      ]],
      ['pen-class','课堂原带',[
        [0,'放音机','尚未播放。'],
        [7.7,'录音','妈妈，今天让江澄姐姐来接我，好不好？'],
        [12.35,'放音机','停转。此后没有声音。']
      ]],
      ['pen-wall','墙内拾音',[
        [0,'环境声','低沉的振动声，夹杂断断续续的水声。'],
        [24,'童声','妈妈，笔在你脚后面。'],
        [26.9,'环境声','一声闷响。之后只听到水声。']
      ]]
    ]},
    home:{title:'家庭录像 · 录音', length:16, tracks:[
      ['home','原声',[
        [0,'楼道','小跑的脚步声。'],
        [1,'小女孩','姜葱！姜葱！等我穿鞋！'],
        [4.6,'大女孩','又踩着鞋带啦？来，脚给我。'],
        [8.1,'妈妈','两个小祖宗，慢点啊，别摔了！'],
        [11.9,'大女孩','弄好了。走，快走！'],
        [13.9,'楼道','两个人的脚步声渐渐远去。']
      ]]
    ]},
    ship:{title:'归汛号 · 回航记录', length:19, tracks:[
      ['ship','驾驶台',[
        [0,'船长','归汛号，回航记录。'],
        [3.4,'船长','停一下！先把冰底下那根线……'],
        [6.5,'现场','停顿，船壳有一声轻响。'],
        [8.6,'船长','给我拉上来！'],
        [11.18,'船员','船长，刚才是您在说话？'],
        [15.18,'船长','不是我。是底下。']
      ]],
      ['ship-ice','冰下水听器',[
        [0,'水下','轮机声、碎冰声。'],
        [6.55,'男声','给我拉上来！'],
        [8.6,'水下','只剩下轮机声。']
      ]]
    ]},
    grad:{title:'毕业典礼 · 同期录音', length:17, tracks:[
      ['grad','左路 · 典礼现场',[
        [0,'主持人','下面请七号，汪海宁小朋友，上台领奖。'],
        [6,'礼堂','第一声掌声。'],
        [8.65,'童声','谢谢妈妈！'],
        [10.2,'礼堂','掌声。'],
        [13.96,'主持人','跟妈妈回家吧。']
      ]],
      ['grad-pool','右路 · 池底水听器',[
        [0,'地下池','水声。'],
        [6,'地下池','上方传来掌声。'],
        [8.65,'童声','妈妈！你选错了。我是说第一遍的那个。'],
        [14,'地下池','只剩下水声。']
      ]]
    ]},
    end:{title:'4 号间 · 水听器', length:8, tracks:[
      ['end','监听',[
        [0,'水下','有人在轻轻敲地板。'],
        [2.72,'童声','姜葱，我鞋穿好了。'],
        [5.9,'水下','水声。']
      ]]
    ]}
  };
  // Shared cue windows let transcription staff compare the exact same passage.
  const segments={pen:[19,27],ship:[5,11],grad:[8,14],night:[0,7]};
  const svg = d => '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+d+'</svg>';
  const start = svg('<path fill="currentColor" d="M6 4 20 12 6 20Z"/>');
  const pause = svg('<path stroke-width="4" d="M8 5v14M16 5v14"/>');
  const replay = svg('<path d="M4 4v6h6M4 10a8.6 8.6 0 1 1 1 7"/>');
  const loud = svg('<path d="M3 9v6h4l5 4V5L7 9H3M16 9q3 3 0 6M19 6q6 6 0 12"/>');
  const muted = svg('<path d="M3 9v6h4l5 4V5L7 9H3M16 10l5 5M16 15l5-5"/>');
  const clock = s => new Date(Math.floor(s+.0001)*1000).toISOString().slice(14,19);
  const cues = (t,track) => t.tracks[track][2].map(([at,who,line],i)=>
    '<button type="button" data-cue="'+i+'"><time>'+clock((t.offset||0)+at)+'</time><b>'+who+'</b><span>'+line+'</span></button>'
  ).join('');
  function trace(name){
    const chars='ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/';
    const amps=traces[name];
    const d=[...amps].map((v,i)=>{
      const h=2+chars.indexOf(v)*.251;
      return 'M'+(i*2+1)+' '+(19-h).toFixed(2)+'v'+(2*h).toFixed(2);
    }).join('');
    const wave='<svg viewBox="0 0 '+(amps.length*2)+' 38" preserveAspectRatio="none" aria-hidden="true"><path stroke="currentColor" stroke-width="1.25" d="'+d+'"/></svg>';
    return wave+wave+'<i></i>';
  }
  window.tape = (id) => {
    const t=tapes[id];
    if(!t)return '';
    const channels=t.tracks.length===1?'':'<div class="tp-tracks" role="group" aria-label="切换声道">'+t.tracks.map((tr,i)=>'<button type="button" data-trk="'+i+'" aria-pressed="'+(i===0)+'">'+tr[1]+'</button>').join('')+'</div>';
    const time=clock(t.offset||0)+' / '+clock((t.offset||0)+t.length);
    const loop=segments[id]?'<button type="button" class="tp-loop" aria-pressed="false"><span>循环试听</span> '+segments[id].map(v=>clock(v+(t.offset||0))).join('–')+'</button>':'';
    return '<div class="hj-rec" role="group" data-tape="'+id+'" data-chan="0" aria-label="'+t.title+'">'+
      '<audio preload="metadata" src="audio/'+t.tracks[0][0]+'.mp3"></audio>'+
      '<div class="tp-top"><strong>'+t.title+'</strong><span class="tp-time">'+time+'</span></div>'+channels+
      '<div class="tp-controls">'+
        '<button type="button" class="tp-play" title="播放" aria-label="播放">'+start+'</button>'+
        '<div class="tp-wave"><div class="tp-art">'+trace(t.tracks[0][0])+'</div>'+
          '<input type="range" min="0" max="'+t.length+'" value="0" step="0.05" aria-label="录音进度" aria-valuetext="'+time+'"></div>'+
        '<button type="button" class="tp-replay" aria-label="从头重听" title="从头重听">'+replay+'</button>'+
        '<button type="button" class="tp-mute" aria-label="静音" title="静音">'+loud+'</button>'+
        '<select aria-label="播放速度" title="播放速度"><option value=".5">0.5×</option><option value=".75">0.75×</option><option selected value="1">1×</option><option value="1.25">1.25×</option><option value="1.5">1.5×</option></select>'+
      '</div>'+
      '<div class="tp-live"><div class="tp-display" role="status">'+(t.tracks.length>1?'可切换声道，同一时间对照听。':'拖动波形可以定位。')+'</div>'+loop+'</div>'+
      '<details class="tp-book"><summary>查看文字稿</summary><div class="tp-lines">'+cues(t,0)+'</div></details>'+
    '</div>';
  };
  let active=null;
  const find=(r,sel)=>r.querySelector(sel);
  function seen(root){
    if(typeof window.mark!=='function')return;
    const key='hear-'+root.dataset.tape;
    window.mark(key);
    window.mark(key+'-'+root.dataset.chan);
  }
  function display(root,at,playing){
    const t=tapes[root.dataset.tape], track=+root.dataset.chan;
    at=Math.max(0,Math.min(at,t.length));
    const stamp=clock((t.offset||0)+at)+' / '+clock((t.offset||0)+t.length);
    const seek=find(root,'.tp-wave input');
    seek.value=at;
    seek.setAttribute('aria-valuetext',stamp);
    find(root,'.tp-time').textContent=stamp;
    find(root,'.tp-art').style.setProperty('--played',(100*at/t.length)+'%');
    const rows=t.tracks[track][2];
    const i=rows.reduce((cur,item,j)=>item[0]<=at?j:cur,0);
    const line=rows[i][1]+'　'+rows[i][2];
    const box=find(root,'.tp-display');
    const value=playing===false&&at>=t.length-.12?'播放结束。可点文字稿中的任意一行重听。':line;
    if(box.textContent!==value)box.textContent=value;
    if(root.dataset.cue!==''+i){
      root.dataset.cue=i;
      root.querySelectorAll('[data-cue]').forEach((b,j)=>b.classList.toggle('tp-current',j===i));
    }
  }
  function icon(root,sel,art,label){
    const b=find(root,sel);
    b.innerHTML=art;
    b.title=label;
    b.setAttribute('aria-label',label);
  }
  function startPlay(root){
    const media=find(root,'audio');
    if(active&&active!==media)active.pause();
    active=media;
    media.playbackRate=+find(root,'select').value;
    media.play().catch(err=>{
      if(err.name==='AbortError'||!root.isConnected)return;
      find(root,'.tp-display').textContent='未能播放这段录音。请再试一次，或查看下方文字稿。';
    });
  }
  function jump(root,at){
    const media=find(root,'audio');
    const target=Math.min(at,tapes[root.dataset.tape].length-.02);
    const segment=segments[root.dataset.tape];
    if(segment&&(at<segment[0]||at>=segment[1]))loopState(root,false);
    media.currentTime=target;
    display(root,target,true);
  }
  function loopState(root,on){
    const button=find(root,'.tp-loop');
    if(!button)return;
    root.classList.toggle('tp-looping',on);
    button.setAttribute('aria-pressed',String(on));
    find(button,'span').textContent=on?'停止循环':'循环试听';
    const t=tapes[root.dataset.tape], [a,b]=segments[root.dataset.tape];
    root.style.setProperty('--loop-a',a/t.length*100+'%');
    root.style.setProperty('--loop-b',b/t.length*100+'%');
  }
  function channel(root,target){
    if(target===+root.dataset.chan)return;
    const t=tapes[root.dataset.tape], media=find(root,'audio');
    const playing=!media.paused;
    const at=media.ended||media.currentTime>=t.length-.09?0:media.currentTime;
    media.pause();
    root.dataset.chan=target;
    root.dataset.cue='';
    root.querySelectorAll('button[data-trk]').forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.trk===target)));
    const info=t.tracks[target];
    find(root,'.tp-art').innerHTML=trace(info[0]);
    find(root,'.tp-lines').innerHTML=cues(t,target);
    if(find(root,'details').open)seen(root);
    media.src='audio/'+info[0]+'.mp3';
    media.load();
    jump(root,at);
    if(playing)startPlay(root);
    else if(!at)find(root,'.tp-display').textContent='已切换至'+info[1]+'，点播放试听。';
  }
  document.addEventListener('click',e=>{
    const b=e.target.closest('.hj-rec button');
    if(!b)return;
    e.preventDefault();
    const root=b.closest('.hj-rec'), a=find(root,'audio');
    if(b.hasAttribute('data-trk'))channel(root,+b.dataset.trk);
    else if(b.hasAttribute('data-cue')){
      jump(root,tapes[root.dataset.tape].tracks[+root.dataset.chan][2][+b.dataset.cue][0]);
      startPlay(root);
    }else if(b.classList.contains('tp-play')){
      if(a.paused){if(a.ended)jump(root,0);startPlay(root)}else a.pause();
    }else if(b.classList.contains('tp-replay')){
      jump(root,0);startPlay(root);
    }else if(b.classList.contains('tp-loop')){
      const on=!root.classList.contains('tp-looping');
      loopState(root,on);
      if(on){jump(root,segments[root.dataset.tape][0]);startPlay(root)}
    }else if(b.classList.contains('tp-mute')){
      a.muted=!a.muted;
      icon(root,'.tp-mute',a.muted?muted:loud,a.muted?'取消静音':'静音');
    }
  });
  document.addEventListener('toggle',e=>{
    if(e.target.matches?.('details.tp-book')&&e.target.open)seen(e.target.closest('.hj-rec'));
  },true);
  document.addEventListener('input',e=>{
    const root=e.target.closest('.hj-rec');
    if(!root)return;
    if(e.target.matches('input'))jump(root,+e.target.value);
    else if(e.target.matches('select'))find(root,'audio').playbackRate=+e.target.value;
  });
  for(const event of ['play','pause','ended','timeupdate','error']){
    document.addEventListener(event,e=>{
      const a=e.target;
      if(a.tagName!=='AUDIO')return;
      const root=a.closest('.hj-rec');
      if(!root)return;
      if(event==='error'){
        find(root,'.tp-display').textContent='录音载入失败，仍可查看下方文字稿。';return;
      }
      if(event==='play'){
        seen(root);
        icon(root,'.tp-play',pause,'暂停');
      }
      if((event==='pause'||event==='ended')&&a.paused){
        icon(root,'.tp-play',start,'播放');
        if(active===a)active=null;
      }
      if(event==='timeupdate'&&!a.paused&&root.classList.contains('tp-looping')){
        const [from,to]=segments[root.dataset.tape];
        if(a.currentTime>=to)a.currentTime=from;
      }
      if(a.readyState>=1&&(a.currentTime>0||!a.paused))display(root,a.currentTime,!a.paused);
    },true);
  }
  function stop(){if(active){active.pause();active=null;}}
  window.addEventListener('pagehide',stop);
  document.addEventListener('page-ready',stop);
  document.addEventListener('close',e=>{if(active&&e.target.contains(active))stop()},true);
})();
