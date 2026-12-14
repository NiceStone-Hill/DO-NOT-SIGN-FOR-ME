(()=>{
'use strict'
const threads=[
 ['rules','站务','三天一清，干完就撤。留底请自行截图。','老五','05-18','11','版里只给大伙找个活，外头来的新号自己分辨。<p>谁再拿别人的单子顶工，连号一块清。<br>夜班帖子往下翻有之前的引用，楼主改了也还看得见。</p>'],
 ['boards','短工','展厅摆桌，今天下午两点，六个','大梁','05-18','8','离北门近的来。白衬衣自备，临时说不来算我倒霉。<p>补充：满了！别再叫了。</p>'],
 ['work','急招','北堤夜班　听两段声音　散班结 1600','潮水退了','05-17','6',''],
 ['store','打听','问一下坐 B6 那趟车的，真按点发钱吗','羊角包','05-16','13','听着是挺轻省，我今早在下客的地方等车，回来的人一个字不肯多说。<p>有个大姐天天拎着个布袋子在那儿问人，有谁见过一个姓江的小姑娘。哎。</p><p><a href="#paper/missing">刚看到报纸，真是她家里人。</a></p>'],
 ['box','日结','桥东冻库　码箱　包饭','阿春','05-15','4','上周也来的哥几个，这周先歇着。大车要后天才能到。晚上冷，记得带厚袜子。'],
 ['canteen','打听','西翼送饭的进，我的餐桶还在你们那','一棵葱','05-14','7','账是结清了，三个保温桶不见了。说退了房也没见人出来，这个月送的饭倒是比上个月还多。<p><a href="#paper/letters">我给读者部寄了封信。真给登了。</a></p>'],
 ['again','已满','旧带子抄写　招本地人　只做一天','潮水退了','04-06','19','【原帖已被修改】<p>临 2716、临 2719，饭票跟车拿。别走错，B6 停在最后头。</p><p>现在还有名额，<a href="#board/work">转新帖</a>。</p>']
]
const fakeLines=[['昨晚收工只剩我没领钱',6],['他们说人还在里面',5],['有人拿桶往外舀水',7],['听见小孩喊楼下有人',6]]
const glyphInput=()=>`<div class="bbQuote"><small>转引　临时账号 2719　／　原楼已删除</small><div class="bbLetters">${fakeLines.map(([s,idx],r)=>`<div>${[...s].map((ch,j)=>`<button type="button" data-glyph="${r}-${j}" aria-label="第${r+1}行第${j+1}个字，${j===idx?'多一个三点水，右边是':''}${ch}" class="${S.picks?.[r]===j?'picked':''}">${j===idx?`<span>氵</span><i>${ch}</i>`:ch}</button>`).join('')}</div>`).join('')}</div></div>`
function post(name,time,num,body){return `<section class="bbPost"><aside><b>${name}</b><small>${name==='潮水退了'?'北堤经纪　LV.6':name==='老五'?'版主':'普通会员'}</small></aside><div><div class="bbTime">${time}<span>${num}</span></div><div class="bbCopy">${body}</div></div></section>`}
function work(){
 let found=S.flags.glyph
 return `<div class="bbSubject">[急招] 北堤夜班　听两段声音　散班结 1600</div>
 ${post('潮水退了','2026-04-06 18:21','楼主',`<small class="bbFaint">本帖最后由 潮水退了 于 2026-05-17 17:52 编辑</small><p>十点到早六点。听两段小孩说话，挑一段像真的。散班拿钱。<br>来过的别来，第一次听的才算。优先洄津本地，跟车吃饭。<br>接驳　B6　　计件另算　　派工单写海禾。</p><p>5 月 17 日补。怕有噪音的先听这个。开头那几声过去就好了。</p>${tape('preview')}<small>原附件　B6_0517　00:27　已撤回，引用见下楼 ↓</small>`)}
 ${post('靠窗有风','2026-05-17 09:03','1 楼','上回给我打电话的是个女的，硬要问我小时候念的哪家幼儿园。我干个日结还查这个？')}
 ${post('鱼香没有肉','2026-05-17 09:26','2 楼',`我存了楼主没剪过的版本。之前有个临时号发了这四行，你们看看。<br>他手机打出来的字跟咱们的不一样，你读一遍试试。${glyphInput()}
 <div class="bbRecover">每行点一个多了三点水的怪字，去掉左边的水。剩下四个字是原带的提取口令。<div class="answerCells" id="bbCells"></div><button class="bbAction" data-forum="restore">提取原带</button>　<button class="linkbtn" data-forum="clear">重新选字</button><p role="status" id="bbAlert"></p></div>
 ${found?`<div id="original"><strong>已恢复　B6_0517　00:27</strong>${tape('night')}<p>这谁家小孩？后面那女的说开门，听到了吗？</p><p>文件注释　录音设备自动写入三位台号。每组五声，用 <a href="#archive/code">市海洋调查所台号表</a> 查，设备不外借。</p><p><a href="#mail/home">“江澄姐姐”……回家里那段老录像看看。</a></p></div>`:''}`)}
 ${post('老五','2026-05-17 12:53','3 楼','别贴私人电话。签字也打个码。找人的，<a href="#paper/missing">报社的人来过了</a>。')}
 ${post('潮水退了','2026-05-17 17:53','4 楼','二楼删一下。')}
 ${post('潮水退了','2026-05-17 17:54','5 楼','二楼删一下。')}
 ${post('潮水退了','2026-05-17 17:55','6 楼','二楼删一下。')}`
}
function board(p){
 let id=p.split('/')[1],thread=threads.find(t=>t[0]===id)
 let inside=thread?id==='work'?work():`<div class="bbSubject">[${thread[1]}] ${thread[2]}</div>${post(thread[3],'2026-'+thread[4],'楼主',thread[6])}`:
 `<div class="bbListHead">洄津临工信息　/　近期主题</div><div class="bbTable">${threads.map(([url,type,title,user,date,n])=>`<a href="#board/${url}"><span>[${type}]</span><b>${title}</b><small>${user}</small><small>${n} 回复</small><time>${date}</time></a>`).join('')}</div>`
 return `<div class="bbWorld"><main class="bbMain"><div class="bbLine"><span>本站只读镜像　/　洄津站</span><a href="#mail/jiang">回到转发的邮件</a></div><div class="bbTitle"><a href="#board">当晚结</a><b>洄津短工互助版<br><small>临工　·　夜班　·　散活</small></b></div>
 <nav><a href="#board">论坛首页</a><a href="#board/work">夜班置顶</a><a href="#board/store">问工钱</a><a href="#board/rules">版规</a><a href="#board/again">四月存档</a></nav>
 <div class="bbCrumb"><a href="#board">当晚结</a>　»　<a href="#board">北堤招工</a>　${thread?'»　查看主题':''}</div>${inside}
 <p class="bbBottom"><a href="#board">返回版面</a>　 |　 <a href="#mail/jiang">查看派工联</a>　 |　 <a href="#archive/code">查询录音台号</a></p><footer>北堤论坛　存档时间　2026-05-18 06:40　　快照不接受回帖</footer></main></div>`
}
function drawCells(){
 let line=$id('bbCells')
 if(line)line.innerHTML=fakeLines.map(([s],i)=>`<span>${s[S.picks?.[i]]||'　'}</span>`).join('')
}
document.addEventListener('page-ready',drawCells)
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
 let wrong=fakeLines.findIndex((row,i)=>row[1]!==S.picks[i])
 if(wrong>=0)return $id('bbAlert').textContent='再看第 '+(wrong+1)+' 行。把字左边的三点水擦去后，句子应该能正常读通。'
 mark('glyph');render();$id('original').scrollIntoView({block:'center'})
})
window.newsPage=p=>p.startsWith('board')?board(p):paperPage(p)
const extra=[['senior','长辈版的旧图','sea/history'],['cabinet','空柜墙的毕业生名单','garden/album'],['vote','四张复评票','garden/vote'],['hear-grad-1','毕业典礼的水下录音','archive/grad'],['hear-pen-2','家庭复评的墙内拾音','hr/file'],['home','小时候的录像','mail/home']]
function epilogue(){
 let todo=extra.filter(([k])=>!S.flags[k])
 if(todo.length)return `沐清，你和你姐先好好休息。<p>我想再核一下明汀的事。原来的文件能不能也找一份？录音有文字稿也行。</p>${todo.map(([,label,url])=>`<div><a href="#${url}">${label}　›</a></div>`).join('')}<p>核对后点顶部“请勿代签”页签，回来再拆这封信。</p>`
 mark('extra')
 return `沐清：<p>你寄来的票和录音，我请人分开听过了。毕业那天，台上的孩子说谢谢妈妈，水底的孩子在喊选错了。他们喊的是同一个人。</p><p>我又找了一户退过园的。家长说，老师一听她认出了原声，就在小本子上记。她越解释自己家孩子平常怎么讲话，第二段就学得越像。</p><p>你妈妈没说出那个绰号。这事大概救了你。</p><p>今天我们收到了外市的新园简章。我把两版家庭问卷放在一块儿了。</p><hr><p>2007　孩子怎样称呼最亲近的玩伴？　选填<br>2026　孩子怎样称呼最亲近的玩伴？　<b style="color:#a53c21">必填</b></p><p>2026　请上传孩子呼唤这位玩伴的原声。<br>　　　<span style="color:#8d301f">上传成功 · 20080613_门口.wav</span></p>`
}
window.endPage=p=>{
 let id=p.split('/')[1]
 if(id==='home'&&!S.flags.complete||id==='job'&&!S.flags.accepted||id==='wait'&&!S.flags.alerted||!['home','job','wait'].includes(id))return `<div class="lostEnding"><a href="#mail/offer">返回收件箱</a></div>`
 mark('ending-'+id)
 let name={home:'回家',job:'接班',wait:'已送达'}[id]
 let message=id==='job'?`<p class="endStamp">05 月 19 日　08:31</p><h2>交接完成</h2><p>北堤西翼　4 号听音间<br>钥匙 K-17　已移交沈沐清。<br>退回原领用人　无。</p><hr><p>08:46　给妈妈的语音</p><p>“妈，我到单位了。江澄姐姐来接的我，放心吧。”</p><p>妈妈听了两遍，回了一句。</p><p>“你什么时候开始叫她江澄姐姐了？”</p><br>${tape('end')}`:id==='wait'?`<p class="endStamp">05 月 18 日　11:08　/　姨妈</p><h2>已送达</h2><p>“沐沐，图我交给他们了。我们正往北堤赶。”</p><p>半个钟头以后，当晚结的夜班帖子消失了。</p><p>你把手机的响铃调到最大，插上充电器。<br>中午到了，手机还是没响。</p>`:`<p class="endStamp">05 月 19 日　06:42　/　姨妈</p><h2>沐沐，找着了。</h2><p>“俩人都出来了。你姐说先别跟外婆讲，等她洗个脸，自己打回去。”</p><hr><p>中午，你赶到医院。江澄坐在床沿，拿脚尖碰了碰你的鞋。</p><p>“这么大了，鞋带还系不好。”</p><p>她弯下腰，给你打了个双结。</p><hr><p>晚报确认工人遭扣留，签领单被伪造。关于那所幼儿园，稿子里一个字也没提。</p><button class="epLetter" data-ep="open">${ic('Mail')} 陶记者的回信　/　关于那份申请表　›</button>`
 return `<main class="theEnd end-${id}"><article>${message}<div class="endFooter"><small>请勿代签　／　${name}　　${['home','job','wait'].filter(a=>S.flags['ending-'+a]).length} / 3</small><div><a href="#mail/offer">继续调查</a><a href="#compose">回到写信页</a><button class="plain" data-u="settings">存档设置</button></div></div></article></main>`
}
})()
