const en=location.search.includes('en'), t=(z,e)=>en?e:z, page=location.pathname.split('/').pop().split('.')[0]||'index'
document.documentElement.lang=t('zh-CN','en')
const url=(id='index')=>id+'.html'+(en?'?en':'')
const link=(href,name)=>'<a class="out" target="_blank" rel="noopener noreferrer" href="'+href+'">'+name+' ↗</a>'
const asset=file=>/^(pdf-|cats-|platform-|job-|peepee-|tree\.|snowmail\.)/.test(file)?file:'media/'+file
const img=(src,label)=>'<img src="'+asset(src)+'" alt="'+label+'">'
const fig=(src,label)=>'<figure>'+img(src,label)+'<figcaption>'+label+'</figcaption></figure>'
const gallery=(files,label,n=3)=>'<div class="gallery" style="--n:'+n+'">'+files.map((x,i)=>fig(x,label+' · 0'+(i+1))).join('')+'</div>'
const video=(file,cover,label)=>'<video controls playsinline preload="metadata" poster="'+asset(cover)+'" src="'+file+'.mp4"></video><small>'+label+'</small>'
const part=(title,body)=>'<section><h2>'+title+'</h2>'+body+'</section>'
const box=(title,body)=>'<article><h3>'+title+'</h3><p>'+body+'</p></article>'
const pair=(...a)=>'<div class="pair">'+a.join('')+'</div>'
const stats=a=>'<div class="stats">'+a.map(([v,k])=>'<div><strong class="score">'+v+'</strong><br>'+k+'</div>').join('')+'</div>'
const tags=t(['全部','AI 产品与创作','市场营销','用户研究','商业内容'],['All','AI & product','Marketing','Research','Branded content'])
const jobs=[
['workbench',t('小人找工记','Job Quest'),'2026.12',1,'demo.jpg',t('我把 86 分的岗位排在了 90 分前面。','I reviewed the 86-point job first.'),t('两份模拟岗位里，香港那份要求流利粤语。我把它暂缓，先看上海的岗位。','The 90-point role required fluent Cantonese. I put it on hold and reviewed the Shanghai role in this simulation.')],
['platform-zero',t('零号站台','Platform Zero'),'2026.12',1,'platform-poster.jpg',t('一张车票，一个不知道终点的夜晚。','One ticket, a night with no destination.'),t('我负责角色设定、分镜、选片和调色。镜头切得快，女孩的红围巾就成了认出她的线索。','I directed the character design, storyboards, shot selection and grade. The red scarf helps viewers follow the girl through rapid cuts.')],
['huanhuan',t('缓缓','Huanhuan'),'2026.11–12',3,'01.png',t('每周都约会，怎么没话说了？','A date every week, but nothing to say?'),t('朋友说这篇进入正题太慢。我把第三页的故事放到了开头，发出去以后，又看了看大家读了多久。','A friend found the opening slow. I moved the story from page three to page one and checked reading time after publication.')],
['peepee-uncle','PEEPEE × UNCLE','EP.03',1,'cats-poster.jpg',t('两只猫，如何接好下一镜？','Two cats, one continuous story'),t('我给两只猫分别做了角色参考，逐镜检查体型、视线和动作。','I tested character references and first frames for continuous action.')],
['facemoji','Baidu USA · Facemoji','2025.09–12',4,'',t('让键盘成为笑点的一部分','A keyboard inside the punchline'),t('我参与 100 多条海外短视频的脚本、剪辑和发布协作。','I contributed to scripts, edits and publishing across 100+ team videos.')],
['wefire','WeFIRE · Shorts','2024.08–12',4,'',t('从消费困境写到产品功能','From spending dilemmas to a product feature'),t('我把年轻人花钱时的纠结写进英文创意简报，给剪辑团队配上分镜参考。','I wrote English creative briefs and supplied storyboards and edit notes.')],
['happywan','HappyWan','US TikTok',2,'pdf-9-0.png',t('一次开箱，三个节日场景','One unboxing, three holiday settings'),t('我为海外卖家设计节日广告提案与产品演示。','I proposed a holiday ad and product demo for overseas sellers.')],
['winona',t('薇诺娜 · Botanee','Botanee · Winona'),'2024.06–08',2,'',t('敏感肌人群相信谁？','Who speaks to sensitive-skin buyers?'),t('我用 Excel 透视表比较达人表现，再逐条看评论里有没有人聊到敏感肌。','I screened creators using Excel pivot tables, engagement quality and comments.')],
['chc','CHC · TikTok Shop','2026.07–09',3,'',t('从评论识别购买阻力','Reading hesitation in live chat'),t('我参与约 70–80 场直播，整理提问并向主播反馈。','I supported about 70–80 live sessions, grouping questions and briefing hosts.')],
['christmas','Christmas Wishbook × SNOWMAIL 98','Web',1,'tree.jpg',t('把祝福变成一次拆礼物的体验','A greeting you can unwrap'),t('我设计两条互动路径，用 AI 辅助开发与迭代。','I designed two gift experiences and iterated with AI-assisted development.')]
]
const proofs={
facemoji:[['00–03s',t('天冷，猫不愿起床。','A cat refuses to leave bed.')],['03–06s',t('猫用疲惫主题键盘打字请假。','A sleepy cat keyboard appears as it calls in sick.')],['06–10s',t('硬切办公室，猫已经坐在工位。','Hard cut to the cat at work.')]],
wefire:[[t('冲突','Conflict'),t('想买的东西超出预算。','A tempting purchase exceeds the budget.')],['Meme',t('猫咪表情代替理财说教。','A cat reaction carries the emotion.')],[t('植入','Feature'),t('用记账或预算功能回应开头的纠结。','Resolve the dilemma with tracking or budgeting.')]],
winona:[[t('受众','Audience'),t('敏感肌需求与近期内容是否吻合？','Do recent posts match sensitive-skin concerns?')],[t('老伙伴','Returning'),t('比较历史转化与真实产品讨论。','Compare past conversion and substantive product discussion.')],[t('新达人','New'),t('对照多篇近期内容的互动质量，避免单篇爆款误导。','Compare engagement across posts to avoid a one-hit bias.')]],
chc:[[t('尺码','Sizing'),t('先讲试穿参照和版型，再谈搭配。','Lead with fit and try-on references before styling.')],[t('面料','Fabric'),t('切近景，展示厚薄与垂坠感。','Show thickness and drape in close-up.')],[t('价格','Price'),t('解释到手价与优惠条件，再指向购买入口。','Explain final price and offer terms before linking to checkout.')]],
happywan:[[t('开头两秒','First two seconds'),t('居家送礼、办公室交换、冬日户外快速切换。','Cut between home gifting, an office exchange and winter outdoors.')],[t('输入','Input'),t('回到商品图和三秒开箱素材，解释成片从哪里来。','Reveal the product still and three-second unboxing behind the outputs.')],[t('验证计划','Evaluation plan'),t('追踪教程点击与首次 API 调用。提案未报告投放结果。','Track tutorial clicks and first API calls. No campaign results claimed.')]]
}
const decisions='<div class="decision"><span><b>90 · '+t('香港 / 暂缓','Hong Kong / Hold')+'</b><br>'+t('要求流利粤语，硬条件未满足。','Fluent Cantonese required. Hard gate unmet.')+'</span><span><b>86 · '+t('上海 / 进入队列','Shanghai / Queue')+'</b><br>'+t('海外社媒和电商经验匹配，交由人审。','Social and e-commerce fit. Human review next.')+'</span></div>'
const meta=d=>'<small>'+tags[d[3]]+'　/　'+d[2]+'</small>'
const research=part('<span id="research">' + t('研究手记','Research notes') + '</span>',pair(
'<article><small>NYU　/　2025.11　 ·　'+t('个人民族志','Individual ethnography')+'</small><h3>Most American in China, Most Chinese in America</h3><p>'+t('我原以为说得流利，就会感到归属。两场短观察里，参与者在英语组更主动。一次半结构访谈却把“开口容易”和“感到被理解”分开了。','I expected fluency to imply belonging. Across two brief observations the participant spoke up more in English. One semi-structured interview separated ease of speaking from feeling understood.')+'</p><details><summary>'+t('观察与访谈怎样互相校正？','How did the interview change my reading?')+'</summary>'+t('我对照发起对话的行为和受访者对共同文化经历的解释，重新审视自己的预设。样本仅一人，且事先相识，不能推及群体。做用户访谈时，我也会追问沉默和参与背后的感受。','I compared who initiated conversation with the role of shared cultural experience in the interview. One prior acquaintance limits generalization. In user research I now ask what participation or silence felt like.')+'</details></article>',
'<article><small>NYU　/　2025.05.05　 ·　'+t('团队课程研究','Team coursework')+'</small><h3>Creative Self-Efficacy, Mental Health, & Resilience in College Students</h3><p>'+t('大学生的创造性自我效能、心理健康与韧性如何关联？Research Methods II 团队项目使用 SPSS 分析变量关系。','How are creative self-efficacy, mental health and resilience related in college students? Our Research Methods II team used SPSS to examine associations.')+'</p><details><summary>'+t('我的方法反思 · 回归与中介','My methods note · Regression and mediation')+'</summary>'+t('团队的回归分析中，有一条路径未达到统计显著。仅凭这一点无法排除间接效应。我建议用 bootstrap 置信区间评估间接效应。这是复核建议，尚无重算结论。','One regression path in our analysis was nonsignificant. That alone cannot rule out an indirect effect. I would estimate a bootstrap confidence interval for that effect. This is a proposed check, not a reanalysis.')+'</details></article>'))

const contactEmail='rr4165@nyu.edu'
const mailLink=(label,subject='')=>'<a class="contact-link" href="mailto:'+contactEmail+(subject?'?subject='+encodeURIComponent(subject):'')+'">'+label+'</a>'
const contactActions=()=>'<div class="contact-actions">'+mailLink(t('联系我','Contact me'))+mailLink(t('索取简历','Request résumé'),t('任仁｜简历索取','Ren Ren | Résumé request'))+'</div>'

function home(){
const names=t(['AI 求职工具','动画短片 · 14 秒','心理学专栏'],['AI job search prototype','Animated teaser · 14s','Psychology series · Week 4'])
const art=[
 '<div class="screen">'+img('demo.jpg',t('模拟岗位列表','Simulated job list'))+'</div>',
 img('platform-poster.jpg',t('零号站台成片','Platform Zero still')),
 '<div class="pages">'+img('01.png','EP24 · 01')+img('06.png','EP24 · 06')+'</div>'
]
const featured=jobs.slice(0,3).map((d,i)=>`
 <a class="piece ${['lead','side movie','side journal'][i]}" href="${url(d[0])}">
 ${art[i]}<div class="caption"><span>0${i+1}　/　${names[i]}</span><h3>${d[1]}</h3>
 ${i===0?'<p>'+t('我给自己做了个筛选岗位的工具。<br>它会给出匹配理由，最后由我决定投不投。','A tool I built for my own search.<br>It explains each match. I decide where to apply.')+'</p>':''}</div>
 <i aria-hidden="true">↗</i></a>`).join('')
const stories=t([
 '两只猫走进地下城，下一镜怎么接？',
 '猫咪打字请假的那一秒，键盘成了笑点。',
 '想买，又怕超支。我把这种纠结写成了猫咪表情包的创意简报。',
 '同一段开箱素材，能拍出几种节日气氛？',
 '挑选护肤达人时，我会先看评论里的人在问什么。',
 '观众点开了商品，为什么还在问主播穿什么码？',
 '一棵可以装饰的树，一间可以寄信的雪夜邮局。'
],[
 'Two cats enter a dungeon. How do you match the next cut?',
 'The keyboard becomes the punchline when a cat calls in sick.',
 'A cat meme captures the hesitation between wanting something and staying on budget.',
 'How many holiday scenes can one unboxing inspire?',
 'When choosing skincare creators, I start with the questions under their posts.',
 'Shoppers clicked the item. Why were they still asking what size the host wore?',
 'Decorate a tree or send a letter from a snowy post office.'
])
const artFiles={ 'peepee-uncle':['pdf-8-0.jpeg','pdf-8-1.jpeg','pdf-8-2.jpeg'],happywan:['pdf-9-0.png'],christmas:['tree.jpg','snowmail.jpg'] }
const icons={
 facemoji:'M16 35h88v52H71L57 100V87H16z M28 50h7m10 0h7m10 0h7m10 0h8M28 61h7m10 0h7m10 0h7m10 0h8M44 73h31M83 18v10m-5-5h10',
 wefire:'M22 81V38l27-15 26 15v43L49 96z M22 38l27 16 26-16M49 54v42M35 30l27 16M75 65h25V28m-12 12 12-12 12 12',
 winona:'M57 93Q29 92 21 64Q45 58 57 80M57 94Q60 52 98 56Q96 85 57 94M58 76Q39 50 65 19Q87 47 58 76M58 52v51',
 chc:'M15 22h73v51H50L30 91V73H15z M33 48h1m15 0h1m15 0h1M95 43h11v46H91v14L75 89H54'
}
const archive=jobs.slice(3).map((d,i)=>{
 const frames=artFiles[d[0]]
 const visual=frames?frames.map(x=>img(x,d[1])).join(''):`<svg viewBox="0 0 120 120" aria-hidden="true"><path d="${icons[d[0]]}" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/></svg>`
 return `<a data-group="${d[3]}" href="${url(d[0])}"><div class="plate ${d[0]}">${visual}</div><div class="description"><small>${tags[d[3]]}　/　${d[2]}</small><h3>${d[1]}</h3><p>${stories[i]}</p></div><i aria-hidden="true">↗</i></a>`
}).join('')
return `<div class="intro"><div><small>SELECTED WORK　 /　 2024–2026</small><h1>${t('AI 产品 × 用户洞察 × 内容创作','AI Products × User Insights × Content Creation')}</h1></div>
 <div class="intro-summary"><p>${t('我在纽约大学学应用心理学，辅修商业研究。做产品和内容时，我从访谈和数据里找线索，再用 AI 把想法做成能试用的原型、短片和图文。','I studied Applied Psychology at NYU with a minor in Business Studies. I use interviews and data to shape ideas, then work with AI to make prototypes, short films and illustrated stories.')}</p>${contactActions()}</div></div>
 <div class="grid" id="work">${featured}</div>`+research+part('<span id="archive">'+t('作品档案','Archive')+'</span>','<div class="filters">'+tags.map((x,i)=>'<button aria-pressed="'+(!i)+'" data-filter="'+i+'" aria-label="'+x+'"><span>'+x+'</span><b>'+t(['全部','AI 创作','营销','研究','商业'],['All','AI','Marketing','Research','Brand'])[i]+'</b></button>').join('')+'</div><div class="cards">'+archive+'</div>')+
part('<span id="about">'+t('关于我','About me')+'</span>',pair('<div><small>NYU STEINHARDT　 /　 2026.05</small><h3>B.S. Applied Psychology<br>Minor in Business Studies</h3>'+t('做直播复盘时，我会先翻观众的留言。有人点开了商品，迟迟没下单，问的却是主播穿了什么码。这样的细节会改变下一场直播先讲什么。<br><br>我想继续做用户研究和产品设计，尤其是给创作者用的 AI 工具。','After a live stream, I read the comments first. Some viewers clicked but hesitated over size, asking what the host wore. That changes what we explain first next time.<br><br>I want to keep working in user research and product design, especially on AI tools for creators.')+'</div>','<div class="facts">'+['2024.06　Botanee · '+t('消费者与达人分析','Consumer and creator analysis'),'2024.08　WeFIRE · '+t('英文内容','English content'),'2025　'+t('春季','Spring')+' · NYU QUEST','2025.09　Baidu USA · Facemoji','2026.07　CHC Fashion Group · TikTok Shop'].map(s=>'<div>'+s+'</div>').join('')+'</div>'))

}
function job(){
return video('job-workflow','demo.jpg',t('12.23 · 60 秒配音演示｜模拟岗位和预载分析，无实时推理或自动投递。','Dec 23 · 60s narrated simulation. Preloaded analysis, no live inference or submission.'))+decisions+
part(t('那些不该排在前面的岗位','Check eligibility before ranking'),t('最初，我想把能找到的岗位都收进来。很快我发现，自己每天都在重新看同一份招聘信息，有些甚至已经过期了。后来我改了顺序，先查岗位是否还有效、有没有看过，再让 AI 解释匹配的理由。','Duplicates and expired posts crowded out useful leads. I moved verification ahead of ranking and kept a reason for each decision.')+
'<div class="gallery">'+[t('搜索岗位 → 核验编号','Search → Verify ID'),t('硬条件 → AI 匹配理由','Hard gates → AI rationale'),t('人审 → 手动投递 → 核对回执','Human review → Manual application → Receipt check')].map((x,i)=>'<article><small>0'+(i+1)+'</small>'+x+'</article>').join('')+'</div>'+fig('score86.jpg',t('12.23 模拟演示 · 00:41 上海岗位的评分明细','Dec 23 simulation · 00:41 Shanghai role score breakdown')))+
part(t('V15 里，我把匹配度和申请状态分开了','V15 · Two questions behind one score'),pair(box('FitScore',t('经历和岗位需求有多吻合？我要求 AI 说明判断依据，方便逐项检查。','How relevant is the experience? I ask AI to explain the evidence for each match.')),box('Actionability',t('现在能否行动？按职位编号、规范网址和日期识别重复与重发，区分同岗已投和同公司历史申请。','Can I act now? ID, canonical URL and date evidence separate reposts from duplicates and past company history from same-job applications.')))+
'<article><small>'+t('只读脱敏示意 · 12.28 固定测试数据 · 非后台截图','Read-only illustration · Dec 28 fixture · Reconstructed view')+'</small>'+stats([['6',t('输入','Input')],['4',t('去重后','Unique')],['3','Review'],['1','Archive']])+'Ready 0　·　Outreach 0<p>'+t('核实无候选与来源未解析分开记录。保留失败时间、未覆盖来源和每一层的数量。','Verified empty sources and unresolved searches are logged separately, alongside failure times, coverage gaps and counts at each stage.')+'</p></article>')+
part(t('回执顺序不该改变申请状态','Does receipt order affect the result?'),t('测试时，同名岗位有时会收到两封回执，只有一封带职位编号。旧规则会受邮件顺序影响。我改成先认编号，再用两种顺序各跑了一遍。','Ambiguous receipts for identical titles interfered with exact matches. I prioritized ID evidence.')+pair(box(t('先无编号再精确，或反向','Missing ID then exact ID, or reversed'),t('两种顺序均判为已申请。','Both orders resolve to applied.')),box(t('只有无编号回执','Only a receipt without ID'),t('进入复核，保留不确定性。','Keep it in review.')))+t('2026.12.28 · 三次规则回归耗时 132 / 88 / 108 ms。仅代表固定样本，不能推断联网搜索速度或投递效率。筛选、去重和回执匹配规则已实现。真实来源的采集还在试跑，下一步会核查遗漏和误判。','Dec 28, 2026 · Three rule checks took 132 / 88 / 108 ms on fixed inputs. They do not measure search speed or application outcomes. Screening, deduplication and receipt rules are implemented. Live collection is in shadow testing. Next I will audit omissions and false matches.'))
}
const filmVersions=[{date:'2026.12',seconds:14,file:'platform-zero',poster:'platform-poster.jpg'}]
function film(){
return video(filmVersions[0].file,filmVersions[0].poster,t('2026.12 · 14 秒成片｜AI 生成，人工选片与后期','Dec 2026 · 14s final cut, AI generation with human selection and finishing'))+
part(t('从站台到车厢','Where is she going?'),t('手上的额度只够做 14 秒。我用车票、铁轨和车窗把镜头串起来。站灯是暖橙色的，车窗外的夜色偏蓝紫。','The generation budget allowed a brief teaser. Indigo nights and warm station lights mark the spaces. A ticket, rails and windows connect the cuts.')+gallery([0,1,2,3].map(i=>'pdf-7-'+i+'.jpeg'),t('镜头参考','Shot reference'),4))+
part(t('红围巾和耳机线','Define the character before choosing motion'),pair(fig('early.png',t('早期设定 · 蓝紫短发','Early design · Indigo bob')),fig('turn.png',t('角色三视图 · Nagi','Character turnaround · Nagi')))+t('换一个角度，女孩就可能像另一个人。我在提示词里写下她慵懒的神态、围巾、耳机线和挎包。我在 Kling 和 Google Flow 的候选镜头中先核对这些特征，再看动作能否接上下一镜。','I prompted for a languid expression, red scarf, earbud wire, shoulder bag and vintage grain. In Kling and Google Flow takes I checked identity cues first, then motion across cuts.'))+
part(t('调色前后','One frame, two night palettes'),fig('compare.jpg',t('上排生成源片，下排后期版 · 0.5 / 3.5 / 7 / 10.5 / 13 秒','Generated source above, finished cut below · 0.5 / 3.5 / 7 / 10.5 / 13s'))+'<p>'+t('我把人物特写和远景排在一起调色。看最后一列，女孩脸上的暖光还在，背景已经融进了夜色。上排是生成源片，并非失败样本。35–45 秒的版本还在制作中，我想先请人静音看一遍，听听他们怎么讲这段旅程。','I aligned timecodes to check whether close-ups and landscapes still belonged together as the temperature shifted. The comparison documents grading only. The top row shows source frames, not rejected takes. For the 35–45s version in progress, I plan to ask viewers to retell the journey after a silent screening.')+'</p>')
}
function huan(){
const rows=[[22,25.5,112,13.4,13,2,0,27],[23,24.9,132,18.2,22,3,0,29],[24,24.9,515,24.5,179,12,9,29],[25,26.1,243,15.2,42,4,0,7]]
return '<div class="pair strip">'+fig('01.png',t('EP24 · 七页成稿 / 首屏','EP24 · Published opening'))+fig('06.png',t('EP24 · 成稿 / 第六页','EP24 · Published page six'))+'</div>'+
t('我每周选一个亲密关系里的小问题，连写七篇。选题、怎么讲、用哪张图，都由我定稿。AI 帮我整理数据、试排版、做插图。写作时我想象的读者是 20 到 39 岁的女性，实际读者构成还不清楚。','I plan seven stories around one relationship theme each week. I own topic, editorial direction, visual choices and approval. AI helps read exports, propose structure, produce pages and review results. Women aged 20–39 are a target hypothesis.')+
part(t('把反差从第三页移到第一屏','Move the contrast from page three to the opening'),pair(box(t('12.23 · 八页试稿，文字转述','Dec 23 · Eight-page draft, paraphrased'),t('一位试读者觉得铺垫太长。直到第三页才说出，旅行也可能只是在异地重复日常。','One reader found the setup slow. Only on page three did the draft reveal that travel can repeat familiar routines.')),box(t('七页成稿 · EP24','Seven published pages · EP24'),t('开头就比较旅行与互相挑书。小活动也可能让人发现伴侣的新兴趣。保留自我扩展概念和 20–30 分钟可做的练习。','I opened with travel versus picking books for each other. A small activity can reveal unfamiliar interests. I kept self-expansion and a 20–30 minute exercise.')))+
'<details><summary>'+t('完整阅读 EP24 七页成稿','Read all seven published pages')+'</summary>'+gallery([1,2,3,4,5,6,7].map(i=>'0'+i+'.png'),'EP24 · '+t('成稿','Final'),2)+'</details>'+
'<details><summary>'+t('第四周 · 灰蓝色系列封面','Week four · Blue-gray cover series')+'</summary><div class="gallery">'+[22,23,24,25,26,27].map(i=>fig(i===24?'01.png':'EP'+i+'.png','EP'+i+' · '+t('已发布','Published'))).join('')+'</div></details>')+
part(t('四篇笔记发布后的第一天','What did readers save after a day?'),'<small>'+t('2026.12.28 汇编 · 横条表示浏览量，标尺上限 180 次','Compiled Dec 28, 2026 · Views, scale to 180')+'</small><div class="stats metrics">'+rows.map(([i,h,x,c,v,l,s,a])=>'<div><small>EP'+i+'　'+h+'h</small><b>'+v+t(' 浏览',' views')+'</b><i class="bar" style="width:'+v/1.8+'%"></i>'+x+t(' 曝光',' impressions')+'<br>CTR '+c+'%<br>'+l+t(' 赞 · ',' likes · ')+s+t(' 收藏',' saves')+'<br>Ø '+a+'s</div>').join('')+'</div>'+t('在这四篇中，EP24 的浏览和收藏最多。EP23 和 EP24 平均观看时长同为 29 秒，收藏行为却不同。','EP24 led these four posts in views and saves. EP23 and EP24 both averaged 29 seconds yet drew different numbers of saves.'))+
part(t('EP19 的封面点击率更高，EP24 的收藏更多','Do more clicks mean more saves?'),'<small>2026.12.28　09:31 UTC+8 · '+t('不同主题，不同发布时长','Different topics and post ages')+'</small>'+pair(box('EP19 · 192.7h',t('冲突型标题 · 封面 CTR 27.4%<br>344 浏览 / 9 赞 / 1 收藏<br>平均 15 秒 · 收藏 / 浏览 0.29%','Conflict headline · Cover CTR 27.4%<br>344 views / 9 likes / 1 save<br>Mean 15s · Saves/views 0.29%')),box('EP24 · 61.2h',t('约会与自我扩展 · 封面 CTR 21.7%<br>206 浏览 / 12 赞 / 10 收藏<br>平均 31 秒 · 收藏 / 浏览 4.85%','Dating and self-expansion · Cover CTR 21.7%<br>206 views / 12 likes / 10 saves<br>Mean 31s · Saves/views 4.85%')))+
t('封面 CTR 使用平台口径（封面点击 / 封面曝光），不能用总浏览除以总曝光重算。收藏率以浏览次数为分母，不代表独立用户。两篇主题不同，无法把差异归因于缩页或发布时间。','Cover CTR uses platform cover clicks and cover impressions. Total views divided by total impressions is a different measure. Saves per view do not count unique readers. These topics cannot isolate length or timing effects.')+
'<p><b>2026.12.28　21:53 · EP24 / 73.6h</b><br>'+t('1,029 曝光，207 浏览，12 赞，10 收藏，CTR 21.7%，平均 31 秒，收藏 / 浏览 4.83%。当晚 31 条记录中点赞数和收藏数均最高，未据此判断收藏率排名。','1,029 impressions, 207 views, 12 likes, 10 saves, 21.7% CTR, mean 31s, 4.83% saves/views. Absolute likes and saves led 31 records that evening. This does not rank save rates.')+'</p>'+
'<details><summary>'+t('账号窗口 · 分开看累计数据','Separate account windows')+'</summary>'+t('2026.11.23–12.22 · 13,035 曝光，1,821 浏览，42 主页访客，净增 5 关注。<br>2026.12.21–27 · 2,374 曝光，389 浏览，封面 CTR 18.9%，10 收藏，净增 1 关注。','Nov 23–Dec 22, 2026 · 13,035 impressions, 1,821 views, 42 profile visitors, +5 net followers.<br>Dec 21–27, 2026 · 2,374 impressions, 389 views, 18.9% cover CTR, 10 saves, +1 net follower.')+'</details>')+
part(t('下一篇，先改纯文字页','Change one variable at a time'),t('手机上看，纯文字页的字都挤在上半截，下面却空了一大块。我想先把段落拉开，找主题相近、同为工作日发布的笔记，隔一天再看阅读时长。之后再分开试七页与八页、开头文案、插画位置，以及 20:18 定时和 19:17 手动发布。每次只改一项。','Text-only pages felt top-heavy. I will adjust spacing first, match topic and day type, log at equal post ages, then test opening copy, illustration placement and seven versus eight pages separately. EP24 was scheduled at 20:18. A direct 19:17 post needs a separate comparison.')+'<br>'+link('https://xhslink.com/o/6ylS3ELoweF',t('账号主页','Profile'))+link('https://xhslink.com/o/23wT19dcotO','EP15'))
}
function other(k){
if(k==='peepee-uncle')return video(k,'cats-poster.jpg',t('第三集审片 · Google Flow','Episode three review · Google Flow'))+gallery([0,1,2].map(i=>'pdf-8-'+i+'.jpeg'),t('原站角色与镜头参考','Character and shot reference'))+pair(box(t('锁定首帧','First-frame control'),t('对话镜头用角色卡固定体型和性格，需要准确构图时指定首帧。','Character cards guide body proportions and personality in dialogue. I specify the opening frame for precise blocking.')),box(t('逐镜筛选','Shot selection'),t('检查四肢和视线、动作落点以及下一镜的空间。三张图为参考素材，未收录失败版本。','I check limbs, eyelines, action endpoints and room for the next shot. The stills are references. Rejected versions are unavailable.')))
if(k==='christmas')return pair(...['Christmas Wishbook','SNOWMAIL 98'].map((x,i)=>'<div>'+fig(i?'snowmail.jpg':'tree.jpg',x+' · '+t('原站作品图','Portfolio still'))+'<h3>'+x+'</h3>'+[t('选角色和动作，定制树色、装饰与礼盒内容。','Choose a character and actions, then customize tree color, decorations and gifts.'),t('在像素邮局选择角色，写信并把礼物寄给对方。','Pick a character in a pixel post office and mail a letter and gift.')][i]+'<br>'+link('https://rr4165.github.io/christmas-wishbook/'+(i?'snowmail98/?v=28':'?v=f58dcc5'),t('试玩','Try it'))+'</div>'))+t('生成礼物链接后，对方可以打开链接拆礼物、读祝福。','Recipients can open a gift link to unwrap a present and read the greeting.')
const notes={
facemoji:t('独立脚本分镜 · 外链为另一条团队成片。复盘时区分猫咪笑点带来的观看和键盘相关评论，播放量不能证明转化。','Independent script breakdown. The linked team video is a separate example. I distinguish reactions to the joke from keyboard questions. Views alone cannot establish conversion.'),
wefire:t('英文简报方法复刻 · 团队负责成片剪辑。下方为独立发布样本，非逐帧对应。','Reconstructed English brief structure. Team editors cut the videos. The links are separate published examples.'),
winona:t('脱敏筛选矩阵 · 从反复出现的皮肤顾虑回推适合的使用场景，不披露名单或商业数据。','Redacted screening matrix. Recurring skincare concerns guide usage scenarios. Creator identities and commercial data are omitted.'),
chc:t('脱敏评论分类 · 每周比较曝光、商品点击和下单，区分未点击与点击后犹豫，再调整讲解顺序。','Anonymized comment categories. Weekly impressions, clicks and orders separate missed clicks from post-click hesitation and inform the next script.'),
happywan:t('独立提案 · 节日广告分镜摘要','Independent pitch · Holiday storyboard summary')}
return (k==='happywan'?fig('pdf-9-0.png',notes[k]):'')+part(t('工作记录','Method and decisions'),notes[k]+'<div class="gallery">'+proofs[k].map(x=>box(...x)).join('')+'</div>')+({facemoji:link('https://www.tiktok.com/t/ZPNHATpq9/','TikTok')+link('https://www.tiktok.com/@rrren9786','TikTok · '+t('账号','Profile')),wefire:['7hPOGV6EHHk','ct_kUJSMNmY'].map((x,i)=>link('https://youtube.com/shorts/'+x,'Shorts 0'+(i+1))).join('')}[k]||'')
}
const notesByProject={
 facemoji:t('我把键盘放在角色打字请假的那一秒，让产品跟着动作出现。公开链接是团队的另一条成片，不能用它推算这段脚本能带来多少安装。','I introduced the keyboard when the character typed a sick-day message. The team video linked here is a different example and cannot establish installs from this script.'),
 wefire:t('只写“好笑”很难让剪辑师知道要保留什么。我把场景、表情和产品出现的时机写进简报，交给团队剪辑。现有数据无法判断多少人因此开始记账。','“Make it funny” left too much open to interpretation. I specified the setting, reaction and product timing in the briefs for our editors. We could not attribute new tracking habits to the shorts.'),
 winona:t('新达人缺少合作记录，我就多看几篇内容，区分产品提问和普通点赞。筛选建议供秋季推广选人参考，未追踪个人销售贡献。','For new creators I compared several posts and separated product questions from likes. The shortlist informed autumn campaign planning. Individual sales impact was not measured.'),
 chc:t('同样没有下单，尺码和价格问题需要不同的回应。我把高频问题整理成每周讲解建议，无法单独判断每条建议对成交的影响。','Sizing and price questions call for different answers. I turned repeated questions into weekly talking points. The sales effect of individual changes was not isolated.'),
 christmas:t('同一份祝福，我试了两种打开方式。喜欢布置场景的人可以装饰树，想直接写信的人可以去邮局。两版都能试玩，尚未比较使用偏好。','I tried two ways to give a greeting. Decorate the tree or go straight to writing a letter. Both are playable. I have not measured preferences.'),
 'peepee-uncle':t('换镜头时，我用上一镜的视线和动作落点来挑下一镜的首帧。这里保留第三集审片，尚未验证更长故事中的稳定性。','I chose the next opening frame by matching eyelines and the previous action. The episode three cut shows that test. Longer sequences remain untested.')
}
function detail(d){
let next=jobs[[2,3,0,1,5,6,4,8,2,0][jobs.indexOf(d)]]
document.title=d[1]+' · Ren Ren'
return '<div class="case"><div class="casehead"><div>'+meta(d)+'<h1>'+d[1]+'</h1></div><div><strong>'+d[5]+'</strong><p>'+d[6]+'</p></div></div>'+({workbench:job,'platform-zero':film,huanhuan:huan}[page]||(()=>other(page)))()+(notesByProject[page]?'<p class="afterword">'+notesByProject[page]+'</p>':'')+part(t('接着看','Up next'),'<a class="out" href="'+url(next[0])+'">'+next[1]+' →</a><a class="out" href="'+url()+'#archive">'+t('全部档案','Archive')+'</a>')+'</div>'
}
const nav=['work','research','archive','about'].map((x,i)=>'<a href="'+url()+'#'+x+'">'+t(['作品','研究','档案','关于我'][i],['Work','Research','Archive','About'][i])+'</a>').join('')
document.body.innerHTML='<header><a href="'+url()+'">任仁 <span>Ren Ren</span></a><nav>'+nav+'<button id="lang">'+t('EN','中文')+'</button></nav></header><main>'+(page==='index'?home():detail(jobs.find(d=>d[0]===page)))+'</main><footer><a href="'+url()+'">↑ '+t('返回首页','Home')+'</a>REN REN　/　2026　·　'+'V2.7'+'</footer><dialog><button>'+t('关闭','Close')+' ×</button><img alt=""></dialog>'

if(page==='index'){
 const about=document.querySelector('section:has(#about)')
 if(about)about.insertAdjacentHTML('beforeend','<div class="contact-panel"><div><small>'+t('招聘联系','RECRUITMENT CONTACT')+'</small><h3>'+t('联系任仁','Contact Ren')+'</h3><a class="contact-address" href="mailto:'+contactEmail+'">'+contactEmail+'</a></div>'+contactActions()+'</div>')
}
document.querySelector('footer').insertAdjacentHTML('beforeend','<a class="footer-contact" href="mailto:'+contactEmail+'">'+t('招聘联系','Contact')+' ↗</a>')

document.querySelectorAll('[data-filter]').forEach(b=>b.onclick=()=>{
 document.querySelectorAll('[data-filter]').forEach(x=>x.setAttribute('aria-pressed',x===b))
 document.querySelectorAll('[data-group]').forEach(x=>x.hidden=+b.dataset.filter>0&&x.dataset.group!==b.dataset.filter)
})
const dialog=document.querySelector('dialog')
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&dialog.open)dialog.close()
})
dialog.onclick=()=>dialog.close()
document.querySelectorAll('figure img').forEach(x=>{
 x.tabIndex=0;x.setAttribute("role","button")
 x.onclick=()=>{const big=dialog.querySelector('img');big.src=x.src;big.alt=x.alt;dialog.showModal()}
 x.onkeydown=e=>{if(['Enter',' '].includes(e.key)){e.preventDefault();x.click()}}
})
// V2.7 · all media stays in the local portfolio.
const reduced = matchMedia('(prefers-reduced-motion: reduce)')
const one = (sel, root=document)=>root.querySelector(sel)
const all = (sel, root=document)=>Array.from(root.querySelectorAll(sel))
document.body.insertAdjacentHTML('afterbegin',`<svg class="contours" aria-hidden="true" viewBox="0 0 1200 820" preserveAspectRatio="none">
<g fill="none" stroke="currentColor" stroke-width=".85">${Array.from({length:15},(_,i)=>
`<path d="M${890+i*25} -90 C${1250+i*15} 200 ${360+i*13} 212 ${595+i*11} ${386+i*12} S1070 ${240+i*25} 1280 ${407+i*18}"/>`).join('')}</g></svg>`)
const menu=one('nav'), tabs=all('a',menu)
const jelly=document.createElement('span')
jelly.className='jelly'
menu.prepend(jelly)
jelly.style.transition='none'
function pointTo(tab,play=false){
 const moved=!tab.hasAttribute('data-on')
 tabs.forEach(a=>a.toggleAttribute('data-on',a===tab))
 jelly.style.width=tab.offsetWidth+'px'
 jelly.style.transform='translateX('+tab.offsetLeft+'px)'
 if(play && moved && !reduced.matches){
  jelly.classList.remove('bounce')
  void jelly.offsetWidth
  jelly.classList.add('bounce')
 }
}
let viewHash=location.hash
function activeTab(){
 const current=tabs.find(a=>a.hash===viewHash)||tabs[0]
 tabs.forEach(a=>a===current?a.setAttribute('aria-current','location'):a.removeAttribute('aria-current'))
 pointTo(current)
}
tabs.forEach(tab=>{
 tab.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')pointTo(tab,true)})
 tab.addEventListener('focus',()=>pointTo(tab,true))
 tab.addEventListener('pointerdown',()=>pointTo(tab,true))
})
menu.addEventListener('pointerleave',activeTab)
menu.addEventListener('focusout',()=>requestAnimationFrame(()=>{if(!menu.contains(document.activeElement))activeTab()}))
const notice=document.createElement('div')
notice.className='destination'
notice.setAttribute('role','status')
document.body.append(notice)
let hideNotice
if(page==='index'){
 const destinations=tabs.map(tab=>one(tab.hash))
 const labels=t(['精选作品','研究手记','作品档案','关于我'],['Selected work','Research notes','Archive','About me'])
 function monitor(){
  const bottom=innerHeight+scrollY>=document.documentElement.scrollHeight-3 && one('#archive').getBoundingClientRect().top<20
  const visible=destinations.filter(node=>node.getBoundingClientRect().top<Math.min(230,innerHeight*.33))
  const hash=bottom?'#about':'#'+(visible.at(-1)||destinations[0]).id
  if(viewHash!==hash){viewHash=hash;activeTab()}
 }
 function showDestination(hash){
  const i=tabs.findIndex(tab=>tab.hash===hash)
  if(i<0)return
  viewHash=hash
  activeTab()
  notice.textContent=labels[i]
  notice.classList.add('visible')
  clearTimeout(hideNotice)
  hideNotice=setTimeout(()=>notice.classList.remove('visible'),1600)
 }
 tabs.forEach(tab=>tab.addEventListener('click',e=>{
  if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return
  e.preventDefault()
  if(location.hash!==tab.hash)history.pushState(null,'',tab.hash)
  const target=one(tab.hash)
  target.tabIndex=-1
  target.focus({preventScroll:true})
  target.scrollIntoView({behavior:reduced.matches?'instant':'smooth',block:'start'})
  showDestination(tab.hash)
 }))
 addEventListener('scroll',monitor,{passive:true})
 addEventListener('resize',monitor)
 addEventListener('hashchange',()=>showDestination(location.hash))
 if(location.hash)showDestination(location.hash)
 else monitor()
}
addEventListener('scroll',()=>one('header').classList.toggle('pinned',scrollY>60),{passive:true})
one('#lang').onclick=()=>location.href=page+'.html'+(en?'':'?en')+(page==='index'&&scrollY>150?viewHash:location.hash)

new ResizeObserver(activeTab).observe(menu)
document.fonts.ready.then(activeTab)
activeTab()
void jelly.offsetWidth
jelly.style.removeProperty('transition')
function fade(node,dx=0){
 if(!reduced.matches)node.animate([{opacity:.65,translate:dx+'px 5px'},{opacity:1,translate:'0 0'}],{duration:420,easing:'cubic-bezier(.2,.72,.3,1)'})
}
const reveals=new IntersectionObserver(entries=>{
 for(const e of entries)if(e.isIntersecting){fade(e.target);reveals.unobserve(e.target)}
},{rootMargin:'0px 0px 36px 0px'})
all('figure img,.plate img').forEach(el=>reveals.observe(el))
all('.piece').forEach(card=>{
 function ripple(e){
  if(reduced.matches)return
  const rect=card.getBoundingClientRect(),ring=document.createElement('span')
  ring.className='ripple'
  ring.style.cssText='left:'+(e.clientX-rect.left)+'px;top:'+(e.clientY-rect.top)+'px;width:'+Math.max(rect.width,rect.height)*1.8+'px'
  card.append(ring)
  setTimeout(()=>ring.remove(),850)
 }

 card.addEventListener('pointerdown',e=>{if(e.isPrimary)ripple(e)})
})
// Native buttons, swipe gestures and keyboard navigation share one slide state.
function carousel(host,surface,photo,files,labels){
 const controls=document.createElement('div')
 controls.className='switcher'
 controls.innerHTML='<button type="button" aria-label="'+t('上一张','Previous image')+'">‹</button><button type="button" aria-label="'+t('下一张','Next image')+'">›</button><output aria-live="polite"></output>'
 host.append(controls)
 const output=one('output',controls)
 let n=0, start=null, blockUntil=0
 function move(step){
  n=(n+step+files.length)%files.length
  output.value=String(n+1).padStart(2,'0')+' / 0'+files.length
  photo.alt=labels[n]
  const caption=one('figcaption',surface)
  if(caption)caption.textContent=labels[n]
  if(step){
   photo.onload=()=>fade(photo,step*12)
   photo.src=asset(files[n])
  }
 }
 move(0)
 all('button',controls).forEach((button,i)=>button.onclick=()=>move(i?1:-1))
 host.addEventListener('keydown',e=>{
  if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();move(e.key==='ArrowRight'?1:-1)}
 })
 surface.style.touchAction='pan-y pinch-zoom'
 photo.style.touchAction='pan-y pinch-zoom'
 photo.draggable=false
 surface.addEventListener('pointerdown',e=>{if(e.isPrimary && e.button===0)start=[e.clientX,e.clientY]})
 surface.addEventListener('pointercancel',()=>start=null)
 surface.addEventListener('pointerup',e=>{
  if(!start)return
  const x=e.clientX-start[0], y=e.clientY-start[1]
  start=null
  if(Math.abs(x)>38 && Math.abs(x)>Math.abs(y)*1.4){
   blockUntil=performance.now()+320
   move(x<0?1:-1)
  }
 })
 surface.addEventListener('click',e=>{
  if(e.detail && performance.now()<blockUntil){e.preventDefault();e.stopImmediatePropagation()}
 },true)
}
const movie=one('.movie')
if(movie){
 const reel=document.createElement('div')
 reel.className='reel'
 movie.before(reel)
 reel.append(movie)
 carousel(reel,movie,one('img',movie),['platform-poster.jpg',...Array.from({length:4},(_,i)=>'pdf-7-'+i+'.jpeg')],t(['列车里的女孩','站台','手中的车票','红围巾','空中小岛'],['Girl on the train','Platform','Train ticket','Red scarf','Floating island']))
}
if(page==='huanhuan'){
 const reader=one('.case details .gallery')
 const pages=all('figure img',reader)
 reader.className='reader'
 const files=pages.map(p=>p.getAttribute('src').split('/').pop())
 const labels=pages.map(p=>p.alt)
 reader.replaceChildren(pages[0].parentElement)
 carousel(reader,one('figure',reader),pages[0],files,labels)
}
const folds=all('details')
folds.forEach(fold=>{
 const head=one('summary',fold), body=document.createElement('div')
 body.className='fold'
 while(head.nextSibling)body.append(head.nextSibling)
 fold.append(body)
 fold.addEventListener('toggle',()=>{
  if(!fold.open)return
  if(!reduced.matches)body.animate([{opacity:.1,translate:'0 -7px'},{opacity:1,translate:'0 0'}],{duration:285,easing:'ease-out'})
 })
 head.addEventListener('click',()=>{
  if(fold.open)return
  const top=head.getBoundingClientRect().top
  folds.forEach(other=>{if(other!==fold)other.open=false})
  const shift=head.getBoundingClientRect().top-top
  if(shift)scrollBy(0,shift)
 })
})
