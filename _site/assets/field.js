(() => {
  'use strict';
  const $ = s => document.querySelector(s);
  const all = s => [...document.querySelectorAll(s)];
  const bar = $('#deskbar'), drawer = $('.drawer'), nav = $('#deskbar nav');
  const locale = $('[data-locale]'), key = 'embodied-ai-product-manager-guide:locale';
  const params = new URLSearchParams(location.search);
  let pref;
  try { pref = sessionStorage.getItem(key+':visit') || localStorage.getItem(key); } catch {}
  let en = (['zh','en'].includes(params.get('lang')) ? params.get('lang') :
    pref || (/^zh/i.test(navigator.language) ? 'zh' : 'en')) === 'en';
  const t = (zh,english) => en ? english : zh;
  const lexicon = {
  "主导航": "Navigation",
  "菜单": "Menu",
  "同一台机器人，五种产品岗位": "One robot, five product roles",
  "“机器人产品经理”不是一个单一岗位。不同团队可能需要你负责本体、具身大脑、数据平台、行业方案或开发者生态。": "Pick the part you want to own, from the physical platform to industry solutions.",
  "硬件与本体": "Hardware",
  "机器人本体产品经理": "Robot hardware PM",
  "机械结构、关节、传感器、算力、成本、可靠性与量产。": "Mechanics, joints, sensing, compute, cost, reliability and production.",
  "AI 与模型": "AI and models",
  "具身大脑产品经理": "Robot intelligence PM",
  "感知、任务规划、操作能力、VLA、技能库、模型评测。": "Perception, planning, manipulation, VLA, skills and model evaluation.",
  "数据基础设施": "Data infrastructure",
  "数据 / 遥操作平台 PM": "Data and teleoperation PM",
  "示教采集、数据清洗、标注、训练、评测与部署工作流。": "Demonstrations, cleaning, labeling, training, evaluation and deployment.",
  "行业落地": "Field delivery",
  "机器人解决方案 PM": "Solutions PM",
  "仓储、制造、酒店、零售等场景，负责 POC、集成、验收和 ROI。": "Pilots, integration, acceptance and ROI in warehouses, factories, hotels and retail.",
  "软件平台": "Software",
  "开发者平台 PM": "Developer platform PM",
  "ROS 2、SDK、中间件、仿真工具、设备接入和开发者体验。": "ROS 2, SDKs, middleware, simulation, device integration and developer experience.",
  "核心原则": "First principle",
  "先写验收条件": "Write acceptance criteria first",
  "把业务目标翻译成任务、能力、指标、风险和可验证的交付。": "Break a goal into tasks, capabilities, metrics, risks and verifiable deliverables.",
  "先看懂机器人如何工作": "How the robot works",
  "产品经理不必亲自实现每个算法，但必须能解释模块关系、输入输出、失败路径和验收方法。": "Trace the handoffs between modules, inputs, outputs, failure paths and acceptance tests.",
  "用户任务 / 上层业务系统\n          ↓\n任务理解与任务规划\n          ↓\n技能 / 行为编排\n          ↓\n运动规划与轨迹生成\n          ↓\n底层控制器与执行器 → 机器人动作\n          ↑                     ↓\n状态估计 / 世界状态 ← 传感器观察\n\n独立安全机制贯穿全链路：急停、限速、保护区、故障检测、人工接管\n数据闭环贯穿全生命周期：采集 → 清洗 → 训练 → 评测 → 部署 → 反馈": "User task or business system\n         ↓\nTask interpretation and planning\n         ↓\nSkills and behavior coordination\n         ↓\nMotion and trajectory planning\n         ↓\nControllers and actuators → Action\n         ↑                    ↓\nState estimation ← Sensor observations\n\nCross-cutting safeguards include emergency stops, speed limits, protected zones, fault detection and manual takeover.\nData lifecycle · Collect → Clean → Train → Evaluate → Deploy → Review",
  "30 天学习路线": "30-day learning plan",
  "每一周都要有一个可检查的交付物，而不是只收藏文章。": "Finish each week with something you can review.",
  "第 1 周｜建立地图": "Week 1 · Map the system",
  "机器人类型、系统架构、传感器、ROS 2。交付：系统图与术语卡。": "Study robots, architecture, sensors and ROS 2. Make a diagram and glossary.",
  "第 2 周｜理解智能": "Week 2 · Understand intelligence",
  "感知、规划、控制、模仿学习、强化学习、VLA。交付：能力边界分析。": "Explore perception, planning, control, learning and VLA. Document capability limits.",
  "第 3 周｜做产品": "Week 3 · Define the product",
  "场景调研、任务拆解、PRD、数据闭环、仿真。交付：PRD 与评测方案。": "Research tasks, data and simulation. Write requirements and an evaluation plan.",
  "第 4 周｜证明能力": "Week 4 · Show your work",
  "安全、交付、ROI、作品集、JD 和面试。交付：完整项目作品集。": "Cover safety, delivery, ROI, roles and interviews. Finish your portfolio.",
  "完整学习模块": "All modules",
  "按顺序学习，也可以直接跳到当前最需要的模块。": "Follow the course or open any Chinese chapter directly.",
  "新手先读：学习路线": "Start here",
  "30 分钟建立全局认知，选定目标岗位。": "Choose a target role in 30 minutes.",
  "岗位地图": "Role map",
  "五类岗位、能力矩阵、JD 关键词。": "Five roles, skills matrix and job keywords.",
  "机器人基础": "Robot basics",
  "本体、自由度、负载、工作空间和关键参数。": "Mechanics, degrees of freedom, payload and workspace.",
  "系统架构": "Systems",
  "感知、规划、控制、ROS 2 和接口语言。": "Perception, planning, control, ROS 2 and interfaces.",
  "本体与传感器": "Body and sensors",
  "执行器、相机、LiDAR、IMU、力和触觉。": "Actuators, cameras, LiDAR, IMU, force and touch.",
  "机器人智能": "Robot intelligence",
  "VLM、VLA、模仿学习、强化学习与策略。": "VLMs, VLAs, imitation, reinforcement learning and policies.",
  "数据闭环": "Data loop",
  "遥操作、采集、数据质量、训练和部署。": "Teleoperation, collection, quality, training and deployment.",
  "仿真与 Sim-to-Real": "Simulation and sim-to-real",
  "仿真验证、域随机化和真实部署差距。": "Validation, domain randomization and deployment gaps.",
  "产品方法": "Product methods",
  "从业务需求到任务边界、能力和验收。": "From a business need to task limits and acceptance.",
  "场景设计": "Scenario design",
  "仓储、制造、酒店、零售和巡检任务。": "Warehouse, manufacturing, hospitality, retail and inspection.",
  "指标与验收": "Metrics and acceptance",
  "成功率、人工介入率、耗时、可用率与成本。": "Success, intervention, duration, uptime and cost.",
  "安全与合规": "Safety and compliance",
  "风险分析、急停、保护区与标准适用范围。": "Risk analysis, emergency stops, zones and standards.",
  "商业化": "Commercialization",
  "POC、部署、运维、ROI 与规模化。": "Pilots, deployment, maintenance, ROI and scale.",
  "求职转型": "Switching careers",
  "能力证据、简历、作品集和 JD 匹配。": "Evidence, CV, portfolio and job matching.",
  "作品集项目": "Capstone project",
  "完成一套仓储拣选工作站产品方案。": "Design a warehouse picking station.",
  "面试题库": "Interview practice",
  "40 道问题与结构化回答框架。": "40 questions and structured answer guides.",
  "术语表": "Glossary",
  "建立机器人产品经理的共同语言。": "Shared vocabulary for robotics teams.",
  "可直接复制的实战模板": "Practical templates",
  "选一份模板，用自己的场景填一遍。": "Pick one and fill it with details from your own project.",
  "场景调研": "Field research",
  "访谈、流程、痛点、现场约束与待验证假设。": "Interviews, workflows, pain points, constraints and assumptions.",
  "任务拆解": "Task breakdown",
  "输入、输出、子任务、能力映射与异常路径。": "Inputs, outputs, subtasks, capabilities and exceptions.",
  "机器人 PRD": "Robot PRD",
  "需求、系统方案、指标、验收与运维。": "Requirements, design, metrics, acceptance and maintenance.",
  "评测与验收": "Evaluation plan",
  "测试条件、指标口径、测试用例与失败分类。": "Test conditions, metrics, cases and failure categories.",
  "数据采集规格": "Data specification",
  "视频、状态、动作、时间戳和数据治理。": "Video, state, actions, timestamps and governance.",
  "POC 与 ROI": "Pilot and ROI",
  "客户基线、投入、收益、通过条件和止损条件。": "Baseline, investment, returns, success and stop criteria.",
  "不买机器人，也能开始": "Start without hardware",
  "先从公开数据和仿真学习，不要把购买硬件当作入门门槛。": "Learn with public data and simulation.",
  "查看公开数据集、数据可视化、模仿学习教程和仿真路径。": "Explore datasets, visualizations and imitation learning.",
  "官方文档": "Official docs",
  "学习机器人策略训练、仿真环境与评估工作流。": "Study policy training, simulation and evaluation.",
  "官方入口": "Official site",
  "理解机器人软件模块如何通信。": "Learn how software modules communicate.",
  "了解跨机器人形态的数据集与机器人学习研究。": "Explore datasets and research across robot forms.",
  "研究介绍": "Research",
  "资料边界与作者": "Scope and author",
  "本项目从 AI 产品化和产品管理视角整理具身智能学习路径，不替代机器人研发、安全工程或法规专业人员的判断。教学示例不代表真实客户项目。": "This product guide uses teaching scenarios. For engineering, regulatory or safety decisions, work with qualified professionals.",
  "AI酋长Andy": "Andy",
  "｜前腾讯、百度 AI 产品专家｜前大模型公司 VP｜AI 产品化与商业化实践者": " · Former AI product specialist and AI startup VP",
  "· 个人官网：": " · Personal site",
  "· 公司官网：": " · Company site",
  "· 微信：": " · WeChat",
  "开源资料可独立使用。需要结合个人经历做岗位定位、作品集或求职诊断，可通过微信联系；不承诺录用结果。": "Study independently or contact Andy for a portfolio or career review. No hiring guarantees.",
  "招聘 JD 样本": "Job samples",
  "技术与标准来源": "Technology and standards",
  "项目路线图": "Roadmap",
  "贡献指南": "Contributing",
  "具身智能产品经理保姆级攻略": "Robotics product management",
  "把机器人能力翻译成产品价值，把产品目标变成可验证的结果。": "Connect product goals to robot capabilities and measurable results.",
  "© 2026 AIPMAndy · 教学内容 CC BY 4.0 · 网站代码 MIT": "© 2026 AIPMAndy · Lessons CC BY 4.0 · Site MIT"
};
  const title = document.title;
  const fileLabels = {
  "Read PDF": "Chinese PDF",
  "Read PDF ↗": "Chinese PDF ↗",
  "Chinese source chapter": "Original text in Chinese"
};
  const texts = [], attrs = [];
  const walker = document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);
  while(walker.nextNode()){
    const node = walker.currentNode, el = node.parentElement, cn = node.data.trim();
    if(!cn || el.closest('script,style,[data-source-text]')) continue;
    const label = el.dataset.en || lexicon[cn];
    const value = Object.hasOwn(fileLabels,label) ? fileLabels[label] : label;
    if(value) texts.push([node,node.data,node.data.replace(cn,()=>value)]);
  }
  for(const el of all('[aria-label],[placeholder],[title]')){
    for(const name of ['aria-label','placeholder','title']){
      const cn = el.getAttribute(name);
      if(cn && lexicon[cn]) attrs.push([el,name,cn,lexicon[cn]]);
    }
  }
  function translate(){
    document.documentElement.lang = t('zh-CN','en');
    try { sessionStorage.setItem(key+':visit', t('zh','en')); } catch {}
    if($('.front')) document.title=t(title,'Robotics PM · Andy');
    for(const [node,zh,english] of texts) node.data=t(zh,english);
    for(const [el,name,zh,english] of attrs) el.setAttribute(name,t(zh,english));
    locale.textContent=t('EN','中文');
    locale.lang=t('en','zh-CN');
    locale.setAttribute('aria-label',t('EN · English','中文'));
    nav.setAttribute('aria-label',t('主导航','Navigation'));
    drawer.setAttribute('aria-label',nav.classList.contains('shown')?t('关闭菜单','Close menu'):t('菜单','Menu'));
    for(const el of all('.wechat[data-id]')) el.setAttribute('aria-label',t('微信 AIPMAndy，点击复制','WeChat AIPMAndy, copy ID'));
    document.dispatchEvent(new Event('guide-language'));
  }
  function toggle(open){
    nav.classList.toggle('shown',open);
    drawer.setAttribute('aria-expanded',String(open));
    drawer.setAttribute('aria-label',open?t('关闭菜单','Close menu'):t('菜单','Menu'));
    drawer.querySelector('path').setAttribute('d',open?'M3 3L17 17M17 3L3 17':'M1 6h18M1 14h18');
  }
  // Keep the drawer and its links adjacent in the keyboard order on small screens.
  const smallScreen=matchMedia('(max-width:1080px)');
  const controls=drawer.parentElement;
  function menuPosition(){
    const inMenu=nav.contains(document.activeElement);
    if(smallScreen.matches) controls.after(nav);
    else controls.before(nav);
    toggle(false);
    if(inMenu)(smallScreen.matches ? drawer : nav.querySelector('a')).focus();
  }
  smallScreen.addEventListener('change',menuPosition);
  menuPosition();
  drawer.addEventListener('click',()=>toggle(!nav.classList.contains('shown')));
  nav.addEventListener('click',()=>toggle(false));
  document.addEventListener('keydown',e=>{
    if(e.key==='Escape' && nav.classList.contains('shown')){toggle(false);drawer.focus();}
  });
  for(const evt of ['focusin','pointerdown']) document.addEventListener(evt,e=>{
    if(!bar.contains(e.target)) toggle(false);
  });
  locale.addEventListener('click',()=>{
    en=!en;
    try { localStorage.setItem(key,t('zh','en')); } catch {}
    if(params.has('lang')){
      const url=new URL(location.href);
      url.searchParams.delete('lang');
      try { history.replaceState(null,'',url); } catch {}
    }
    translate();
  });
  let timeout;
  async function copy(value,message){
    try {
      await navigator.clipboard.writeText(value);
      const line=$('#notice-line');
      line.textContent=message;
      clearTimeout(timeout);
      timeout=setTimeout(()=>{line.textContent='';},2700);
    } catch {
      const modal=$('#manual'), input=modal.querySelector('input');
      modal.querySelector('span').textContent=t('请长按或选中后手动复制','Select the text and copy it manually');
      input.value=value;
      modal.showModal(); input.focus(); input.select();
    }
  }
  for(const btn of all('[data-id]')) btn.addEventListener('click',()=>copy('AIPMAndy',t('已复制微信号 AIPMAndy','Copied WeChat ID AIPMAndy')));
  const shareState = {};
  for(const btn of all('[data-pass]')) btn.addEventListener('click',()=>{
    const url=new URL('embodied-ai-product-manager-guide/', 'https://aipmandy.github.io/');
    for(const [k,v] of Object.entries(shareState)) if(v) url.searchParams.set(k,v);
    url.searchParams.set('lang',t('zh','en'));
    url.searchParams.set('via','example');
    copy(url.href,t('已复制当前选择的链接','Link to this selection copied'));
  });
  translate();
    if(!$(".front")) return;
  const switches=all('[data-pick]');
  function switchTo(key){
    const active=switches.find(b=>b.dataset.pick===key)||switches[0];
    for(const b of switches) b.setAttribute('aria-pressed',String(b===active));
    for(const p of all('[data-panel]')) p.hidden=p.dataset.panel!==active.dataset.pick;
    shareState.part=active.dataset.pick;
    $('.front').dataset.current=active.dataset.pick;
  }
  for(const b of switches) b.addEventListener('click',()=>switchTo(b.dataset.pick));
  switchTo(params.get("part"));

  // The exercise uses only the built-in demo settings. Drafts stay in the dialog.
  if (!$('#rehearsal')) return;
  const [englishTitle, englishDesc, topic, siteName] = ["Robotics product review", "Follow a warehouse pick from sensing to execution. Choose acceptance evidence and save a product review. Full course notes are in Chinese.", ["把机器人验收案例讲给产品面试官", "Presenting a robotics acceptance case in a PM interview"], "embodied-ai-product-manager-guide"];
  const entry=$('#rehearsal');
  const choices=all('[data-answer]');
  const sheet=$('#coaching');
  const draft=$('#brief-question');
  const preview=$('#brief-preview');
  const goal=$('#brief-goal');
  const initialMeta=all('meta[name=description],meta[property="og:description"],meta[name="twitter:description"],meta[property="og:title"],meta[name="twitter:title"],meta[property="og:locale"]').map(el=>[el,el.content]);
  const channel=['exercise','example'].includes(params.get('via'))?'shared':params.has('utm_source')?'campaign':document.referrer?'referral':'direct';
  // Non-identifying, per-tab counts only. No network calls, raw query strings, answers or text.
  const brokenLink=channel==='shared' && Object.entries(shareState).some(([k,v])=>
    (params.get(k)||'')!==String(v??'') || params.getAll(k).length>1);
  const counted=new Set();
  function observe(kind,once=false){
    if(once && counted.has(kind))return;
    counted.add(kind);
    const detail={event:kind,site:siteName,source:channel,language:en?'en':'zh'};
    try {
      const key=siteName+':practice:'+channel+':'+kind;
      sessionStorage.setItem(key,String(1+Number(sessionStorage.getItem(key)||0)));
    }catch{}
    document.dispatchEvent(new CustomEvent('freekit:activity',{detail}));
  }
  const anchor=$('.practice-jump');
  const caseInput=$('#case-context');
  const cue=$('#case-cue');
  const promptZh='选一项查看理由，免费保存复盘。';
  let exercise, selected=-1;
  function getExercise(){
    
    const mode=shareState.part;
    if(mode==='plan')return [
      t('02 / 规划','02 / Planning'),t('清单里有个箱子不在货架上，演示还缺什么？','One box is missing from the shelf. What is missing from the demo?'),
      t('现场改用一份没有缺件的清单','Switch to a list with every box present'),t('展示缺件状态和任务如何交回人工','Show the missing item status and human handoff'),1,
      t('正常路线只能展示顺利完成的一次。缺件时，未完成的目标要能被操作员看见。','A successful run only shows the happy path. An operator needs to see what was left unfinished.'),
      t('画出待处理、缺件和人工确认三个状态。','Sketch pending, missing and manually confirmed states.')];
    if(mode==='act')return [
      t('03 / 执行','03 / Execution'),t('演示把箱子提了起来，算完成了吗？','The box was lifted. Is the order complete?'),
      t('还要核对物品、落点和完整性','Check item, destination and condition'),t('只要抬起就计为完成','Count every lift as success'),0,
      t('任务从拣选请求开始，到物品准确送达结束。中途抬起只是一项过程观察。','The task starts at the pick request and ends with delivery to the right location. A lift is an intermediate observation.'),
      t('用同一批次记录申请数、送达数和异常原因。','For one batch, log requests, completed deliveries and exception reasons.')];
    return [t('01 / 感知','01 / Sensing'),t('怎样确认识别结果经得住货架遮挡？','How would you evaluate recognition under occlusion?'),
      t('分别记录无遮挡和部分遮挡的识别结果','Compare clear and partly obscured items'),t('展示最清晰的一张成功照片','Show the clearest successful photo'),0,
      t('在相同条件下只改变遮挡程度，分别记录样本数与正确识别数。一次成功不能代表另一组。','Vary only the level of occlusion. Record sample counts and correct recognitions for both groups. One successful image cannot represent the other group.'),
      t('写一张两行验收表，列出条件、样本数、正确数和失败截图。','Draft a two-row test sheet with conditions, sample sizes, correct counts and failure images.')];

  }
  function meta(){
    for(const [el,original] of initialMeta){
      const name=el.name||el.getAttribute('property')||'';
      el.content=!en?original:name.includes('description')?englishDesc:name.includes('locale')?'en_US':englishTitle+' · Andy';
    }
    $('#case-received').hidden=channel!=='shared'||brokenLink;
    $('#case-invalid').hidden=!brokenLink;
  }
  function renderFeedback(){
    const right=selected===exercise[4];
    const good=exercise[2+exercise[4]];
    $('#case-mark').textContent=right?t('判断正确','Correct'):t('再看一眼依据','Check the evidence');
    $('#case-why').textContent=(right?'':good+'。 ').replace('。 ',en?'. ':'。 ')+exercise[5];
    $('#case-next').textContent=exercise[6];
    $('#case-outcome').hidden=false;
    $('#case-outcome').dataset.state=right?'pass':'revise';
    cue.hidden=true;
    choices.forEach((b,j)=>b.setAttribute('aria-pressed',String(selected===j)));
  }
  function renderTask(translateOnly=false){
    const next=getExercise();
    if(!translateOnly && exercise && JSON.stringify(next)===JSON.stringify(exercise))return;
    exercise=next;
    if(!translateOnly||!exercise)selected=-1;
    $('#case-outcome').hidden=true;
    $('#case-choices').hidden=!exercise;
    $('#case-status').textContent='';
    cue.hidden=false;
    cue.textContent=exercise?t(promptZh,'Pick an answer for an explanation and a free debrief.'):t('请先输入 0 至 999999 的金额，最多两位小数。','Enter a subtotal from 0 to 999999 with up to two decimals first.');
    caseInput.textContent=exercise?exercise[0]:t('金额待修正','Check the subtotal');
    $('#case-question').textContent=exercise?exercise[1]:t('输入有效金额后继续','Correct the amount to continue');
    if(!exercise)return;
    choices.forEach((b,j)=>{
      b.setAttribute('aria-pressed',String(selected===j));
      b.querySelector('span').textContent=exercise[2+j];
    });
    if(selected>=0)renderFeedback();
  }
  function actionURL(){
    // Never pass along an incoming query, employer name, answer or coaching note.
    if(location.protocol==='file:')return '';
    const url=new URL('./',location.href);
    for(const [key,val] of Object.entries(shareState))if(val)url.searchParams.set(key,val);
    url.searchParams.set('lang',en?'en':'zh');
    url.searchParams.set('via','exercise');
    url.hash='rehearsal';
    return url.href;
  }
  choices.forEach((button,j)=>button.addEventListener('click',()=>{
    if(!exercise)return;
    selected=j;
    renderFeedback();
    observe('exercise_completed',true);
    if(channel==='shared' && !brokenLink)observe('shared_activation',true);
    $('#review-detail').focus({preventScroll:true});
    if($('#review-detail').getBoundingClientRect().bottom>innerHeight-16)$('#review-detail').scrollIntoView({block:'center'});
  }));
  $('#save-review').addEventListener('click',()=>{
    if(!exercise||selected<0)return;
    const note=[
      t('求职练习复盘 · Andy','Career practice notes · Andy'),exercise[0],exercise[1],
      t('我的选择','My choice')+' — '+exercise[selected+2],
      t('参考判断','Suggested answer')+' — '+exercise[exercise[4]+2],
      exercise[5],t('下一步','Next step')+' — '+exercise[6],
      t('教学练习，请用自己的真实材料替换示例。','Practice example. Use your own evidence in applications.'),
      actionURL()
    ].join('\n\n');
    const blob=URL.createObjectURL(new Blob(['\ufeff',note],{type:'text/plain;charset=utf-8'}));
    const a=document.createElement('a');
    a.href=blob;a.download=siteName+'-practice.txt';
    entry.append(a);a.click();a.remove();
    setTimeout(()=>URL.revokeObjectURL(blob),3000);
    $('#case-status').textContent=t('已请求下载。请查看浏览器的下载记录。','Download requested. Check your browser’s downloads.');
    observe('notes_requested');
  });
  $('#send-review').addEventListener('click',async()=>{
    if(!exercise||selected<0)return;
    const url=actionURL();
    if(!url){
      $('#case-status').textContent=t('本地文件不能生成分享链接，请打开网站版练习。','Open the web version to share. Local files cannot be shared by link.');
      return;
    }
    try{
      await navigator.clipboard.writeText(url);
      $('#case-status').textContent=t('已复制练习链接，对方可独立作答。','Exercise link copied. Anyone with it can try independently.');
      observe('exercise_link_copied');
    }catch{
      const manual=$('#manual'),input=manual.querySelector('input');
      manual.querySelector('span').textContent=t('请选择下方链接并手动复制。','Select and copy this link manually.');
      input.value=url;manual.showModal();input.focus();input.select();
      observe('manual_share_shown');
    }
  });
  function invalidate(){
    preview.value='';
    $('#brief-output').hidden=true;
    $('#brief-error').textContent='';
    $('#brief-update').textContent='';
    draft.removeAttribute('aria-invalid');
  }
  $('#open-brief').addEventListener('click',()=>{
    if(!exercise||selected<0)return;
    sheet.showModal();goal.focus({preventScroll:true});observe('brief_opened');
  });
  $('#close-brief').addEventListener('click',()=>sheet.close());
  sheet.addEventListener('close',()=>{
    invalidate();
    $('#brief-form').reset();
    goal.selectedIndex=0;
    sheet.scrollTop=0;
  });
  window.addEventListener('pagehide',()=>{
    if(sheet.open)sheet.close();
    invalidate();
    $('#brief-form').reset();
  });
  draft.addEventListener('input',invalidate);
  goal.addEventListener('change',invalidate);
  $('#brief-form').addEventListener('submit',event=>{
    event.preventDefault();
    const question=draft.value.trim();
    if(!exercise||question.length<6||question.length>180){
      draft.setAttribute('aria-invalid','true');
      $('#brief-error').textContent=t('请用 6 至 180 个字符写下目标岗位和具体问题。','Enter a target role and one question in 6–180 characters.');
      draft.focus();return;
    }
    preview.value=[
      t('Andy 你好，我想了解求职陪跑。','Hi Andy, I would like to ask about career coaching.'),
      topic[en?1:0],t('练习背景','Practice context')+' — '+exercise[0],
      goal.selectedOptions[0].textContent.trim(),question
    ].join('\n');
    $('#brief-output').hidden=false;
    preview.focus();preview.scrollIntoView({block:'center'});
    observe('brief_prepared',true);
  });
  async function handoff(contact){
    const value=contact?'AIPMAndy':preview.value;
    if(!value)return;
    const status=$('#brief-update');
    try{
      await navigator.clipboard.writeText(value);
      status.textContent=contact?t('已复制微信号。','WeChat ID copied.'):t('提纲已复制，请自行发送。','Brief copied. Send it yourself when ready.');
      observe(contact?'coaching_contact_copied':'brief_copied');
    }catch{
      if(contact){
        const range=document.createRange();
        range.selectNodeContents($('#brief-contact b'));
        const selection=getSelection();selection.removeAllRanges();selection.addRange(range);
      }else{preview.focus();preview.select();}
      status.textContent=t('无法自动复制，请长按或手动复制选中内容。','Automatic copy is unavailable. Copy the selection manually.');
    }
    status.scrollIntoView({block:'nearest'});
  }
  $('#copy-brief').addEventListener('click',()=>handoff(false));
  $('#brief-contact').addEventListener('click',()=>handoff(true));
  $('.brief-reach a').addEventListener('click',()=>observe('coaching_info_requested'));
  for(const name of ['click','input','change']){
    $('.front').addEventListener(name,e=>{
      if(e.target.closest('[data-pick],[data-background],input,select,[data-amount],#reset-rate,#build-plan')){
        queueMicrotask(()=>renderTask());
      }
    });
  }
  document.addEventListener('guide-language',()=>{meta();queueMicrotask(()=>renderTask(true));});
  anchor.addEventListener('click',()=>observe('exercise_opened',true));
  if (channel==='shared' && location.hash==='#rehearsal'){
    if(document.activeElement===document.body){
      entry.focus({preventScroll:true});
      entry.scrollIntoView({block:'start'});
    }
  }
  meta();renderTask();observe('visit',true);
  if(brokenLink)observe('invalid_share',true);

})();

// Reading companion
(() => {
  const article = document.querySelector('article#reading');
  if (!article) return;
  const lessons = {
  "00-start-here": [
    "Start with a single task",
    "Pick one object, one location and one observable result. Describe how a person does the task today before defining what a robot should do.",
    "",
    ""
  ],
  "01-role-map": [
    "Choose a robotics product role",
    "Use the same task to compare responsibility for hardware, software, data, deployment and customer outcomes. Pick one decision you would own.",
    "",
    ""
  ],
  "02-robotics-101": [
    "Robotics fundamentals",
    "Sketch the inputs and outputs of a pick-and-place task. Include what the system observes, what it commands and how it knows the task ended.",
    "",
    ""
  ],
  "03-system-architecture": [
    "System architecture",
    "Trace a single object from sensor input through recognition and planning to the final check. Label where uncertainty enters the process.",
    "",
    ""
  ],
  "04-body-and-sensors": [
    "Body and sensors",
    "For the box in the diagram, list what a camera can observe and what it cannot. Compare clear and obstructed views. Define the evidence needed before a grasp is considered successful.",
    "05-robot-intelligence.html",
    "Trace the planning step"
  ],
  "05-robot-intelligence": [
    "Perception and planning",
    "Separate three questions. Where is the box? Which sequence of actions could move it? What feedback would confirm that it moved? Write down one assumption at each step and how you would check it.",
    "10-metrics-and-acceptance.html",
    "Define a successful run"
  ],
  "06-data-loop": [
    "The data feedback loop",
    "Choose one failed trial and record the scene, observed outcome and missing information. Keep a separate set of examples for evaluation.",
    "",
    ""
  ],
  "07-simulation-sim2real": [
    "Simulation and real conditions",
    "List what the simulation assumes about lighting, shape and friction. Compare observations across conditions before generalizing.",
    "",
    ""
  ],
  "08-product-method": [
    "Product requirements",
    "Write one testable requirement for a user task. Include its boundary conditions, owner and an example of an unacceptable result.",
    "../templates/robot-prd.html",
    "Use the product brief"
  ],
  "09-scenario-design": [
    "Scene design",
    "Describe who performs the task, which objects vary and what counts as completion. Record unusual cases separately.",
    "",
    ""
  ],
  "10-metrics-and-acceptance": [
    "Acceptance criteria",
    "Define success before counting attempts. Track completed tasks, total attempts, time and human intervention. Compare failure types separately so an average cannot hide a recurring problem.",
    "../templates/evaluation-plan.html",
    "Draft an evaluation plan"
  ],
  "11-safety-and-compliance": [
    "Risk and compliance",
    "Identify who should review the proposed use, what evidence is required and which questions must be resolved before any trial.",
    "",
    ""
  ],
  "12-commercialization": [
    "Pilot economics",
    "Compare the same volume and time window in each scenario. Include setup, ongoing support and human supervision before estimating a return.",
    "",
    ""
  ],
  "13-career-transition": [
    "Career transition",
    "Choose a role and connect one requirement to a task you have completed. Identify an artifact you can share and one gap to address.",
    "",
    ""
  ],
  "14-capstone": [
    "Capstone",
    "Combine a short scenario brief, a task diagram and an evaluation plan. Mark assumptions clearly and list the evidence still missing.",
    "",
    ""
  ],
  "15-interview-bank": [
    "Interview practice",
    "Explain a product decision in two minutes. Be ready to defend a trade-off and describe a failure that changed your thinking.",
    "",
    ""
  ],
  "16-glossary": [
    "Glossary",
    "Look up unfamiliar terms while reading the task and evaluation examples. Try rewriting a technical term as an observable behavior.",
    "",
    ""
  ],
  "data-spec": [
    "Data specification",
    "List the source, fields, permitted use, labeling criteria and quality checks for the examples in your study.",
    "../docs/10-metrics-and-acceptance.html",
    "Review acceptance criteria"
  ],
  "evaluation-plan": [
    "Evaluation plan",
    "Define the test population, number of attempts and denominator. Include a baseline, a failure category and a decision rule for inconclusive results.",
    "../docs/10-metrics-and-acceptance.html",
    "Review acceptance criteria"
  ],
  "failure-review": [
    "Failure review",
    "Describe what was expected, what happened and how often. Distinguish the evidence from competing explanations.",
    "../docs/10-metrics-and-acceptance.html",
    "Review acceptance criteria"
  ],
  "pilot-roi": [
    "Pilot economics",
    "Use the same workload for the baseline and pilot. Account for staff time, support and implementation costs. Mark all estimates.",
    "../docs/10-metrics-and-acceptance.html",
    "Review acceptance criteria"
  ],
  "robot-prd": [
    "Product requirements",
    "Document the user, environment, scope and acceptance criteria. Include one example the product will deliberately leave out.",
    "../docs/10-metrics-and-acceptance.html",
    "Review acceptance criteria"
  ],
  "scene-research": [
    "Scene research",
    "Record the current workflow, frequency and people involved. Separate observed behavior from requested features.",
    "../docs/10-metrics-and-acceptance.html",
    "Review acceptance criteria"
  ],
  "task-breakdown": [
    "Task breakdown",
    "Write a start condition, observable result and exception for every step. Link each exception to a review decision.",
    "../docs/10-metrics-and-acceptance.html",
    "Review acceptance criteria"
  ]
};
  const item = lessons[location.pathname.split('/').pop().replace(/\.html$/,'')];
  if (!item) return;
  const [heading,task,href,label]=item;
  const guide=document.createElement('div');
  guide.className='reading-task';
  guide.lang='en';
  const title=document.createElement('div');
  title.className='reading-title';
  title.textContent=heading;
  const text=document.createElement('p');
  text.textContent=task;
  guide.append(title,text);
  if(href){
    const next=document.createElement('a');
    next.className='reading-next';
    next.href=href;
    next.textContent=label+' →';
    guide.append(next);
  }
  article.before(guide);
  const show=()=>{guide.hidden=document.documentElement.lang!=='en';};
  show();
  document.addEventListener('guide-language',show);
})();
