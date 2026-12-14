(()=>{
'use strict'
const fakeLines=[['昨晚收工只剩我没领钱',6],['他们说人还在里面',5],['有人拿桶往外舀水',7],['听见小孩喊楼下有人',6]]
const glyphInput=()=>`<div class="bbQuote"><small>转引　临时账号 2719　／　原楼已删除</small><div class="bbLetters">${fakeLines.map(([s,idx],r)=>`<div>${[...s].map((ch,j)=>`<button type="button" data-glyph="${r}-${j}" aria-label="第${r+1}行第${j+1}个字，${j===idx?'多一个三点水，右边是':''}${ch}" class="${S.picks?.[r]===j?'picked':''}">${j===idx?`<span>氵</span><i>${ch}</i>`:ch}</button>`).join('')}</div>`).join('')}</div></div>`
function post(name,time,num,body){return `<section class="bbPost"><aside><b>${name}</b><small>${name==='潮水退了'?'北堤经纪　LV.6':name==='老五'?'版主':'普通会员'}</small></aside><div><div class="bbTime">${time}<span>${num}</span></div><div class="bbCopy">${body}</div></div></section>`}
function work(){
 let found=S.flags.glyph
 return `<div class="bbSubject">[急招] 北堤夜班　听两段声音　散班结 1600</div>
 ${post('潮水退了','2026-04-06 18:21','楼主',`<small class="bbFaint">本帖最后由 潮水退了 于 2026-05-17 17:52 编辑</small><p>十点到早六点。听两段小孩说话，挑一段像真的。散班拿钱。<br>来过的别来，第一次听的才算。优先洄津本地，跟车吃饭。<br>接驳　B6　　计件另算　　派工单写海禾。</p><p>5 月 17 日补。怕有噪音的先听这个。开头那几声过去就好了。</p>${tape('preview')}<small>原附件　B6_0517　00:27　已撤回</small>`)}
 ${post('靠窗有风','2026-05-17 09:03','1 楼','上回给我打电话的是个女的，硬要问我小时候念的哪家幼儿园。我干个日结还查这个？')}
 ${post('鱼香没有肉','2026-05-17 09:26','2 楼',`我存了楼主没剪过的版本。之前有个临时号发了这四行，你们看看。<br>这人打字怪怪的，昨天发的明明还好好的。${glyphInput()}
 <div class="bbRecover">附件提取码（四个字）<input type="text" maxlength="4" id="bbCells" aria-label="附件提取码" autocomplete="off"><button class="bbAction" data-forum="restore">提取文件</button>　<button class="linkbtn" data-forum="clear">清空</button><p role="status" id="bbAlert"></p></div>
 ${found?`<div id="original"><strong>已恢复　B6_0517　00:27</strong>${tape('night')}<p>我拿耳机听了三遍，后头有个女的在喊开门。</p><p>开头那串声我以前值班天天听，机器自己报的台号。洄津海洋声档馆那张台号表还是我师父编的。</p></div>`:''}`)}
 ${post('老五','2026-05-17 12:53','3 楼','别贴私人电话。签字也打个码。报社来过人了。')}
 ${post('潮水退了','2026-05-17 17:53','4 楼','二楼删一下。')}
 ${post('潮水退了','2026-05-17 17:54','5 楼','二楼删一下。')}
 ${post('潮水退了','2026-05-17 17:55','6 楼','二楼删一下。')}`
}
function board(){
 return `<div class="bbWorld"><main class="bbMain"><div class="bbLine"><span>网页快照　/　洄津站</span><span>2026-05-18 06:40</span></div><div class="bbTitle"><b style="font-size:32px;color:#a33c0e">当晚结</b><b>洄津短工互助版<br><small>临工　·　夜班　·　散活</small></b></div>
 <div class="bbCrumb">当晚结　»　北堤招工　»　查看主题</div>${work()}
 <footer>本帖已关闭回复　　共 1 页</footer></main></div>`
}
function drawCells(){
 let line=$id('bbCells')
 if(line)line.value=fakeLines.map(([s],i)=>s[S.picks?.[i]]||'').join('')
}
document.addEventListener('page-ready',drawCells)
document.addEventListener('keydown',e=>{
 if(e.target.id==='bbCells'&&e.key==='Enter'&&!e.isComposing)document.querySelector('[data-forum=restore]').click()
})
document.addEventListener('click',e=>{
 const btn=e.target.closest('[data-glyph],[data-forum],[data-ep]');if(!btn)return
 if(btn.dataset.ep){popup('转发　关于那份申请表',epilogue());return}
 if(!S.picks)S.picks={}
 if(btn.dataset.glyph){
 const [r,c]=btn.dataset.glyph.split('-').map(Number)
 btn.parentElement.querySelectorAll('button').forEach(b=>b.classList.remove('picked'))
 if(S.picks[r]===c)delete S.picks[r]
 else{S.picks[r]=c;btn.classList.add('picked')}
 $id('bbAlert').textContent='';drawCells();save();return}
 if(btn.dataset.forum==='clear'){S.picks={};save();document.querySelectorAll('.bbLetters button').forEach(b=>b.classList.remove('picked'));$id('bbAlert').textContent='';drawCells();return}
 if($id('bbCells').value.trim()!=='我在水下')return $id('bbAlert').textContent='提取码不正确。'
 S.picks=Object.fromEntries(fakeLines.map((item,i)=>[i,item[1]]));save();mark('glyph');render();$id('original').scrollIntoView({block:'center'})
})
window.newsPage=p=>p.startsWith('board')?board(p):paperPage(p)
const extra=[['senior','长辈版的旧图','sea/history'],['cabinet','毕业照片','garden/album'],['hear-grad-1','毕业典礼的水下录音','archive/grad'],['hear-pen-2','家庭复评的墙内拾音','hr/file'],['home','小时候的录像','chat/home']]
function epilogue(){
 let todo=extra.filter(([k])=>!S.flags[k])
 if(todo.length)return `沐清，<p>录音我收到了，转存下来两个人的声音叠在一起，技术部说还得找找墙上那支话筒的原声。</p><p>你先陪陪你姐。等她休息好了，我再来。</p>`
 mark('extra')
 return `沐清：<p>你寄来的材料和录音，我请人分开听过了。毕业那天，台上的孩子说谢谢妈妈，水底的孩子在喊选错了。他们喊的是同一个人。</p><p>我又找了一户退过园的。家长说，老师一听她认出了原声，就在小本子上记。她越解释自己家孩子平常怎么讲话，第二段就学得越像。</p><p>你妈妈没说出那个绰号。这事大概救了你。</p><p>今天我们收到了外市的新园简章。我把两版家庭问卷放在一块儿了。</p><hr><p>2007　孩子怎样称呼最亲近的玩伴？　选填<br>2026　孩子怎样称呼最亲近的玩伴？　<b style="color:#a53c21">必填</b></p><p>2026　请上传孩子呼唤这位玩伴的原声。<br>　　　<span style="color:#8d301f">上传成功 · 20080613_门口.wav</span></p>`
}
window.endPage=p=>{
 let id=p.split('/')[1]
 if(id==='home'&&!S.flags.complete||id==='job'&&!S.flags.accepted||id==='wait'&&!S.flags.alerted||!['home','job','wait'].includes(id))return `<div class="lostEnding"><a href="#mail/offer">返回收件箱</a></div>`
 mark('ending-'+id)
 let name={home:'回家',job:'接班',wait:'已送达'}[id]
 let message=id==='job'?`<p class="endStamp">05 月 19 日　08:31</p><h2>交接完成</h2><p>北堤西翼　4 号听音间<br>钥匙 K-17　已移交沈沐清。<br>退回原领用人　无。</p><hr><p>08:46　给妈妈的语音</p><p>“妈，我到单位了。江澄姐姐来接的我，放心吧。”</p><p>妈妈听了两遍，回了一句。</p><p>“你什么时候开始叫她江澄姐姐了？”</p><br>${tape('end')}`:id==='wait'?`<p class="endStamp">05 月 18 日　11:08　/　姨妈</p><h2>已送达</h2><p>“沐沐，图我交给他们了。我们正往北堤赶。”</p><p>半个钟头以后，当晚结的夜班帖子消失了。</p><p>你把手机的响铃调到最大，插上充电器。<br>中午到了，手机还是没响。</p>`:`<p class="endStamp">05 月 19 日　06:42　/　姨妈</p><h2>沐沐，找着了。</h2><p>“俩人都出来了。你姐说先别跟外婆讲，等她洗个脸，自己打回去。”</p><hr><p>中午，你赶到医院。江澄坐在床沿，拿脚尖碰了碰你的鞋。</p><p>“这么大了，鞋带还系不好。”</p><p>她弯下腰，给你打了个双结。</p><hr><p>第二天，《洄津日报》报道了两人获救的消息。警方证实，工人遭到扣留，签领单系伪造。<br>报道里没有提那所幼儿园。</p><button class="epLetter" data-ep="open">${ic('Mail')} 陶记者的回信　/　关于那份申请表　›</button>`
 return `<main class="theEnd end-${id}"><article>${message}<div class="endFooter"><small>请勿代签　／　${name}　　${['home','job','wait'].filter(a=>S.flags['ending-'+a]).length} / 3</small><div><a href="#${id==='home'?'mail/offer':'chat/aunt'}">${id==='home'?'返回邮箱':'返回聊天'}</a><button class="plain" data-u="settings">存档设置</button></div></div></article></main>`
}
})()
