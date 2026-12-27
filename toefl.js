// TOEFL iBT practice test 1 (2026 format, original content, shortened)
const TF={
R:{mins:20,parts:[
{title:'Complete the Words 1',kind:'cw',instr:'Fill in the missing letters to complete the text.',text:'Many people drink coffee every morning. It {{hel|ps}} them {{fe|el}} awake {{a|nd}} ready {{f|or}} the {{d|ay}}. Coffee {{w|as}} first {{us|ed}} in Ethiopia, and {{lat|er}} it {{spr|ead}} to the Middle East. Today, it is one of the most {{pop|ular}} drinks in the world.'},
{title:'Complete the Words 2',kind:'cw',instr:'Fill in the missing letters to complete the text.',text:'Bees play an important role in nature. They {{ca|rry}} pollen {{fr|om}} one {{flo|wer}} to another, which helps {{pla|nts}} produce {{fr|uit}} and seeds. Without bees, {{ma|ny}} of the {{fo|ods}} we {{e|at}} would {{bec|ome}} rare and {{expe|nsive}}.'},
{title:'Read in Daily Life',kind:'q',instr:'Read the texts and answer the questions.',texts:[
 {h:'Email · Subject: Water shut-off on Thursday',p:['Dear residents,','The water in Building B will be turned off on Thursday, March 12, from 9 a.m. to 1 p.m. so that workers can repair a pipe in the basement. Please store some water before then if you need it. The laundry room will also be closed during these hours. If the work finishes early, we will send you a text message.','Thank you for your patience.<br>Lisa Moreno, Building Manager']},
 {h:'Notice · Campus Bookstore holiday hours',p:['The bookstore will close at 3 p.m. on Friday, December 20, and reopen on Monday, January 6. Online orders placed during the break will be shipped when we reopen. Students who want to return textbooks for a refund must do so by December 20 and bring their receipt. Gift cards can still be used online.']}],
 qs:[
 {id:'d1',q:'Why will the water be turned off?',opts:['To repair a pipe','To clean the laundry room','To install new machines','To save water'],ans:'A'},
 {id:'d2',q:'What does the manager ask residents to do?',opts:['Keep some water ready before Thursday','Leave the building at 9 a.m.','Call her if there is a problem','Use the laundry room early'],ans:'A'},
 {id:'d3',q:'How will residents know if the work finishes early?',opts:['They will get a text message.','The manager will knock on their door.','A notice will be posted in the lobby.','The laundry room will reopen.'],ans:'A'},
 {id:'d4',q:'When will the bookstore open again?',opts:['January 6','December 20','January 1','December 23'],ans:'A'},
 {id:'d5',q:'What do students need to get a refund?',opts:['Their receipt, before December 20','A gift card','An online order number','Permission from a professor'],ans:'A'},
 {id:'d6',q:'What can be inferred about online orders placed during the break?',opts:['They will not be sent until January.','They will be cancelled.','They are cheaper than in-store purchases.','They must be collected in person.'],ans:'A'}]},
{title:'Academic Passage',kind:'q',instr:'Read the passage and answer the questions.',texts:[
 {h:'How desert plants survive',p:['Plants that live in deserts face a serious problem: water is scarce, and the heat makes water evaporate quickly. Over time, desert plants have developed several strategies to survive. Some, like cacti, store water in thick stems. Their leaves have become sharp spines, which lose very little water and also protect the plant from animals.','Other plants have extremely long roots that reach water deep underground; the roots of the mesquite tree can grow more than 50 meters down. A third group avoids the dry season completely. These plants, known as ephemerals, remain as seeds in the soil for months or even years. When rain finally falls, they grow, flower, and produce new seeds within a few weeks.','Many desert plants also open their pores only at night, when the air is cooler, so that less water escapes while they take in carbon dioxide. Together, these adaptations show how living things can succeed in environments that seem impossible at first.']}],
 qs:[
 {id:'a1',q:'What is the passage mainly about?',opts:['How desert plants survive with little water','Why deserts are getting hotter','How cacti are grown on farms','Animals that eat desert plants'],ans:'A'},
 {id:'a2',q:'The word "scarce" in the passage is closest in meaning to',opts:['limited','dirty','cold','expensive'],ans:'A'},
 {id:'a3',q:'According to the passage, what are two benefits of spines?',opts:['They lose little water and protect the plant.','They store water and attract insects.','They help roots grow and make seeds.','They take in carbon dioxide and light.'],ans:'A'},
 {id:'a4',q:'What is true about ephemerals?',opts:['They survive the dry season as seeds.','They have the longest roots.','They store water in their stems.','They flower only once every ten years.'],ans:'A'},
 {id:'a5',q:'Why do many desert plants open their pores at night?',opts:['To lose less water','To avoid animals','To grow faster in the dark','To catch rainwater'],ans:'A'}]}]},
L:{mins:14,parts:[
{title:'Choose a Response',kind:'resp',instr:'You will hear a person speak. Choose the best response. Each recording plays once.',qs:[
 {id:'r1',audio:'tf-r1',say:'Do you know where the library is?',opts:['Yes, it\'s next to the science building.','I read it last week.','No, I don\'t like books.','It opened yesterday.'],ans:'A'},
 {id:'r2',audio:'tf-r2',say:'I\'m thinking of dropping my chemistry class.',opts:['Really? Is it too difficult?','Chemistry is a science.','I dropped my phone too.','At three o\'clock.'],ans:'A'},
 {id:'r3',audio:'tf-r3',say:'Would you mind closing the window?',opts:['Not at all.','Yes, I closed.','It\'s a nice window.','I mind the weather.'],ans:'A'},
 {id:'r4',audio:'tf-r4',say:'The professor moved the exam to Friday.',opts:['Good, that gives us more time to study.','She moved to a new house.','I take the bus on Fridays.','The exam was easy yesterday.'],ans:'A'},
 {id:'r5',audio:'tf-r5',say:'How was your weekend?',opts:['Pretty relaxing, thanks.','It\'s on the weekend.','Two days.','I\'m going next weekend.'],ans:'A'},
 {id:'r6',audio:'tf-r6',say:'Can I borrow your notes from Monday\'s lecture?',opts:['Sure, I\'ll send you a copy tonight.','The lecture was on Monday.','I don\'t have a pen.','Notes are important.'],ans:'A'},
 {id:'r7',audio:'tf-r7',say:'I can\'t believe how long this line is.',opts:['I know. We might be here for a while.','Lines are usually straight.','It\'s thirty centimeters.','I believe you.'],ans:'A'},
 {id:'r8',audio:'tf-r8',say:'Have you registered for next semester yet?',opts:['Not yet. I\'m still choosing my courses.','Last semester was fine.','Yes, I will.','Registration is a building.'],ans:'A'}]},
{title:'Conversation',kind:'set',audio:'tf-c',instr:'Listen to a conversation between a student and an academic advisor. Then answer the questions.',
 script:[['S','Hi, Ms. Grant. Do you have a few minutes? I want to talk about changing my major.'],['A','Of course. What are you studying now?'],['S','Business. But I\'ve realized I\'m much more interested in environmental science.'],['A','That\'s not unusual in the first year. The good news is that most of your credits will transfer, because many of your general courses count for both majors.'],['S','Oh, that\'s a relief. Is there anything I\'d have to take?'],['A','You would need to take Introduction to Biology next semester. It\'s required for every environmental science student.'],['S','OK. Should I talk to someone in the department?'],['A','Yes. I\'d suggest meeting Professor Kim. She advises new environmental science students, and she has office hours on Wednesday afternoons.'],['S','Great, I\'ll go and see her this Wednesday then.']],
 qs:[
 {id:'c1',q:'Why does the student go to see the advisor?',opts:['To ask about changing his major','To complain about a business course','To ask for a job','To register for a biology exam'],ans:'A'},
 {id:'c2',q:'What does the advisor say about the student\'s credits?',opts:['Most of them will transfer.','He will lose all of them.','He must pay for them again.','Only business credits count.'],ans:'A'},
 {id:'c3',q:'What will the student probably do next?',opts:['Visit Professor Kim on Wednesday','Drop out of the university','Take a business course','Email Ms. Grant again']}].map(q=>(q.ans=q.ans||'A',q))},
{title:'Announcement',kind:'set',audio:'tf-a',instr:'Listen to an announcement on campus. Then answer the questions.',
 script:[['N','Attention, students. The main campus gym will be closed for renovation from Monday, February third, for about six weeks. During this time, you can use the recreation center on North Campus. A free shuttle bus will run between the library and the recreation center every twenty minutes, from seven a.m. to ten p.m. We know this is inconvenient, so all group fitness classes will be free while the gym is closed. When it reopens, the gym will have a new climbing wall and twice as many exercise machines. Thank you for your patience.']],
 qs:[
 {id:'n1',q:'What is the main purpose of the announcement?',opts:['To explain a temporary gym closure','To advertise a new climbing club','To change the library hours','To introduce a new bus company'],ans:'A'},
 {id:'n2',q:'How can students get to the recreation center?',opts:['By a free shuttle from the library','By a paid taxi service','On foot only','By a train every hour'],ans:'A'},
 {id:'n3',q:'Why will fitness classes be free?',opts:['To make up for the inconvenience','Because the teachers are students','Because the gym is new','Because there are fewer students'],ans:'A'}]},
{title:'Academic Talk',kind:'set',audio:'tf-t',instr:'Listen to part of a talk in a psychology class. Then answer the questions.',
 script:[['P','Today let\'s look at something everybody does but nobody fully understands: yawning. For a long time, people believed we yawn because our bodies need more oxygen. But when researchers gave people extra oxygen to breathe, they yawned just as much. So that explanation doesn\'t really work.'],['P','A more recent idea is the brain cooling hypothesis. The idea is that a big yawn brings cool air into the body and increases blood flow, which helps cool the brain down. Supporting this, studies found that people yawn more often when the air is cooler than their body, and less on very hot days.'],['P','And then there\'s contagious yawning. In one study, volunteers watched videos of other people yawning, and about half of them started yawning too. Interestingly, people are more likely to catch a yawn from friends and family than from strangers. So some researchers think contagious yawning may be connected to empathy. Personally, I find that idea fascinating, though we still need more evidence.']],
 qs:[
 {id:'t1',q:'What is the talk mainly about?',opts:['Possible explanations for yawning','How oxygen affects sleep','Why people feel tired in class','The history of psychology'],ans:'A'},
 {id:'t2',q:'Why does the professor mention the oxygen experiment?',opts:['To show that an old explanation is probably wrong','To prove that oxygen causes yawning','To describe a dangerous study','To explain how lungs work'],ans:'A'},
 {id:'t3',q:'According to the brain cooling hypothesis, when do people yawn less?',opts:['On very hot days','When they are with friends','In the morning','After exercise'],ans:'A'},
 {id:'t4',q:'What is the professor\'s attitude toward the empathy idea?',opts:['Interested, but wants more evidence','Completely convinced','Strongly against it','Bored by it'],ans:'A'}]}]},
W:{mins:23,parts:[
{title:'Build a Sentence',kind:'build',instr:'Put the words in the correct order to make a good response. (About 7 minutes)',qs:[
 {id:'b1',a:'I finally finished the report.',ans:'When did you send it to the manager?',ch:['when','did you','send it','to the manager']},
 {id:'b2',a:'The meeting was moved to Thursday.',ans:'Do you know why they changed the date?',ch:['do you','know','why','they changed','the date']},
 {id:'b3',a:'I\'m looking for a new apartment.',ans:'Have you tried looking online?',ch:['have','you','tried','looking','online']},
 {id:'b4',a:'The new café opened yesterday.',ans:'Could you tell me where it is?',ch:['could you','tell me','where','it','is']},
 {id:'b5',a:'I missed the bus this morning.',ans:'What time did you get to work?',ch:['what time','did','you','get','to work']},
 {id:'b6',a:'My sister is visiting next week.',ans:'How long is she going to stay?',ch:['how long','is','she','going to','stay']},
 {id:'b7',a:'I can\'t find my keys anywhere.',ans:'Did you check the pocket of your jacket?',ch:['did you','check','the pocket','of','your jacket']},
 {id:'b8',a:'The professor gave us a lot of homework.',ans:'I wonder when it is due.',ch:['I wonder','when','it','is','due']},
 {id:'b9',a:'I\'m thinking about learning Spanish.',ans:'What made you decide to learn it?',ch:['what','made','you','decide','to learn it']},
 {id:'b10',a:'The printer isn\'t working again.',ans:'Has anyone called the IT department?',ch:['has','anyone','called','the IT department']}]},
{title:'Write an Email',kind:'essay',mins:7,min:100,task:'You recently joined a weekend photography course at a community center. Last Saturday the class was cancelled, but nobody told you until you arrived. You had traveled 40 minutes to get there.<br><br>Write an email to the course organizer, Mr. Patel. In your email, do the following:<ul><li>Explain what happened last Saturday.</li><li>Describe how it affected you.</li><li>Ask for something to be done so it does not happen again.</li></ul>Write as much as you can in complete sentences (about 100–120 words).',plain:'Email to Mr. Patel, organizer of a weekend photography course: the class last Saturday was cancelled without notice after you travelled 40 minutes. Explain what happened, describe how it affected you, ask for something to be done so it does not happen again. About 100-120 words, 7 minutes.'},
{title:'Academic Discussion',kind:'essay',mins:10,min:100,task:'Your professor is teaching a class on business. Write a post responding to the professor\'s question. In your response, express and support your opinion and make a contribution to the discussion in your own words. An effective response will contain at least 100 words.<br><br><b>Dr. Rivera:</b> This week we are looking at technology in the workplace. Many companies now let employees work from home full time. Is working from home better for employees than working in an office? Why or why not?<br><br><b>Kelly:</b> I think working from home is better. Employees save time because they don\'t have to commute, and they can spend more time with their families. I also think many people are more productive when it\'s quiet.<br><br><b>Andrew:</b> I disagree. In an office, it\'s much easier to work as a team and learn from experienced colleagues. People who work from home all the time can feel isolated.',plain:'Academic discussion (business class). Professor: Is working from home full time better for employees than working in an office? Kelly: yes, no commute, more family time, more productive. Andrew: no, office is better for teamwork and learning from colleagues; home workers feel isolated. Write at least 100 words giving and supporting your own opinion. 10 minutes.'}]},
S:{parts:[
{title:'Listen and Repeat',kind:'repeat',instr:'You are a new student. Your guide at the welcome center tells you about the campus. Listen and repeat exactly what you hear. Each sentence plays once.',qs:[
 {id:'p1',audio:'tf-p1',say:'Welcome to the student center.',sec:8},
 {id:'p2',audio:'tf-p2',say:'The library is on your left.',sec:8},
 {id:'p3',audio:'tf-p3',say:'Please show your ID card at the front desk.',sec:9},
 {id:'p4',audio:'tf-p4',say:'The cafeteria is open from seven until nine.',sec:10},
 {id:'p5',audio:'tf-p5',say:'You can borrow up to ten books at one time.',sec:10},
 {id:'p6',audio:'tf-p6',say:'If you need help, ask anyone wearing a blue shirt.',sec:11},
 {id:'p7',audio:'tf-p7',say:'Remember to register for your classes before the end of the week.',sec:12}]},
{title:'Take an Interview',kind:'interview',instr:'A researcher is asking people about how they learn new skills. Answer each question. You have 45 seconds for each answer and no time to prepare.',qs:[
 {id:'i1',audio:'tf-i1',say:'What is a skill you have learned recently, and how did you learn it?'},
 {id:'i2',audio:'tf-i2',say:'Do you prefer learning on your own or in a group? Why?'},
 {id:'i3',audio:'tf-i3',say:'Some people say online courses are as good as classes in person. What do you think?'},
 {id:'i4',audio:'tf-i4',say:'If you could master any skill instantly, what would it be, and why?'}]}]}
};
/* TOEFL iBT practice (2026 format): separate from the daily test. Uses .ie-* styles from ielts.js. */
(function(){
const KEY=(window.PKEY||'dailyEnglish')+'.toefl';
let st;try{st=JSON.parse(localStorage.getItem(KEY))||{}}catch(e){st={}}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(st))}catch(e){}};
const E=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const $=id=>document.getElementById(id);
const SEC=[['R','Reading','القراءة','Complete the Words, daily-life texts, academic passage · 20 min'],['L','Listening','الاستماع','Responses, conversation, announcement, academic talk · 14 min'],['W','Writing','الكتابة','Build a Sentence, email, academic discussion · 23 min'],['S','Speaking','المحادثة','Listen and Repeat, interview · about 8 min']];
const CEFR=b=>b>=6?'C2':b>=5?'C1':b>=4?'B2':b>=3?'B1':b>=2?'A2':'A1';
const pctBand=p=>p>=.95?6:p>=.88?5.5:p>=.8?5:p>=.7?4.5:p>=.6?4:p>=.5?3.5:p>=.4?3:p>=.3?2.5:p>=.2?2:p>=.1?1.5:1;
let CTX={};const SMP=()=>{try{return CTX.sample&&CTX.sample()||null}catch(e){return null}};
let I={on:false,sec:null,part:0,tick:null,t2:null,au:null,sure:false};
function stop(){clearInterval(I.tick);clearInterval(I.t2);I.tick=I.t2=null;if(I.au){try{I.au.pause()}catch(e){}I.au=null}}
const sv=k=>st[k]||(st[k]={ans:{}});
const hash=s=>{let h=2166136261;for(const c of s){h^=c.charCodeAt(0);h=Math.imul(h,16777619)}return h>>>0};
const order=(id,n)=>{let s=hash(id)%2147483646+1;const a=[...Array(n).keys()];for(let i=n-1;i>0;i--){s=s*16807%2147483647;const j=s%(i+1);[a[i],a[j]]=[a[j],a[i]]}return a};
const nrm=s=>String(s||'').toLowerCase().replace(/[’`]/g,"'").replace(/[.,!?;:"]/g,'').replace(/\s+/g,' ').trim();
const mmss=t=>Math.floor(t/60)+':'+String(Math.max(0,t)%60).padStart(2,'0');
const wc=t=>(String(t||'').trim().match(/\S+/g)||[]).length;
function blanks(p,pi){const out=[];let i=0;p.text.replace(/\{\{([^|]+)\|([^}]+)\}\}/g,(m,a,b)=>{out.push({id:'cw'+pi+'_'+(i++),pre:a,miss:b})});return out}
function items(k){const o=[];TF[k].parts.forEach((p,pi)=>{if(p.kind==='cw')blanks(p,pi).forEach(b=>o.push({id:b.id,kind:'cw',ok:v=>nrm(v)===nrm(b.miss)}));else if(p.qs&&['q','resp','set'].includes(p.kind))p.qs.forEach(q=>o.push({id:q.id,kind:'mc',ok:v=>v===0}));else if(p.kind==='build')p.qs.forEach(q=>o.push({id:q.id,kind:'build',ok:v=>Array.isArray(v)&&nrm(v.map(i=>q.ch[i]).join(' '))===nrm(q.ans)}))});return o}
function score(k){const s=sv(k),it=items(k);return [it.filter(x=>x.ok(s.ans[x.id])).length,it.length]}
function remain(k){const s=sv(k),m=TF[k].mins;if(!m)return null;if(!s.start)return m*60;return Math.max(0,Math.round(m*60-(Date.now()-s.start)/1000))}
function overall(){const b=['R','L','W','S'].map(k=>st[k]&&st[k].band);if(b.some(x=>x==null))return null;return Math.round(b.reduce((x,y)=>x+y,0)/4*2)/2}
function banner(){const bar=$('daybar');if(bar)bar.innerHTML='<div class="fb info" style="margin:0 0 14px;display:flex;flex-wrap:wrap;gap:10px;align-items:center;justify-content:space-between"><span><strong style="display:inline">TOEFL practice</strong> · TOEFL iBT, 2026 format · not counted in your daily test or progress<span class="ar" lang="ar" style="display:block">تدريب توفل، ما بينحسب من الامتحان اليومي ولا التقدّم.</span></span><button class="btn ghost" id="tf-back">Back to today</button></div>';const b=$('tf-back');if(b)b.onclick=()=>{stop();I.on=false;if(CTX.back)CTX.back();else location.reload();window.scrollTo(0,0)}}
function askClaude(msg,out){let pr=null;try{pr=navigator.clipboard&&navigator.clipboard.writeText(msg)}catch(_){}try{window.open('https://claude.ai/new?q='+encodeURIComponent(msg),'_blank')}catch(_){}
  const done=ok=>{out.innerHTML='<div class="fb info"><strong>'+(ok?'Copied ✓':'Copy this text into Claude')+'</strong><p class="small" style="margin:6px 0">'+(ok?'Claude is opening. If the box is empty, tap it, choose Paste, then send.':'Select the text below, copy it, then paste it into Claude.')+'</p>'+(ok?'':'<textarea readonly style="width:100%;height:140px">'+E(msg)+'</textarea>')+'</div>'};if(pr)pr.then(()=>done(1),()=>done(0));else done(0)}
function play(file,btn,once,flag,onEnd){if(I.au){try{I.au.pause()}catch(e){}}const a=new Audio('audio/'+file+'.mp3');I.au=a;btn.disabled=true;const old=btn.textContent;btn.textContent='Playing…';
  if(once){flag();save()}
  a.onended=()=>{btn.textContent=once?'Played':old;if(!once)btn.disabled=false;onEnd&&onEnd()};
  a.play().catch(()=>{btn.disabled=false;btn.textContent='Tap to play'})}

function home(){
  const c=$('card'),ov=overall();
  c.innerHTML='<span class="tag">TOEFL practice · TOEFL iBT (2026 format) · Test 1</span><h2 style="margin:10px 0 4px">Mock TOEFL test</h2><p class="small" style="margin:0">The same four sections and task types as the new TOEFL iBT (from January 2026). Scores use the new 1–6 scale. Do the sections in any order.</p>'+
  '<div class="ie-sec">'+SEC.map(([k,en,ar,info])=>{const s=st[k]||{},b=s.band;const started=s.start||Object.keys(s.ans||{}).length;
    return '<div class="ie-card"><div><strong style="font:700 17px Lexend,sans-serif">'+en+'</strong> <span class="ar" lang="ar" style="display:inline">'+ar+'</span><div class="small">'+info+'</div></div><div style="display:flex;gap:10px;align-items:center">'+(s.done?'<span class="ie-band">'+(b!=null?b:'–')+'</span>':'<span class="small">'+(started?'In progress':'Not started')+'</span>')+'<button class="btn'+(s.done?' ghost':'')+'" data-k="'+k+'">'+(s.done?'Review':started?'Continue':'Start')+'</button></div></div>'}).join('')+'</div>'+
  (ov!=null?'<div class="fb ok"><strong>Estimated overall score: '+ov+' / 6 (about '+CEFR(ov)+')</strong>The average of your four section scores, rounded to the nearest half.</div>':'<p class="small">Reading and Listening are marked automatically. Writing and Speaking get a score estimate from Claude.</p>')+
  '<p class="small">Note: this practice test is shorter than the real one (the real Reading has about 50 items and Listening about 47), and it is not adaptive. Scores are rough estimates, not official ETS scores.</p>'+
  '<div class="row"><button class="btn ghost" id="tf-reset">'+(I.sure?'Tap again to clear all TOEFL answers':'Start the test again')+'</button></div>';
  c.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>{I.sec=b.dataset.k;I.part=0;I.sure=false;render();window.scrollTo(0,0)});
  $('tf-reset').onclick=()=>{if(!I.sure){I.sure=true;home();return}st={};save();I.sure=false;home()};
}
function top(k){const s=sv(k),t=remain(k);return '<div class="ie-top"><button class="btn ghost" id="tf-home" style="padding:8px 12px">‹ TOEFL</button><div class="ie-parts">'+TF[k].parts.map((p,i)=>'<button class="'+(i===I.part?'on':'')+'" data-p="'+i+'">'+E(p.title)+'</button>').join('')+'</div>'+(t!=null&&!s.done?'<span class="ie-time" id="tf-time">'+mmss(t)+'</span>':'')+'</div>'}
function wireTop(k){$('tf-home').onclick=()=>{stop();I.sec=null;render();window.scrollTo(0,0)};
  document.querySelectorAll('.ie-parts [data-p]').forEach(b=>b.onclick=()=>{I.part=+b.dataset.p;I.sure=false;render();window.scrollTo(0,0)});
  const s=sv(k);if(TF[k].mins&&!s.done){if(!s.start){s.start=Date.now();save()}clearInterval(I.tick);I.tick=setInterval(()=>{const t=remain(k),el=$('tf-time');if(el){el.textContent=mmss(t);el.classList.toggle('low',t<180)}if(t<=0){clearInterval(I.tick);submit(k,true)}},1000)}}
function mcHTML(q,s,done,showQ){const ord=order(q.id,q.opts.length),v=s.ans[q.id];
  return '<div class="ie-q">'+(showQ?'<p style="margin:0 0 6px;font-weight:600">'+E(q.q)+'</p>':'')+'<div class="ie-ch">'+ord.map((oi,j)=>'<button class="ie-mc'+(v===oi?' sel':'')+'" data-id="'+q.id+'" data-v="'+oi+'"'+(done?' disabled':'')+'><b>'+'ABCD'[j]+'</b>  '+E(q.opts[oi])+'</button>').join('')+'</div>'+
  (done?'<div class="ie-res '+(v===0?'ok':'bad')+'">'+(v===0?'✓ Correct':'✗ Correct answer: '+E(q.opts[0]))+'</div>':'')+'</div>'}
function wireMC(k){const s=sv(k);document.querySelectorAll('.ie-ch button[data-id]').forEach(b=>b.onclick=()=>{s.ans[b.dataset.id]=+b.dataset.v;save();b.parentNode.querySelectorAll('button').forEach(x=>x.classList.toggle('sel',x===b))})}
function submit(k,auto){const s=sv(k);stop();s.done=1;
  if(k==='R'||k==='L'){const[a,n]=score(k);s.raw=a;s.n=n;s.band=pctBand(a/n)}
  if(k==='W'){const[a,n]=score('W');s.raw=a;s.n=n}
  if(k==='S'){s.rep=repeatAcc()}
  save();I.part=k==='W'?2:k==='S'?1:0;render();window.scrollTo(0,0);
  if(auto)$('card').insertAdjacentHTML('afterbegin','<div class="fb info">Time is up. Your answers were submitted.</div>')}
function resHead(k){const s=sv(k);if(!s.done)return '';
  if(k==='R'||k==='L')return '<div class="fb ok"><strong>'+s.raw+' / '+s.n+' correct · Score '+s.band+' / 6 (about '+CEFR(s.band)+')</strong>Rough estimate on the 1–6 scale. Review your answers below.<div class="ar" lang="ar">راجع إجاباتك: الأخضر صح والأحمر غلط مع الجواب الصح.</div></div>';
  if(k==='W')return '<div class="fb info"><strong>Build a Sentence: '+s.raw+' / '+s.n+' correct</strong>'+(s.band!=null?'Writing score: '+s.band+' / 6':'Get feedback on your email and discussion post to see your writing score.')+'</div>';
  return '<div class="fb info"><strong>Listen and Repeat accuracy: '+Math.round((s.rep||0)*100)+'%</strong>'+(s.band!=null?'Speaking score: '+s.band+' / 6':'Get feedback on your interview answers to see your speaking score.')+'</div>'}
function nav(k){const s=sv(k),last=I.part===TF[k].parts.length-1;
  return '<div class="row" style="margin-top:16px">'+(!last?'<button class="btn" id="tf-next">Next: '+E(TF[k].parts[I.part+1].title)+'</button>':'')+(s.done?'<button class="btn ghost" id="tf-redo">Try this section again</button>':'<button class="btn'+(!last?' ghost':'')+'" id="tf-sub">'+(I.sure?'Tap again to submit':'Submit section')+'</button>')+'</div>'}
function wireNav(k){const nx=$('tf-next');if(nx)nx.onclick=()=>{I.part++;I.sure=false;render();window.scrollTo(0,0)};
  const sb=$('tf-sub');if(sb)sb.onclick=()=>{if(!I.sure){I.sure=true;sb.textContent='Tap again to submit';return}I.sure=false;submit(k)};
  const rd=$('tf-redo');if(rd)rd.onclick=()=>{st[k]={ans:{}};if(st.fb)Object.keys(st.fb).filter(x=>x[0]===k).forEach(x=>delete st.fb[x]);save();I.part=0;render()}}

function reading(){const k='R',s=sv(k),p=TF.R.parts[I.part],c=$('card');
  let body='';
  if(p.kind==='cw'){let i=0;const html=E(p.text).replace(/\{\{([^|]+)\|([^}]+)\}\}/g,(m,a,b)=>{const id='cw'+I.part+'_'+(i++),v=s.ans[id]||'',ok=nrm(v)===nrm(b);
      return '<span style="white-space:nowrap">'+a+'<input class="ie-in tf-cw" data-id="'+id+'" value="'+E(v)+'" maxlength="'+(b.length+2)+'" style="width:'+(b.length*0.75+1.6)+'em;padding:2px 4px'+(s.done?';border-color:'+(ok?'var(--ok)':'var(--no)'):'')+'"'+(s.done?' disabled':'')+' autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false">'+(s.done&&!ok?'<span class="ie-res bad" style="display:inline"> '+E(a+b)+'</span>':'')+'</span>'});
    body='<div class="ie-text" style="line-height:2.2">'+html+'</div>'}
  else body=p.texts.map(t=>'<div class="ie-text"><h4>'+E(t.h)+'</h4>'+t.p.map(x=>'<p>'+x+'</p>').join('')+'</div>').join('')+p.qs.map(q=>mcHTML(q,s,s.done,1)).join('');
  c.innerHTML=top(k)+resHead(k)+'<span class="tag">Reading · '+E(p.title)+'</span><p class="small" style="margin:8px 0">'+E(p.instr)+'</p>'+body+nav(k);
  wireTop(k);wireMC(k);wireNav(k);
  document.querySelectorAll('.tf-cw').forEach(i=>i.oninput=()=>{s.ans[i.dataset.id]=i.value;save()});
}
function listening(){const k='L',s=sv(k),p=TF.L.parts[I.part],c=$('card');s.played=s.played||{};let body='';
  if(p.kind==='resp')body=p.qs.map((q,i)=>'<div class="ie-q"><div class="row tight" style="margin:0"><span class="ie-n">'+(i+1)+'</span><button class="btn play" data-a="'+q.id+'"'+(!s.done&&s.played[q.id]?' disabled':'')+'>'+(s.done?'Play again':s.played[q.id]?'Played':'Play')+'</button></div>'+(s.done?'<p class="small" style="margin:6px 0">You heard: "'+E(q.say)+'"</p>':'')+mcHTML(q,s,s.done,0)+'</div>').join('');
  else body='<div class="row tight"><button class="btn play" id="tf-play"'+(!s.done&&s.played[p.audio]?' disabled':'')+'>'+(s.done?'Play again':s.played[p.audio]?'Recording played':'Play (plays once)')+'</button>'+(s.done?'<button class="btn ghost" id="tf-tx">Show transcript</button>':'')+'</div><div id="tf-script"></div>'+p.qs.map(q=>mcHTML(q,s,s.done,1)).join('');
  c.innerHTML=top(k)+resHead(k)+'<span class="tag">Listening · '+E(p.title)+'</span><p class="small" style="margin:8px 0">'+E(p.instr)+'</p>'+body+nav(k);
  wireTop(k);wireMC(k);wireNav(k);
  document.querySelectorAll('[data-a]').forEach(b=>b.onclick=()=>{const q=p.qs.find(x=>x.id===b.dataset.a);play(q.audio,b,!s.done,()=>{s.played[q.id]=1})});
  const pl=$('tf-play');if(pl)pl.onclick=()=>play(p.audio,pl,!s.done,()=>{s.played[p.audio]=1});
  const tx=$('tf-tx');if(tx)tx.onclick=()=>{const nm={S:'Student',A:'Advisor',N:'Announcer',P:'Professor'};$('tf-script').innerHTML='<div class="ie-text">'+p.script.map(([w,t])=>'<p><b>'+nm[w]+':</b> '+E(t)+'</p>').join('')+'</div>'};
}
function fbBlock(id,scope){const f=(st.fb||{})[id];
  return '<div id="tf-fb">'+(f?fbHTML(f):'')+'</div><div class="row" style="margin-top:12px">'+(SMP()?'<button class="btn" id="tf-get">'+(f?'Check again':'Get my score estimate')+'</button>':'')+'<button class="btn" id="tf-ask" style="background:#d97757;border-color:#d97757">Ask Claude</button></div><p class="small" style="margin-top:10px">Used Ask Claude? Enter the '+scope+' score Claude gave you (1–6): <select id="tf-mb"><option value="">–</option>'+[1,1.5,2,2.5,3,3.5,4,4.5,5,5.5,6].map(b=>'<option'+(st[id[0]]&&st[id[0]].band===b?' selected':'')+'>'+b+'</option>').join('')+'</select></p><div id="tf-out"></div>'}
function fbHTML(f){return '<div class="fb info"><strong>Estimated score: '+E(f.band)+' / 6</strong>'+(f.parts?'<p class="small" style="margin:6px 0">'+f.parts.map(x=>E(x.name)+': '+E(x.score)).join(' · ')+'</p>':'')+(f.mistakes&&f.mistakes.length?'<ul class="mist">'+f.mistakes.map(m=>'<li>✗ '+E(m.wrong)+' → ✓ '+E(m.right)+(m.why?'<div class="ar small" lang="ar">'+E(m.why)+'</div>':'')+'</li>').join('')+'</ul>':'')+(f.better?'<p style="margin:8px 0 4px;font-weight:600">A better version:</p><p style="margin:0">'+E(f.better)+'</p>':'')+(f.tip?'<p class="ar small" lang="ar" style="margin-top:8px">'+E(f.tip)+'</p>':'')+'</div>'}
function wireFb(id,mk){const k=id[0];
  const mb=$('tf-mb');if(mb)mb.onchange=()=>{sv(k).band=mb.value?+mb.value:undefined;sv(k).done=1;save()};
  const ask=$('tf-ask');if(ask)ask.onclick=()=>{const p=mk();askClaude('I am preparing for the new TOEFL iBT (2026 format, scores 1-6). My level is about B1 and my first language is Arabic. Please score my '+p.kind+' like an ETS rater.\n\n'+p.text+'\n\nPlease give:\n1. An estimated '+p.kind+' score on the 1-6 scale (and a 0-5 score for each task).\n2. My grammar and vocabulary mistakes: wrong → correct, with a short reason.\n3. An improved version of my answers.\n4. Three tips to get a higher score.\nExplain in Arabic (Jordanian), but keep the English examples in English.',$('tf-out'))};
  const get=$('tf-get');if(get)get.onclick=async()=>{const p=mk();get.disabled=true;$('tf-out').innerHTML='<div class="fb info">Scoring like a TOEFL rater…</div>';
    try{const r=await SMP()('You are an experienced ETS TOEFL iBT rater (2026 format, section scores 1-6 in half points). Score this '+p.kind+' from a B1-level Arabic-speaking test taker. '+p.text+' Reply with JSON only: {"band": number 1-6 (halves allowed), "parts": [{"name": string, "score": string like "3/5"}], "mistakes": [{"wrong": string, "right": string, "why": short reason in Arabic}] (max 6), "better": an improved version of one answer (max 90 words), "tip": one tip in Arabic}',{modelTier:'quick'});
      const f=JSON.parse(r.text.slice(r.text.indexOf('{'),r.text.lastIndexOf('}')+1));(st.fb=st.fb||{})[id]=f;sv(k).band=f.band;sv(k).done=1;save();$('tf-fb').innerHTML=fbHTML(f);$('tf-out').innerHTML='';get.textContent='Check again';const mbs=$('tf-mb');if(mbs)mbs.value=String(f.band)}
    catch(e){$('tf-out').innerHTML='<div class="fb info">Feedback is not available right now. Use Ask Claude instead.</div>'}finally{get.disabled=false}}}
function writing(){const k='W',s=sv(k),p=TF.W.parts[I.part],c=$('card');let body='';
  if(p.kind==='build'){body=p.qs.map((q,i)=>{const v=s.ans[q.id]||[],ord=order(q.id,q.ch.length),ok=nrm(v.map(x=>q.ch[x]).join(' '))===nrm(q.ans);const end=q.ans.slice(-1);
    return '<div class="ie-q"><span class="ie-n">'+(i+1)+'</span><b>A:</b> '+E(q.a)+'<div style="margin:8px 0"><b>B:</b> <span class="tf-built" data-q="'+q.id+'" style="border-bottom:2px solid var(--line);padding:2px 6px;display:inline-flex;flex-wrap:wrap;gap:4px;min-width:60%;min-height:1.6em;vertical-align:bottom">'+(v.length?v.map((x,j)=>'<span data-i="'+j+'" style="padding:1px 6px;border:1px solid var(--line);border-radius:6px;background:var(--soft)">'+E(j?q.ch[x]:q.ch[x].replace(/^./,m=>m.toUpperCase()))+'</span>').join(''):'&nbsp;')+'</span>'+E(end)+'</div>'+
      (s.done?'<div class="ie-res '+(ok?'ok':'bad')+'">'+(ok?'✓ Correct':'✗ Correct: '+E(q.ans))+'</div>':'<div class="ie-ch">'+ord.map(x=>'<button data-b="'+q.id+'" data-x="'+x+'"'+(v.includes(x)?' disabled style="opacity:.3"':'')+'>'+E(q.ch[x])+'</button>').join('')+'<button data-u="'+q.id+'" style="border-style:dashed">Undo</button></div>')+'</div>'}).join('')}
  else body='<div class="ie-text">'+p.task+'</div><p class="small">Suggested time: '+p.mins+' minutes.</p><textarea id="tf-w" style="width:100%;min-height:220px;font:500 16px/1.5 Inter,sans-serif;padding:12px;border:1.5px solid var(--line);border-radius:10px;background:var(--card);color:var(--ink)"'+(s.done?' readonly':'')+' placeholder="Write your answer here...">'+E(s.ans[p.title]||'')+'</textarea><div class="ie-wc" id="tf-wc"></div>';
  c.innerHTML=top(k)+resHead(k)+'<span class="tag">Writing · '+E(p.title)+'</span><p class="small" style="margin:8px 0">'+E(p.instr||'')+'</p>'+body+nav(k)+(s.done&&I.part===2?fbBlock('Wfb','writing'):'');
  wireTop(k);wireNav(k);
  if(!s.done&&window.dragSort)document.querySelectorAll('.tf-built[data-q]').forEach(el=>{const a=s.ans[el.dataset.q];if(a&&a.length)dragSort(el,a,()=>{save();render()},j=>{a.splice(j,1);save();render()})});
  document.querySelectorAll('[data-b]').forEach(b=>b.onclick=()=>{const a=s.ans[b.dataset.b]=s.ans[b.dataset.b]||[];a.push(+b.dataset.x);save();render()});
  document.querySelectorAll('[data-u]').forEach(b=>b.onclick=()=>{const a=s.ans[b.dataset.u]||[];a.pop();save();render()});
  const ta=$('tf-w');if(ta){const upd=()=>{const n=wc(ta.value);$('tf-wc').textContent=n+' words'+(n<p.min?' · aim for at least '+p.min:' ✓')};upd();ta.oninput=()=>{s.ans[p.title]=ta.value;save();upd()}}
  if(s.done&&I.part===2)wireFb('Wfb',()=>({kind:'Writing section',text:'Build a Sentence: '+s.raw+'/'+s.n+' correct. TASK 1 Write an Email: '+TF.W.parts[1].plain+' MY EMAIL: """'+(s.ans['Write an Email']||'')+'""". TASK 2 Academic Discussion: '+TF.W.parts[2].plain+' MY POST: """'+(s.ans['Academic Discussion']||'')+'"""'}));
  if(s.done&&I.part<2&&I.part===1){}
}
function repeatAcc(){const s=sv('S'),qs=TF.S.parts[0].qs;let t=0;for(const q of qs){const want=nrm(q.say).split(' '),got=nrm(s.ans[q.id]).split(' ');const pool=got.slice();let hit=0;for(const w of want){const j=pool.indexOf(w);if(j>=0){hit++;pool.splice(j,1)}}t+=hit/want.length}return t/qs.length}
function speaking(){const k='S',s=sv(k),p=TF.S.parts[I.part],c=$('card');s.played=s.played||{};
  const body=p.qs.map((q,i)=>{const v=s.ans[q.id]||'';
    return '<div class="ie-q"><div class="row tight" style="margin:0;align-items:center"><span class="ie-n">'+(i+1)+'</span><button class="btn play" data-a="'+q.id+'"'+(!s.done&&s.played[q.id]?' disabled':'')+'>'+(s.done?'Play again':s.played[q.id]?'Played':p.kind==='repeat'?'Play sentence':'Play question')+'</button><span class="ie-time" id="tm-'+q.id+'"></span></div>'+
     (p.kind==='interview'||s.done?'<p style="margin:8px 0;font-weight:600">'+(p.kind==='repeat'?'Sentence: ':'')+E(q.say)+'</p>':'')+
     '<textarea class="tf-sa" data-id="'+q.id+'" style="width:100%;min-height:'+(p.kind==='repeat'?54:100)+'px;font:500 16px/1.5 Inter,sans-serif;padding:10px;border:1.5px solid var(--line);border-radius:10px;background:var(--card);color:var(--ink);margin-top:6px"'+(s.done?' readonly':'')+' placeholder="Tap here, then the keyboard microphone, and speak">'+E(v)+'</textarea></div>'}).join('');
  c.innerHTML=top(k)+resHead(k)+'<span class="tag">Speaking · '+E(p.title)+'</span><p class="small" style="margin:8px 0">'+E(p.instr)+' Tap the box, then the microphone on your keyboard, and speak.</p>'+body+(I.part===0?'<div class="row" style="margin-top:16px"><button class="btn" id="tf-next">Next: Take an Interview</button></div>':s.done?fbBlock('Sfb','speaking')+'<div class="row"><button class="btn ghost" id="tf-redo">Try this section again</button></div>':'<div class="row" style="margin-top:16px"><button class="btn" id="tf-sub">'+(I.sure?'Tap again to submit':'Submit speaking')+'</button></div>');
  wireTop(k);wireNav(k);
  document.querySelectorAll('.tf-sa').forEach(t=>t.oninput=()=>{s.ans[t.dataset.id]=t.value;save()});
  document.querySelectorAll('[data-a]').forEach(b=>b.onclick=()=>{const q=p.qs.find(x=>x.id===b.dataset.a);play(q.audio,b,!s.done,()=>{s.played[q.id]=1},()=>{if(s.done)return;const el=$('tm-'+q.id);let t=p.kind==='repeat'?q.sec:45;clearInterval(I.t2);el.textContent=mmss(t);const ta=document.querySelector('.tf-sa[data-id="'+q.id+'"]');if(ta)ta.focus();I.t2=setInterval(()=>{t--;el.textContent=t>0?mmss(t):'Time is up';if(t<=0)clearInterval(I.t2)},1000)})});
  if(s.done&&I.part===1)wireFb('Sfb',()=>({kind:'Speaking section',text:'Listen and Repeat word accuracy: '+Math.round((s.rep||0)*100)+'%. Interview answers (spoken, converted to text by voice typing, so ignore punctuation): '+p.qs.map(q=>'Q: '+q.say+' A: """'+(s.ans[q.id]||'(no answer)')+'"""').join(' ')}));
}
function render(){stop();banner();const tb=CTX.tabs||document.getElementById('tabs');if(tb)tb.innerHTML='';
  if(!I.sec)return home();({R:reading,L:listening,W:writing,S:speaking})[I.sec]()}
window.TOEFL={set ctx(c){CTX=c||{}},get on(){return I.on},set on(v){I.on=v;if(!v)stop()},open(){I.on=true;I.sec=null;I.part=0;render();window.scrollTo(0,0)},render};
})();
