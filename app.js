/* 🔥 Roast Engine — fully offline. All roasts generated on-device. */
(() => {
  const $ = s => document.querySelector(s);
  const pick = a => a[Math.floor(Math.random() * a.length)];
  const cap = s => s.charAt(0).toUpperCase() + s.slice(1);

  /* ---------- word banks (combine for variety) ---------- */
  const THING = ['a wet sock','a screensaver','a traffic cone','an unskippable ad','a participation trophy',
    'a decorative pillow','a motorway service station','a flat tyre','a USB stick that only works the third time',
    'expired yoghurt','a roundabout','a spare button','a charging cable that works at one specific angle',
    'a loading bar stuck at 99%','a group project','hold music','a self-checkout that needs assistance',
    'a trial version','a pop-up nobody clicked','a cone of silence','a draught excluder','a screwed-up map'];
  const ADJ = ['aggressively average','professionally useless','part-time','clearance-aisle','beta-version',
    'low-resolution','off-brand','barely-loaded','knock-off','discount','suspiciously confident','wildly overconfident'];
  const TRAIT = ['playlist','sense of direction','parking','taste in snacks','sense of humour','decision-making',
    'driving','singing voice','fashion sense','attention span','group-chat presence','dancing'];
  const VERB = ['negotiates with sat-navs and loses','claps when the plane lands','tips the self-checkout',
    'argues with road signs','high-fives revolving doors','reads the terms and conditions out loud',
    'waves back at people who weren’t waving at them','says “we should hang out” and means it in 2027'];

  const T = (n) => ({ n, thing: pick(THING), adj: pick(ADJ), trait: pick(TRAIT), verb: pick(VERB) });

  /* ---------- roast templates by savagery ---------- */
  const ROASTS = {
    1: [ // Mild — playful, affectionate
      ({n}) => `${n} types "haha" and you can somehow tell they didn't laugh.`,
      ({n}) => `${n}'s idea of helping navigate is reading the signs out loud after we've passed them.`,
      ({n}) => `${n} says "I'm 5 minutes away" from inside their own house.`,
      ({n}) => `${n}, you're not lazy — you're just permanently on screensaver.`,
      ({n}) => `${n} could start an argument in an empty car.`,
      ({n}) => `Bless ${n}. Tries so hard. At the wrong things, but hard.`,
      ({n}) => `${n} claps when they finally find the car in the car park.`,
      ({n}) => `${n}, you bring big "left on read by your own group chat" energy.`,
      ({n,trait}) => `${n}'s ${trait} has come a long way. It's still bad — but far.`,
      ({n}) => `${n} said "trust me, it's a shortcut" three counties ago.`,
      ({n}) => `${n} is the reason the snacks have a one-per-person rule now.`,
      ({n}) => `${n}, you're proof that you can be in the photo and still not be in the memory.`,
    ],
    2: [ // Medium — proper banter
      ({n}) => `${n} has the confidence of a satnav that has never once been right.`,
      ({n}) => `${n} is living proof that "main character energy" and an actual storyline are sold separately.`,
      ({n}) => `We let ${n} pick the music once. The car's still recovering. So is Spotify.`,
      ({n}) => `${n}'s personality is buffering, and honestly we've stopped waiting.`,
      ({n}) => `${n}, you're the reason the "Are you still watching?" screen exists.`,
      ({n}) => `${n} gives directions like a fortune cookie — vague, late, and somehow about destiny.`,
      ({n}) => `Petrol stations see ${n} coming and put the prices up out of spite.`,
      ({n,trait}) => `${n}'s ${trait} is so committed to being bad it should be on a CV.`,
      ({n}) => `${n} walks in, the group chat goes quiet, then quietly starts a second one.`,
      ({n}) => `${n}, you're a group project where everyone else did the work and you got the photo.`,
      ({n}) => `Calling ${n} a backseat driver is unfair to backseats — at least they stay in their lane.`,
      ({n}) => `${n} has the road sense of a pigeon and the playlist to match.`,
      ({n}) => `${n} treats "I'll navigate" as a threat, and they're right to.`,
    ],
    3: [ // Savage — gloves off (still clean)
      ({n}) => `${n}, you're not the dumbest person alive — but you'd better hope they don't die.`,
      ({n}) => `${n} has two brain cells and right now they're both arguing over directions.`,
      ({n}) => `The satnav recalculated just to put more distance between itself and ${n}'s decisions.`,
      ({n}) => `${n} brings so little to the table the table filed a complaint.`,
      ({n}) => `${n} could fail a personality test by leaving it blank and still get marked down.`,
      ({n}) => `${n}, you peaked at "passenger," and we're being generous.`,
      ({n,trait}) => `${n}'s ${trait} should come with a hazard triangle and a written apology.`,
      ({n}) => `${n} is the human version of a low-battery warning that won't charge and won't shut up.`,
      ({n}) => `If ${n}'s confidence were a car, it'd be clamped with a "FOR SALE" sign on it.`,
      ({n}) => `${n} could lose an argument to a voicemail.`,
      ({n}) => `${n}, the back seat has a middle seat purely so we'd have somewhere to put you.`,
      ({n}) => `${n} doesn't get roasted, they get pre-cooked — the work's basically done.`,
    ],
    4: [ // Unhinged — absurdist, big swings
      ({n}) => `${n}, you've got the structural integrity of a wet paper map and the confidence of the bloke who laminated it anyway.`,
      ({n}) => `Three satnavs, one ferry, and a customs officer have now requested asylum from ${n}'s vibe.`,
      ({n}) => `${n} is what you'd get if a "Skip Intro" button gained a personality and immediately regretted it.`,
      ({n}) => `Historians will study ${n} the way they study unsolved disasters — respectfully, and from a safe distance.`,
      ({n}) => `${n}'s aura tripped the lane-assist and the car drove into a hedge just to feel something.`,
      ({n}) => `If chaos had a group chat, ${n} would be muted — by chaos.`,
      ({n}) => `Scientists isolated ${n}'s one good idea and it immediately filed for witness protection.`,
      ({n}) => `${n} radiates the exact energy of a 3am service station that's run out of everything except disappointment.`,
      ({n}) => `The check-engine light came on out of pure secondhand embarrassment for ${n}.`,
      ({n}) => `The car insurance went up the second ${n} said "trust me."`,
      ({n}) => `${n}, France heard you were coming and pretended to be shut.`,
      ({n}) => `${n} is living proof the universe has a sense of humour and a tight budget.`,
    ],
  };
  const LEVEL_NAME = {1:'Mild',2:'Medium',3:'Savage',4:'Unhinged'};

  /* ---------- yo mama mode ---------- */
  const MAMA_TAME = [
    'yo mama so old, her first car came with a horse.',
    'yo mama so slow, the sat-nav said “recalculating” out of pity.',
    'yo mama so confusing, Google Maps just replied “good luck.”',
    'yo mama so chaotic, she gets road rage as a passenger.',
    'yo mama so indecisive, she’s still choosing a lane from last Tuesday.',
    'yo mama so old, she remembers when the M25 was a footpath.',
    'yo mama so loud, the speed cameras flash just to get a word in.',
    'yo mama so unlucky, every traffic light turns red out of spite.',
    'yo mama packs so much, the boot filed for its own postcode.',
    'yo mama so extra, she waves at the toll booth like it’s a fan.',
    'yo mama so forgetful, she’s introduced herself to the same service station three times.',
    'yo mama so dramatic, she does a U-turn for the storyline.',
    'yo mama so old, her phone still has an aerial.',
    'yo mama so slow, snails leave “we miss you” cards.',
    'yo mama so chatty, the radio asked her to pipe down.',
    'yo mama hums so much, Shazam gave up and went home.',
    'yo mama so clumsy, she lost a thumb war to a glovebox.',
    'yo mama so stubborn, the satnav lady quit and became a life coach.',
  ];
  const MAMA_SPICY = [
    'yo mama so confusing, the satnav drove itself into the sea to escape.',
    'yo mama so chaotic, France saw her coming and closed the border.',
    'yo mama so old, the Eurotunnel was just two blokes and a shovel when she last used it.',
    'yo mama so slow, we crossed into France, had lunch, and came back before she indicated.',
    'yo mama so loud, the airbags deployed just to muffle her.',
    'yo mama’s playlist so bad, the speakers requested a transfer to another vehicle.',
    'yo mama so dramatic, she narrates roundabouts like a nature documentary.',
    'yo mama so unlucky, even the spare tyre called in sick.',
    'yo mama so stubborn, she argued with a red light until it apologised.',
    'yo mama so extra, she packed a passport for the glovebox.',
    'yo mama so confusing, the GPS started taking the scenic route to avoid her.',
    'yo mama so chaotic, the car insurance went up just from her getting in.',
  ];
  function mamaPool(level){ return level <= 2 ? MAMA_TAME : MAMA_TAME.concat(MAMA_SPICY); }

  let lastRoast = '';
  function roastFor(name, level, style){
    let out, guard = 0;
    if (style === 'mama') {
      const pool = mamaPool(level);
      do { out = `${name}, ${pick(pool)}`; guard++; } while (out === lastRoast && guard < 8);
    } else {
      const pool = ROASTS[level];
      do { out = pick(pool)(T(name)); guard++; } while (out === lastRoast && guard < 8);
    }
    lastRoast = out;
    return out;
  }

  /* ---------- state ---------- */
  const store = {
    get players(){ try{return JSON.parse(localStorage.players||'[]')}catch(e){return[]} },
    set players(v){ localStorage.players = JSON.stringify(v) },
    get scores(){ try{return JSON.parse(localStorage.scores||'{}')}catch(e){return{}} },
    set scores(v){ localStorage.scores = JSON.stringify(v) },
  };
  let players = store.players;
  let scores = store.scores;
  let style = localStorage.roastStyle || 'personal';
  let currentVictim = null;
  let battle = null;

  /* ---------- fx ---------- */
  let ac;
  function airhorn(){
    try{
      ac = ac || new (window.AudioContext||window.webkitAudioContext)();
      if(ac.state==='suspended') ac.resume();
      const t = ac.currentTime;
      [0,0.18,0.36].forEach((d,i)=>{
        const o=ac.createOscillator(), g=ac.createGain();
        o.type='sawtooth'; o.frequency.setValueAtTime(180+i*40,t+d);
        o.frequency.linearRampToValueAtTime(420+i*40,t+d+0.05);
        g.gain.setValueAtTime(0.0001,t+d); g.gain.exponentialRampToValueAtTime(0.25,t+d+0.02);
        g.gain.exponentialRampToValueAtTime(0.0001,t+d+0.16);
        o.connect(g); g.connect(ac.destination); o.start(t+d); o.stop(t+d+0.17);
      });
    }catch(e){}
  }
  function buzz(p){ if(navigator.vibrate) navigator.vibrate(p); }

  const cv = $('#confetti'), cx = cv.getContext('2d');
  function sizeCanvas(){ cv.width=innerWidth; cv.height=innerHeight; }
  addEventListener('resize', sizeCanvas); sizeCanvas();
  function confetti(){
    const cols=['#ff4d6d','#ffb13d','#3ddc97','#7b61ff','#ff7a1a'];
    const parts=Array.from({length:90},()=>({
      x:innerWidth/2,y:innerHeight*0.35,
      vx:(Math.random()-0.5)*14, vy:Math.random()*-12-4,
      s:Math.random()*7+4, c:pick(cols), r:Math.random()*6 }));
    let f=0;
    (function loop(){
      cx.clearRect(0,0,cv.width,cv.height); f++;
      parts.forEach(p=>{ p.x+=p.vx; p.y+=p.vy; p.vy+=0.4; p.r+=0.2;
        cx.save(); cx.translate(p.x,p.y); cx.rotate(p.r); cx.fillStyle=p.c;
        cx.fillRect(-p.s/2,-p.s/2,p.s,p.s); cx.restore(); });
      if(f<70) requestAnimationFrame(loop); else cx.clearRect(0,0,cv.width,cv.height);
    })();
  }
  function flash(){ const f=$('#flash'); f.classList.remove('go'); void f.offsetWidth; f.classList.add('go'); }

  /* ambient rising embers */
  const ev=$('#embers'), ex=ev.getContext('2d');
  let embers=[];
  function sizeEmbers(){ ev.width=innerWidth; ev.height=innerHeight;
    embers=Array.from({length:Math.min(46,Math.round(innerWidth/9))},()=>newEmber(true)); }
  function newEmber(seed){ return {
    x:Math.random()*innerWidth, y:seed?Math.random()*innerHeight:innerHeight+10,
    r:Math.random()*2.4+0.8, vy:-(Math.random()*0.7+0.25), drift:(Math.random()-0.5)*0.4,
    a:Math.random()*0.5+0.2, hue:Math.random()<0.5?28:345 }; }
  addEventListener('resize', sizeEmbers); sizeEmbers();
  (function emberLoop(){
    ex.clearRect(0,0,ev.width,ev.height);
    embers.forEach(p=>{ p.y+=p.vy; p.x+=p.drift; p.a-=0.0012;
      if(p.y<-10||p.a<=0){ Object.assign(p,newEmber(false)); }
      ex.beginPath(); ex.arc(p.x,p.y,p.r,0,7);
      ex.fillStyle=`hsla(${p.hue},100%,62%,${p.a})`; ex.shadowBlur=8; ex.shadowColor=`hsla(${p.hue},100%,60%,${p.a})`;
      ex.fill(); });
    requestAnimationFrame(emberLoop);
  })();

  /* ---------- text-to-speech (offline, system voices) ---------- */
  const synth = window.speechSynthesis;
  let voiceOn = localStorage.voiceOn !== 'off';
  let patoisOn = localStorage.patoisOn !== 'off';
  let voices = [], selectedVoice = null, ttsUnlocked = false;

  const PATOIS = [
    [/\byou're\b/gi,'yuh'],[/\byou are\b/gi,'yuh'],[/\byour\b/gi,'yuh'],[/\byou\b/gi,'yuh'],
    [/\bthe\b/gi,'di'],[/\bthat\b/gi,'dat'],[/\bthis\b/gi,'dis'],[/\bthey\b/gi,'dem'],[/\bthem\b/gi,'dem'],
    [/\bthere\b/gi,'deh'],[/\bwith\b/gi,'wid'],[/\bnothing\b/gi,'nuttin'],[/\blittle\b/gi,'likkle'],
    [/\bfriend\b/gi,'bredren'],[/\bunderstand\b/gi,'overstand'],[/\bvery\b/gi,'whole heap a'],
  ];
  const PRE = ['Eh, ','Listen nuh, ','Mi a tell yuh, ','Cho, ','Bwoy, '];
  const SUF = [' — ya done know!',' seen?',' mon!',' big up yuhself!',' easy nuh.'];
  function patois(t){
    let s = t; PATOIS.forEach(([re,w]) => s = s.replace(re,w));
    return pick(PRE) + s.replace(/[.!]$/,'') + pick(SUF);
  }

  function loadVoices(){
    if(!synth) return;
    voices = synth.getVoices().filter(v => /^en/i.test(v.lang));
    const sel = $('#voiceSel'); if(!sel) return;
    sel.innerHTML = voices.map((v,i) => `<option value="${i}">${v.name} (${v.lang})</option>`).join('');
    const saved = localStorage.voiceName;
    selectedVoice =
      voices.find(v => v.name === saved) ||
      voices.find(v => /jamaic|caribbean|patois/i.test(v.name)) ||
      voices.find(v => /daniel|arthur|google uk english male/i.test(v.name)) ||
      voices.find(v => /en-GB/i.test(v.lang)) || voices[0] || null;
    if(selectedVoice) sel.value = voices.indexOf(selectedVoice);
  }
  if(synth){ synth.onvoiceschanged = loadVoices; loadVoices(); }

  function unlockTTS(){ if(ttsUnlocked || !synth) return; ttsUnlocked = true;
    try{ const u = new SpeechSynthesisUtterance(' '); u.volume = 0; synth.speak(u); }catch(e){} }
  document.addEventListener('pointerdown', unlockTTS);

  function speak(text){
    if(!voiceOn || !synth || !text) return;
    try{
      synth.cancel();
      const u = new SpeechSynthesisUtterance(patoisOn ? patois(text) : text);
      if(selectedVoice) u.voice = selectedVoice;
      u.rate = 0.92; u.pitch = 0.8;
      synth.speak(u);
    }catch(e){}
  }

  /* ---------- render ---------- */
  function renderPlayers(){
    const ul = $('#playerList'); ul.innerHTML='';
    players.forEach((name,i)=>{
      const li=document.createElement('li'); li.className='chip';
      const s=scores[name]?` <b>${scores[name]}🔥</b>`:'';
      li.innerHTML=`<span>${name}</span>${s}<button class="x" data-i="${i}">×</button>`;
      ul.appendChild(li);
    });
    ul.querySelectorAll('.x').forEach(b=>b.onclick=()=>{ players.splice(+b.dataset.i,1); store.players=players; renderPlayers(); });
  }
  function renderScores(){
    const entries=Object.entries(scores).sort((a,b)=>b[1]-a[1]);
    const card=$('#scoreCard');
    if(!entries.length){ card.classList.add('hide'); return; }
    card.classList.remove('hide');
    $('#scoreList').innerHTML=entries.map(([n,p],i)=>
      `<li><span>${i===0?'👑 ':''}${n}</span><span class="pts">${p} 🔥</span></li>`).join('');
  }
  function addScore(name){ scores[name]=(scores[name]||0)+1; store.scores=scores; renderScores(); }

  function addName(){
    const inp=$('#nameInput'); const v=inp.value.trim();
    if(!v) return;
    if(!players.includes(v)) players.push(v);
    store.players=players; inp.value=''; renderPlayers(); inp.focus();
  }

  function needPlayers(min){
    if(players.length<min){ alert(min>1?'Add at least 2 names first 😅':'Add a name first 😅'); return false; }
    return true;
  }

  /* ---------- modes ---------- */
  const level = () => +$('#savagery').value;
  function showStage(){ $('#setup').classList.add('hide'); $('#play').classList.remove('hide'); window.scrollTo(0,0); }
  function showSetup(){ $('#play').classList.add('hide'); $('#setup').classList.remove('hide'); renderScores(); }

  function deliver(name){
    currentVictim=name; battle=null;
    $('#battleStage').classList.add('hide'); $('#result').classList.remove('hide');
    $('#battleControls').style.display='none'; $('#battleScoreCard').classList.add('hide');
    $('#againBtn').classList.remove('hide');
    $('#victimName').textContent=name;
    const r=$('#roastText'); r.classList.remove('pulse'); void r.offsetWidth; r.classList.add('pulse');
    const line=roastFor(name, level(), style); r.textContent=line;
    addScore(name); airhorn(); buzz([40,30,80]); flash(); confetti();
    setTimeout(()=>speak(line), 320);
  }

  const WHEEL_COLORS=['#ff3d6e','#ffb13d','#3ddc97','#a06bff','#ff6a1a','#36c5f0','#ff5ca2','#7ee787'];
  function drawWheel(rot){
    const c=$('#wheel'); if(!c) return; const x=c.getContext('2d');
    const N=players.length, R=c.width/2, seg=2*Math.PI/N;
    x.clearRect(0,0,c.width,c.height);
    for(let i=0;i<N;i++){
      const a0=rot+i*seg;
      x.beginPath(); x.moveTo(R,R); x.arc(R,R,R-3,a0,a0+seg); x.closePath();
      x.fillStyle=WHEEL_COLORS[i%WHEEL_COLORS.length]; x.fill();
      x.strokeStyle='rgba(0,0,0,.22)'; x.lineWidth=2; x.stroke();
      x.save(); x.translate(R,R); x.rotate(a0+seg/2);
      x.textAlign='right'; x.fillStyle='#fff'; x.font='800 17px -apple-system,sans-serif';
      x.shadowColor='#0008'; x.shadowBlur=3;
      const nm=players[i]; x.fillText(nm.length>12?nm.slice(0,11)+'…':nm, R-16, 6);
      x.restore();
    }
    x.beginPath(); x.arc(R,R,20,0,7); x.fillStyle='#0a0612'; x.fill();
    x.lineWidth=3; x.strokeStyle='#fff'; x.stroke();
  }
  function spin(){
    if(!needPlayers(1)) return;
    showStage();
    $('#result').classList.add('hide'); $('#battleStage').classList.add('hide');
    $('#reelWrap').classList.remove('hide'); $('#againBtn').classList.add('hide');
    const N=players.length, seg=2*Math.PI/N, pointer=-Math.PI/2;
    const w=Math.floor(Math.random()*N);
    const finalRot = pointer - (w*seg + seg/2) + 2*Math.PI*(5 + Math.random()*2);
    const dur=3300, t0=performance.now(); let lastSeg=-1;
    drawWheel(0);
    (function frame(now){
      const p=Math.min(1,(now-t0)/dur), e=1-Math.pow(1-p,3), rot=finalRot*e;
      drawWheel(rot);
      const cur=Math.floor(((rot%(2*Math.PI))+2*Math.PI)%(2*Math.PI)/seg);
      if(cur!==lastSeg){ lastSeg=cur; buzz(6); }
      if(p<1) requestAnimationFrame(frame);
      else setTimeout(()=>{ $('#reelWrap').classList.add('hide'); deliver(players[w]); }, 450);
    })(t0);
  }

  function quick(){ if(!needPlayers(1)) return; showStage(); $('#reelWrap').classList.add('hide'); deliver(pick(players)); }

  function startBattle(){
    if(!needPlayers(2)) return;
    showStage();
    const shuffled=[...players].sort(()=>Math.random()-0.5);
    const a=shuffled[0], b=shuffled[1];
    battle={a,b,turn:0};
    $('#result').classList.add('hide'); $('#reelWrap').classList.add('hide');
    $('#battleStage').classList.remove('hide'); $('#againBtn').classList.add('hide');
    $('#battleControls').style.display='flex'; $('#battleScoreCard').classList.remove('hide');
    $('#bA').textContent=a; $('#bB').textContent=b; $('#winA').textContent=a+' wins'; $('#winB').textContent=b+' wins';
    battleFire();
  }
  function battleFire(){
    const who = battle.turn%2===0 ? battle.a : battle.b;
    battle.turn++;
    $('#bVictim').textContent=who;
    const r=$('#bRoast'); r.classList.remove('pulse'); void r.offsetWidth; r.classList.add('pulse');
    const line=roastFor(who, level(), style); r.textContent=line;
    buzz([30,20,60]); airhorn(); flash();
    setTimeout(()=>speak(line), 320);
  }

  /* ---------- wire up ---------- */
  $('#addBtn').onclick=addName;
  $('#nameInput').addEventListener('keydown',e=>{ if(e.key==='Enter'){ e.preventDefault(); addName(); }});
  $('#savagery').addEventListener('input',e=>$('#savVal').textContent=LEVEL_NAME[e.target.value]);
  $('#styleSeg').querySelectorAll('button').forEach(b=>{
    b.classList.toggle('on', b.dataset.style===style);
    b.onclick=()=>{ style=b.dataset.style; localStorage.roastStyle=style;
      $('#styleSeg').querySelectorAll('button').forEach(x=>x.classList.toggle('on', x===b)); };
  });
  $('#spinBtn').onclick=spin;
  $('#quickBtn').onclick=quick;
  $('#battleBtn').onclick=startBattle;
  $('#againBtn').onclick=()=>{ if(currentVictim) deliver(pick(players)); };
  $('#bNextBtn').onclick=battleFire;
  $('#backBtn').onclick=showSetup;
  $('#ouchBtn').onclick=()=>{ confetti(); airhorn(); buzz([60,40,120]); };
  $('#mehBtn').onclick=()=>{ buzz(20); const line='Tough crowd. '+roastFor(currentVictim, level(), style); $('#roastText').textContent=line; speak(line); };
  $('#sayBtn').onclick=()=>{ speak($('#roastText').textContent); };

  // voice controls
  function setVoiceState(){ $('#voiceState').textContent = voiceOn ? 'On' : 'Muted';
    $('#voiceSeg').querySelectorAll('button').forEach(b=>b.classList.toggle('on', (b.dataset.voice==='on')===voiceOn)); }
  $('#voiceSeg').querySelectorAll('button').forEach(b=>{
    b.onclick=()=>{ voiceOn = b.dataset.voice==='on'; localStorage.voiceOn = voiceOn?'on':'off';
      if(!voiceOn && synth) synth.cancel(); setVoiceState();
      if(voiceOn){ unlockTTS(); speak('Yeah man, mi ready fi roast.'); } };
  });
  setVoiceState();
  $('#voiceSel').onchange=e=>{ selectedVoice=voices[+e.target.value]||null;
    localStorage.voiceName=selectedVoice?selectedVoice.name:''; unlockTTS(); speak('Test test, dis di voice.'); };
  $('#patoisChk').checked = patoisOn;
  $('#patoisChk').onchange=e=>{ patoisOn=e.target.checked; localStorage.patoisOn=patoisOn?'on':'off'; };
  $('#winA').onclick=()=>{ confetti(); airhorn(); $('#bRoast').textContent='🏆 '+battle.a+' takes it. '+battle.b+' is still buffering.'; };
  $('#winB').onclick=()=>{ confetti(); airhorn(); $('#bRoast').textContent='🏆 '+battle.b+' takes it. '+battle.a+' is still buffering.'; };

  renderPlayers(); renderScores();

  /* offline service worker */
  if('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(()=>{});
})();
