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
    1: [ // Mild — affectionate ribbing
      ({n,thing}) => `${n}, you're like ${thing} — we keep you around, nobody's sure why.`,
      ({n,trait}) => `${n}'s ${trait} is the reason we left ten minutes early.`,
      ({n}) => `${n} brings a lot to the car. Mostly bags. Emotionally? Nothing.`,
      ({n,verb}) => `${n} is the kind of person who ${pick(VERB)}.`,
      ({n}) => `We took a vote. ${n} navigates next. We took another vote to undo it.`,
      ({n,adj}) => `${n}: ${adj}, but in a lovable way. Mostly the first bit though.`,
      ({n}) => `${n}, you're not the worst person in this car. But only because of seating.`,
      ({n,trait}) => `Honestly ${n}, your ${trait} has come a long way. It's still bad. But far.`,
      ({n}) => `${n} said "trust me, it's a shortcut." Three counties ago.`,
      ({n}) => `${n}'s the human equivalent of a "skip ad in 5 seconds" button.`,
    ],
    2: [ // Medium — proper banter
      ({n,thing}) => `${n} has the charisma of ${thing} and the navigation skills of a shopping trolley.`,
      ({n,adj,trait}) => `${n}'s ${trait} is ${adj}. We've started a fundraiser. The fundraiser is for us.`,
      ({n}) => `${n}, if overthinking burned calories you'd have left the chat to go for a run.`,
      ({n}) => `Scientists studied ${n}'s decision-making and immediately requested a transfer.`,
      ({n,verb}) => `${n} is the type to ${pick(VERB)} — and then ask why nobody texts first.`,
      ({n}) => `${n}'s aura enters the room a full second after everyone's already disappointed.`,
      ({n,trait}) => `We'd roast your ${trait} but the ${trait} is already well done.`,
      ({n}) => `${n} brings the energy of a phone on 4% that refuses to charge.`,
      ({n}) => `${n} is proof you can be the main character and still get skipped in the credits.`,
      ({n,adj}) => `${n}: ${adj}, fully buffering, and somehow still confident.`,
      ({n}) => `Calling ${n} a backseat driver is unfair — to backseats. They contribute.`,
      ({n}) => `${n}'s playlist made the GPS recalculate just to get away.`,
    ],
    3: [ // Savage — gloves off (still no hateful stuff)
      ({n,thing,adj}) => `${n}, you're the ${adj} version of ${thing}, with the self-awareness of a slammed door.`,
      ({n}) => `${n} doesn't have haters. Hating implies effort, and you're not worth the cardio.`,
      ({n,trait}) => `${n}'s ${trait} is so bad it qualifies as a public safety announcement.`,
      ({n}) => `${n} walks into a room and the vibe files a noise complaint.`,
      ({n}) => `If ${n} was a Wi-Fi network you'd be the one with the long name nobody can connect to.`,
      ({n}) => `${n} is the reason instructions say "do not attempt."`,
      ({n}) => `${n}'s confidence is fully unearned and we admire the audacity, not the basis.`,
      ({n,adj}) => `${n}, you are the ${adj} terms-and-conditions everyone agrees to and nobody actually reads.`,
      ({n}) => `${n} peaked emotionally during the safety briefing.`,
      ({n}) => `${n} could lose an argument with a voicemail.`,
      ({n,trait}) => `Your ${trait}, ${n}, is the kind of thing they show new recruits as a warning.`,
      ({n}) => `${n} brings "main character" energy to a story nobody asked to be in.`,
    ],
    4: [ // Unhinged — maximum, absurdist
      ({n,thing}) => `${n}, NASA studied your contribution to this trip and classified it as ${thing} achieving sentience and immediately regretting it.`,
      ({n}) => `${n} is what happens when ambition and ability never exchange numbers.`,
      ({n,adj,trait}) => `${n}'s ${trait} is so ${adj} that the satnav lady asked to be left at the next services.`,
      ({n}) => `Historians will remember ${n} as a cautionary tale told to other cautionary tales.`,
      ({n}) => `${n}, you have the structural integrity of a wet paper map in a thunderstorm and the confidence of a man who laminated it anyway.`,
      ({n}) => `If chaos had a customer-service line, ${n} would still be on hold — by choice.`,
      ({n,thing}) => `${n} radiates the precise energy of ${thing} at 3am on the M25 with the heating broken.`,
      ({n}) => `Three separate sat-navs have now requested asylum from ${n}'s directions.`,
      ({n}) => `${n}, scientists isolated your one good idea and it filed for early retirement.`,
      ({n}) => `The car insurance went up the moment ${n} said "I'll just have a quick go."`,
      ({n}) => `${n} is living proof the universe has a sense of humour and a tight budget.`,
      ({n}) => `Even the check-engine light came on out of secondhand embarrassment for ${n}.`,
    ],
  };
  const LEVEL_NAME = {1:'Mild',2:'Medium',3:'Savage',4:'Unhinged'};

  let lastRoast = '';
  function roastFor(name, level){
    const pool = ROASTS[level];
    let out, guard = 0;
    do { out = pick(pool)(T(name)); guard++; } while (out === lastRoast && guard < 8);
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
    r.textContent=roastFor(name, level());
    addScore(name); airhorn(); buzz([40,30,80]); confetti();
  }

  function spin(){
    if(!needPlayers(1)) return;
    showStage();
    $('#result').classList.add('hide'); $('#battleStage').classList.add('hide');
    $('#reelWrap').classList.remove('hide'); $('#againBtn').classList.add('hide');
    let ticks=0, total=18+Math.floor(Math.random()*8), delay=55;
    (function roll(){
      $('#reel').textContent=pick(players);
      buzz(8);
      ticks++;
      if(ticks<total){ delay*= 1.09; setTimeout(roll, delay); }
      else { const winner=pick(players); $('#reel').textContent='🎯 '+winner;
        setTimeout(()=>{ $('#reelWrap').classList.add('hide'); deliver(winner); }, 550); }
    })();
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
    r.textContent=roastFor(who, level());
    buzz([30,20,60]); airhorn();
  }

  /* ---------- wire up ---------- */
  $('#addBtn').onclick=addName;
  $('#nameInput').addEventListener('keydown',e=>{ if(e.key==='Enter'){ e.preventDefault(); addName(); }});
  $('#savagery').addEventListener('input',e=>$('#savVal').textContent=LEVEL_NAME[e.target.value]);
  $('#spinBtn').onclick=spin;
  $('#quickBtn').onclick=quick;
  $('#battleBtn').onclick=startBattle;
  $('#againBtn').onclick=()=>{ if(currentVictim) deliver(pick(players)); };
  $('#bNextBtn').onclick=battleFire;
  $('#backBtn').onclick=showSetup;
  $('#ouchBtn').onclick=()=>{ confetti(); airhorn(); buzz([60,40,120]); };
  $('#mehBtn').onclick=()=>{ buzz(20); $('#roastText').textContent='Tough crowd. '+roastFor(currentVictim, level()); };
  $('#winA').onclick=()=>{ confetti(); airhorn(); $('#bRoast').textContent='🏆 '+battle.a+' takes it. '+battle.b+' is still buffering.'; };
  $('#winB').onclick=()=>{ confetti(); airhorn(); $('#bRoast').textContent='🏆 '+battle.b+' takes it. '+battle.a+' is still buffering.'; };

  renderPlayers(); renderScores();

  /* offline service worker */
  if('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(()=>{});
})();
