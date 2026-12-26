'use strict';

// ── Word Pairs ───────────────────────────────────────────────────────────────
// [civilianWord, undercoverWord]
const WORD_BANK = {
  '🍕 Food': [
    ['Pizza','Calzone'],['Burger','Hot Dog'],['Sushi','Sashimi'],
    ['Ice Cream','Sorbet'],['Coffee','Tea'],['Pasta','Noodles'],
    ['Sandwich','Wrap'],['Chocolate','Cocoa'],['Donut','Bagel'],
    ['Pancake','Waffle'],['Popcorn','Chips'],['Cake','Muffin'],
    ['Steak','Pork Chop'],['Lemonade','Orange Juice'],['Wine','Beer'],
  ],
  '🐾 Animals': [
    ['Dog','Wolf'],['Cat','Leopard'],['Shark','Dolphin'],
    ['Eagle','Hawk'],['Horse','Donkey'],['Rabbit','Hamster'],
    ['Crocodile','Alligator'],['Penguin','Seal'],['Elephant','Rhino'],
    ['Tiger','Lion'],['Owl','Bat'],['Frog','Toad'],
    ['Butterfly','Moth'],['Lobster','Crab'],['Gorilla','Chimpanzee'],
  ],
  '🏖️ Places': [
    ['Beach','Lake'],['Hospital','Clinic'],['Prison','Police Station'],
    ['Cinema','Theater'],['School','University'],['Gym','Spa'],
    ['Airport','Train Station'],['Museum','Gallery'],['Restaurant','Cafe'],
    ['Hotel','Hostel'],['Park','Garden'],['Stadium','Arena'],
    ['Bank','ATM'],['Church','Temple'],['Casino','Arcade'],
  ],
  '🎸 Objects': [
    ['Guitar','Violin'],['Car','Motorcycle'],['Phone','Tablet'],
    ['Camera','Telescope'],['Candle','Torch'],['Umbrella','Raincoat'],
    ['Clock','Watch'],['Knife','Scissors'],['Chair','Stool'],
    ['Brush','Comb'],['Mirror','Window'],['Map','Compass'],
    ['Ladder','Stairs'],['Soap','Shampoo'],['Pillow','Blanket'],
  ],
  '⚽ Sports': [
    ['Football','Rugby'],['Basketball','Volleyball'],['Tennis','Badminton'],
    ['Swimming','Diving'],['Boxing','Wrestling'],['Golf','Croquet'],
    ['Skiing','Snowboarding'],['Cycling','Running'],['Baseball','Softball'],
    ['Surfing','Wakeboarding'],['Archery','Darts'],['Gymnastics','Acrobatics'],
    ['Fencing','Karate'],['Rowing','Kayaking'],['Climbing','Hiking'],
  ],
  '🎬 Entertainment': [
    ['Movie','TV Show'],['Concert','Festival'],['Magic Show','Circus'],
    ['Video Game','Board Game'],['Podcast','Radio'],['Comics','Manga'],
    ['Ballet','Opera'],['Stand-Up Comedy','Improv'],['Escape Room','Haunted House'],
    ['Karaoke','Lip Sync'],['Talent Show','Beauty Pageant'],['Auction','Raffle'],
    ['Fireworks','Laser Show'],['Roller Coaster','Ferris Wheel'],['Puppet Show','Shadow Theater'],
  ],
  '🌍 Nature': [
    ['Volcano','Mountain'],['River','Stream'],['Desert','Savanna'],
    ['Forest','Jungle'],['Cave','Tunnel'],['Island','Peninsula'],
    ['Waterfall','Fountain'],['Storm','Hurricane'],['Snow','Hail'],
    ['Rainbow','Aurora'],['Earthquake','Landslide'],['Coral Reef','Seaweed'],
    ['Glacier','Iceberg'],['Geyser','Hot Spring'],['Canyon','Valley'],
  ],
  '💼 Jobs': [
    ['Doctor','Nurse'],['Teacher','Tutor'],['Chef','Baker'],
    ['Pilot','Flight Attendant'],['Lawyer','Judge'],['Firefighter','Lifeguard'],
    ['Architect','Interior Designer'],['Journalist','Editor'],['Photographer','Videographer'],
    ['Mechanic','Engineer'],['Barber','Stylist'],['Librarian','Archivist'],
    ['Scientist','Researcher'],['Astronaut','Cosmonaut'],['Magician','Illusionist'],
  ],
};

const AVATAR_COLORS = [
  '#6c63ff','#ff6b9d','#2ed573','#ffa502','#1e90ff',
  '#ff4757','#eccc68','#a29bfe','#fd79a8','#00cec9','#e17055',
];
const CIVILIAN='civilian', UNDERCOVER='undercover', MR_WHITE='mrwhite';

// ── State ────────────────────────────────────────────────────────────────────
let S = {};
function resetState() {
  S = {
    screen: 'welcome',
    players: [],
    numUndercover: 1,
    mrWhite: false,
    // round
    category: null,
    civilianWord: '',
    undercoverWord: '',
    // peek
    peekIndex: 0,
    _peekRevealed: false,
    // hints
    hintOrder: [],
    hintStep: 0,
    hints: [],
    _hintRevealed: false,
    // vote
    voteOrder: [],
    voteStep: 0,
    votes: [],
    _voteRevealed: false,
    // elimination
    eliminated: null,
    // guess
    guessOptions: [],
    guessChosen: null,
    guessResult: null,
    // end
    _winner: null,
  };
}
resetState();

// ── Helpers ──────────────────────────────────────────────────────────────────
const app = document.getElementById('app');
function pick(arr)   { return arr[Math.floor(Math.random()*arr.length)]; }
function shuffle(arr){ return [...arr].sort(()=>Math.random()-.5); }
function ac(i)       { return AVATAR_COLORS[i%AVATAR_COLORS.length]; }
function ini(name)   { return name.trim().split(/\s+/).map(w=>w[0]).join('').toUpperCase().slice(0,2); }
function esc(s)      { return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;'); }
function aliveOf(role){ return S.players.filter(p=>p.alive&&p.role===role).length; }

function mkAvatar(i, size=36) {
  return `<div style="width:${size}px;height:${size}px;background:${ac(i)};color:#fff;border-radius:50%;display:flex;align-items:center;justify-content:center;font-weight:700;font-size:.85rem;flex-shrink:0">${esc(ini(S.players[i].name))}</div>`;
}

// ── Render ───────────────────────────────────────────────────────────────────
function render() {
  app.innerHTML = '';
  ({
    welcome:    rWelcome,
    rules:      rRules,
    setup:      rSetup,
    category:   rCategory,
    peek:       rPeek,
    hint:       rHint,
    hintsummary:rHintSummary,
    vote:       rVote,
    eliminate:  rEliminate,
    guess:      rGuess,
    gameover:   rGameOver,
  }[S.screen]||rWelcome)();
}

// ── Welcome ──────────────────────────────────────────────────────────────────
function rWelcome() {
  set(`
    <div class="logo">
      <div class="logo-icon uc">🕵️</div>
      <h1 class="uc">Undercover</h1>
      <p>Who's hiding among you?</p>
    </div>
    <div class="card">
      <div class="btn-group">
        <button class="btn btn-primary" id="play">Play Game</button>
        <button class="btn btn-ghost"   id="rules">How to Play</button>
      </div>
      <div style="text-align:center;margin-top:16px">
        <a href="index.html" class="back-link">← All Games</a>
      </div>
    </div>`);
  q('#play').onclick  = () => go('setup');
  q('#rules').onclick = () => go('rules');
}

// ── Rules ────────────────────────────────────────────────────────────────────
function rRules() {
  set(`<div class="card">
    <h2>How to Play</h2>
    <p class="subtitle">3 roles, 1 secret word pair — figure out who's lying.</p>
    <ul class="rules-list">
      <li><span class="rule-num">1</span><strong>Civilian 👤</strong> — knows the secret word. The majority role.</li>
      <li><span class="rule-num">2</span><strong>Undercover 🕵️</strong> — gets a <em>similar but different</em> word. Must blend in without being caught.</li>
      <li><span class="rule-num">3</span><strong>Mr. White ❓</strong> — gets NO word at all. Bluffs entirely based on others' hints.</li>
      <li><span class="rule-num">4</span>Everyone gives a <strong>one-word hint</strong> related to their word. Too obvious = civilians suspect you; too vague = you get caught.</li>
      <li><span class="rule-num">5</span>Players <strong>vote to eliminate</strong> the most suspicious player each round.</li>
      <li><span class="rule-num">6</span>Eliminated Undercover/Mr. White players get one last chance to <strong>guess the civilian word</strong> from 4 options.</li>
      <li><span class="rule-num">7</span><strong>Civilians win</strong> when all imposters are eliminated. <strong>Undercover wins</strong> when equal to civilians. <strong>Mr. White wins</strong> by guessing correctly.</li>
    </ul>
    <button class="btn btn-primary" id="back">Got It!</button>
  </div>`);
  q('#back').onclick = () => go('welcome');
}

// ── Setup ────────────────────────────────────────────────────────────────────
function rSetup() {
  const wrap = document.createElement('div'); wrap.className='screen'; app.appendChild(wrap);
  const card = document.createElement('div'); card.className='card'; wrap.appendChild(card);

  function draw() {
    card.innerHTML = `
      <h2>Players & Roles</h2>
      <p class="subtitle">Add 3–10 players and configure roles.</p>
      <div class="player-list" id="pl"></div>
      <div class="input-group">
        <input type="text" id="ni" placeholder="Enter player name" maxlength="20"/>
        <button class="btn btn-primary btn-sm" id="add">Add</button>
      </div>
      <hr class="divider"/>
      <div class="section-label">Roles</div>
      <div class="role-config">
        <div class="role-row">
          <span class="role-badge undercover-badge">🕵️ Undercover</span>
          <div class="stepper">
            <button class="btn btn-secondary btn-sm" id="um">−</button>
            <span>${S.numUndercover}</span>
            <button class="btn btn-secondary btn-sm" id="up">+</button>
          </div>
        </div>
        <div class="role-row">
          <span class="role-badge mrwhite-badge">❓ Mr. White</span>
          <button class="btn ${S.mrWhite?'btn-primary':'btn-secondary'} btn-sm" id="mw">${S.mrWhite?'ON':'OFF'}</button>
        </div>
      </div>
      <hr class="divider"/>
      <button class="btn btn-success" id="start">Start Game →</button>
      <p id="err" style="color:var(--danger);font-size:.85rem;text-align:center;margin-top:8px;min-height:18px"></p>`;
    drawList();
    updateBtn();
    card.querySelector('#add').onclick = addP;
    card.querySelector('#ni').addEventListener('keydown',e=>{ if(e.key==='Enter') addP(); });
    card.querySelector('#um').onclick = ()=>{ if(S.numUndercover>1){S.numUndercover--;draw();} };
    card.querySelector('#up').onclick = ()=>{ if(S.numUndercover<3){S.numUndercover++;draw();} };
    card.querySelector('#mw').onclick = ()=>{ S.mrWhite=!S.mrWhite;draw(); };
    card.querySelector('#start').onclick = tryStart;
    setTimeout(()=>card.querySelector('#ni')?.focus(),50);
  }

  function drawList() {
    const list = card.querySelector('#pl'); list.innerHTML='';
    S.players.forEach((p,i)=>{
      const item=document.createElement('div'); item.className='player-item';
      item.innerHTML=`${mkAvatar(i)}<span class="player-name">${esc(p.name)}</span>`;
      const rm=document.createElement('button'); rm.className='remove-btn'; rm.innerHTML='&times;';
      rm.onclick=()=>{ S.players.splice(i,1); draw(); };
      item.appendChild(rm); list.appendChild(item);
    });
  }

  function addP() {
    const inp=card.querySelector('#ni'), val=inp.value.trim();
    if(!val||S.players.length>=10) return;
    if(S.players.some(p=>p.name.toLowerCase()===val.toLowerCase())){
      inp.style.borderColor='var(--danger)'; setTimeout(()=>{inp.style.borderColor='';},1000); return;
    }
    S.players.push({name:val,role:null,alive:true,score:0});
    inp.value=''; inp.focus(); draw();
  }

  function validate() {
    if(S.players.length<3) return 'Need at least 3 players.';
    const extra=S.numUndercover+(S.mrWhite?1:0);
    if(extra>=S.players.length-1) return 'Too many special roles for this player count.';
    return '';
  }

  function updateBtn() {
    const btn=card.querySelector('#start'); if(!btn) return;
    const ok=validate()==='';
    btn.disabled=!ok; btn.style.opacity=ok?'1':'0.5'; btn.style.cursor=ok?'pointer':'not-allowed';
  }

  function tryStart() {
    const err=validate();
    if(err){ card.querySelector('#err').textContent=err; return; }
    S.players.forEach(p=>{ p.score=0; p.alive=true; });
    go('category');
  }

  draw();
}

// ── Category ─────────────────────────────────────────────────────────────────
function rCategory() {
  const cats=Object.keys(WORD_BANK);
  set(`<div class="card">
    <h2>Choose a Category</h2>
    <p class="subtitle">Pick the category for this round.</p>
    <div class="category-grid" id="cg"></div>
    <button class="btn btn-secondary" id="rnd" style="margin-top:8px">🎲 Random</button>
  </div>`);
  const grid=q('#cg');
  cats.forEach(cat=>{
    const b=document.createElement('button'); b.className='cat-btn'; b.textContent=cat;
    b.onclick=()=>startRound(cat);
    grid.appendChild(b);
  });
  q('#rnd').onclick=()=>startRound(pick(cats));
}

// ── Start round ───────────────────────────────────────────────────────────────
function startRound(cat) {
  S.category=cat;
  const pair=pick(WORD_BANK[cat]);
  S.civilianWord=pair[0]; S.undercoverWord=pair[1];

  // assign roles
  const idxs=shuffle(S.players.map((_,i)=>i));
  S.players.forEach(p=>{ p.role=CIVILIAN; p.alive=true; });
  for(let i=0;i<S.numUndercover;i++) S.players[idxs[i]].role=UNDERCOVER;
  if(S.mrWhite) S.players[idxs[S.numUndercover]].role=MR_WHITE;

  S.peekIndex=0; S._peekRevealed=false;
  S.hintOrder=shuffle(S.players.map((_,i)=>i));
  S.hintStep=0; S.hints=[]; S._hintRevealed=false;
  S.voteStep=0; S.votes=[]; S._voteRevealed=false;
  S.voteOrder=[];
  S.eliminated=null; S.guessOptions=[]; S.guessChosen=null; S.guessResult=null;
  go('peek');
}

// ── Peek ──────────────────────────────────────────────────────────────────────
function rPeek() {
  const idx=S.peekIndex, p=S.players[idx], total=S.players.length;

  if(!S._peekRevealed) {
    set(`<div class="card peek-card">
      <div class="section-label">Player ${idx+1} of ${total}</div>
      <div class="player-name-large">${esc(p.name)}</div>
      <p class="pass-instruction">Pass the phone to <strong>${esc(p.name)}</strong>, then tap below.</p>
      <button class="reveal-btn" id="rev">👀 Reveal My Role</button>
    </div>`);
    q('#rev').onclick=()=>{ S._peekRevealed=true; render(); };
    return;
  }

  let icon,cls,title,body;
  if(p.role===CIVILIAN){
    icon='👤';cls='in-loop';title='You are a Civilian';
    body=`<p class="role-hint">Your word is:</p><div class="role-word">${esc(S.civilianWord)}</div>`;
  } else if(p.role===UNDERCOVER){
    icon='🕵️';cls='out-loop';title='You are Undercover!';
    body=`<p class="role-hint">Your word is:</p><div class="role-word" style="background:linear-gradient(135deg,var(--danger),#ff9f43);-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text">${esc(S.undercoverWord)}</div><p class="role-hint" style="font-size:.8rem;margin-top:4px">Civilians have a different word — blend in!</p>`;
  } else {
    icon='❓';cls='out-loop';title='You are Mr. White!';
    body=`<p class="role-hint">You have <strong>no word</strong>.<br>Listen carefully and bluff!</p>`;
  }

  set(`<div class="card peek-card">
    <div class="role-reveal">
      <span class="role-icon">${icon}</span>
      <div class="role-title ${cls}">${title}</div>
      ${body}
      <button class="btn btn-primary" style="margin-top:20px" id="gi">Got it — I won't show anyone!</button>
    </div>
  </div>`);
  q('#gi').onclick=()=>{
    S._peekRevealed=false; S.peekIndex++;
    if(S.peekIndex>=total) go('hint'); else render();
  };
}

// ── Hint ──────────────────────────────────────────────────────────────────────
function rHint() {
  const step=S.hintStep, order=S.hintOrder;
  if(step>=order.length){ go('hintsummary'); return; }
  const pi=order[step], p=S.players[pi];
  const pct=step/order.length*100;

  if(!S._hintRevealed){
    set(`<div class="card">
      <div class="round-badge">Hints ${step+1} / ${order.length}</div>
      <div class="progress-bar-wrap"><div class="progress-bar-fill" style="width:${pct}%"></div></div>
      <div class="hint-player-name">${esc(p.name)}</div>
      <p class="hint-prompt">Pass the phone to <strong>${esc(p.name)}</strong>.</p>
      <button class="btn btn-primary" id="rdy">I'm Ready to Give My Hint</button>
    </div>`);
    q('#rdy').onclick=()=>{ S._hintRevealed=true; render(); };
    return;
  }

  set(`<div class="card">
    <div class="round-badge">Hints ${step+1} / ${order.length}</div>
    <div class="progress-bar-wrap"><div class="progress-bar-fill" style="width:${pct}%"></div></div>
    <div class="hint-player-name">${esc(p.name)}</div>
    <p class="hint-prompt">Give one word related to your word.<br><small style="color:var(--text-muted)">One word only!</small></p>
    <div class="hint-input-wrapper">
      <input type="text" id="hi" placeholder="Your one-word hint…" maxlength="30" autocomplete="off"/>
      <button class="btn btn-primary" id="sh">Submit Hint</button>
    </div>
  </div>`);
  const inp=q('#hi'); inp.focus();
  function sub(){
    const val=inp.value.trim().split(/\s+/)[0]; if(!val) return;
    S.hints.push({playerIndex:pi,text:val}); S._hintRevealed=false; S.hintStep++; render();
  }
  q('#sh').onclick=sub; inp.addEventListener('keydown',e=>{ if(e.key==='Enter') sub(); });
}

// ── Hint summary ──────────────────────────────────────────────────────────────
function rHintSummary() {
  const rows=S.hints.map(({playerIndex:pi,text})=>`
    <div class="hint-row">
      <div class="hint-avatar" style="background:${ac(pi)};color:#fff">${esc(ini(S.players[pi].name))}</div>
      <span class="hint-player">${esc(S.players[pi].name)}</span>
      <span class="hint-word">${esc(text)}</span>
    </div>`).join('');
  set(`<div class="card">
    <h2>All Hints</h2>
    <p class="subtitle">Discuss — who seems Undercover?</p>
    <div class="hints-list">${rows}</div>
    <div class="info-box">Talk it over, then vote to eliminate someone.</div>
    <button class="btn btn-primary" id="gv">Vote to Eliminate →</button>
  </div>`);
  q('#gv').onclick=()=>{
    S.voteOrder=shuffle(S.players.map((_,i)=>i).filter(i=>S.players[i].alive));
    S.voteStep=0; S.votes=[]; S._voteRevealed=false;
    go('vote');
  };
}

// ── Vote ──────────────────────────────────────────────────────────────────────
function rVote() {
  const alive=S.players.map((p,i)=>({...p,i})).filter(p=>p.alive);
  const step=S.voteStep;

  if(step>=alive.length){
    // tally
    const tally={}; alive.forEach(p=>{tally[p.i]=0;});
    S.votes.forEach(v=>{ if(v!=null&&tally[v]!==undefined) tally[v]++; });
    const maxV=Math.max(...Object.values(tally));
    const tied=Object.entries(tally).filter(([,v])=>v===maxV).map(([k])=>Number(k));
    S.eliminated=tied.length===1?tied[0]:pick(tied);
    go('eliminate'); return;
  }

  const voter=alive[step];

  if(!S._voteRevealed){
    set(`<div class="card">
      <div class="round-badge">Vote ${step+1} / ${alive.length}</div>
      <div class="hint-player-name">${esc(voter.name)}</div>
      <p class="hint-prompt">Pass the phone to <strong>${esc(voter.name)}</strong> to vote.</p>
      <button class="btn btn-primary" id="rdy">I'm Ready to Vote</button>
    </div>`);
    q('#rdy').onclick=()=>{ S._voteRevealed=true; render(); };
    return;
  }

  let selected=null;
  const opts=alive.filter(p=>p.i!==voter.i).map(p=>`
    <div class="vote-option" data-idx="${p.i}">
      ${mkAvatar(p.i)}
      <span class="player-name">${esc(p.name)}</span>
      <div class="checkmark"></div>
    </div>`).join('');

  set(`<div class="card">
    <div class="round-badge">Vote ${step+1} / ${alive.length}</div>
    <div class="hint-player-name">${esc(voter.name)}</div>
    <p class="hint-prompt">Who do you want to eliminate?</p>
    <div class="vote-list">${opts}</div>
    <button class="btn btn-primary" id="cast" disabled style="opacity:.5;cursor:not-allowed">Cast Vote</button>
  </div>`);

  app.querySelectorAll('.vote-option').forEach(opt=>{
    opt.onclick=()=>{
      selected=Number(opt.dataset.idx);
      app.querySelectorAll('.vote-option').forEach(o=>o.classList.remove('selected'));
      opt.classList.add('selected');
      const btn=q('#cast'); btn.disabled=false; btn.style.opacity='1'; btn.style.cursor='pointer';
    };
  });
  q('#cast').onclick=()=>{
    if(selected===null) return;
    S.votes.push(selected); S._voteRevealed=false; S.voteStep++; render();
  };
}

// ── Eliminate ─────────────────────────────────────────────────────────────────
function rEliminate() {
  const ei=S.eliminated, ep=S.players[ei];
  const isSpecial=ep.role===UNDERCOVER||ep.role===MR_WHITE;

  // tally for display
  const alive=S.players.map((p,i)=>({...p,i})).filter(p=>p.alive);
  const tally={}; alive.forEach(p=>{tally[p.i]=0;});
  S.votes.forEach(v=>{ if(tally[v]!==undefined) tally[v]++; });
  const maxV=Math.max(...Object.values(tally),1);

  const rows=alive.map(p=>`
    <div class="vote-result-row ${p.i===ei?'out-player':''}">
      ${mkAvatar(p.i)}
      <span style="min-width:70px;font-weight:600;font-size:.88rem">${esc(p.name)}</span>
      <div class="vote-bar-wrap"><div class="vote-bar-fill" style="width:${((tally[p.i]||0)/maxV*100)}%"></div></div>
      <span class="vote-count">${tally[p.i]||0}</span>
    </div>`).join('');

  set(`<div class="card">
    <h2>Vote Results</h2>
    <div class="vote-result-list">${rows}</div>
    <div class="info-box eliminated-info"><strong>${esc(ep.name)}</strong> is eliminated!</div>
    <button class="btn btn-primary" id="rev">Reveal ${esc(ep.name)}'s Role</button>
  </div>`);

  q('#rev').onclick=()=>{
    const roleLabel = ep.role===CIVILIAN?'a Civilian 😇':ep.role===UNDERCOVER?'Undercover 🕵️':'Mr. White ❓';
    const roleIcon  = ep.role===CIVILIAN?'😇':ep.role===UNDERCOVER?'🕵️':'❓';
    const roleCls   = ep.role===CIVILIAN?'in-loop':'out-loop';
    const roleTitle = ep.role===CIVILIAN?'Innocent!':ep.role===UNDERCOVER?'Undercover caught!':'Mr. White caught!';

    set(`<div class="card">
      <div class="result-header">
        <span class="result-icon">${roleIcon}</span>
        <div class="result-title ${roleCls}">${roleTitle}</div>
        <div class="result-subtitle">${esc(ep.name)} was ${roleLabel}.</div>
      </div>
      ${isSpecial
        ? `<div class="info-box"><strong>${esc(ep.name)}</strong>, you get one last chance — can you guess the Civilians' word?</div>
           <button class="btn btn-primary" id="gg">Try to Guess the Word</button>`
        : `<div class="word-box"><div class="label">The Civilian word was</div><div class="secret-word">${esc(S.civilianWord)}</div></div>
           <button class="btn btn-success" id="cont">Continue</button>`}
    </div>`);

    if(isSpecial){ q('#gg').onclick=()=>go('guess'); }
    else{ q('#cont').onclick=afterElim; }
  };
}

// ── Guess (4 options) ─────────────────────────────────────────────────────────
function rGuess() {
  if(!S.guessOptions.length){
    const correct=S.civilianWord;
    const pool=WORD_BANK[S.category].map(p=>p[0]).filter(w=>w!==correct);
    S.guessOptions=shuffle([correct,...shuffle(pool).slice(0,3)]);
  }
  const ei=S.eliminated, ep=S.players[ei];
  const done=S.guessChosen!==null;

  const opts=S.guessOptions.map((w,i)=>{
    let cls='';
    if(done){
      if(i===S.guessChosen) cls=S.guessResult==='correct'?'correct':'wrong';
      else if(w===S.civilianWord) cls='correct';
    }
    return `<button class="guess-option ${cls}" data-idx="${i}" ${done?'disabled':''}>${esc(w)}</button>`;
  }).join('');

  set(`<div class="card">
    <div class="round-badge">Last Chance</div>
    <div class="hint-player-name">${esc(ep.name)}</div>
    <p class="hint-prompt">What do you think the Civilians' word was?<br><small style="color:var(--text-muted)">Pick one of the 4 options.</small></p>
    <div class="guess-grid">${opts}</div>
    ${done?`
      <div class="info-box ${S.guessResult==='correct'?'info-success':'info-danger'}" style="margin-top:16px">
        ${S.guessResult==='correct'
          ?`✅ Correct! <strong>${esc(ep.name)}</strong> guessed it — the word was <strong>${esc(S.civilianWord)}</strong>!`
          :`❌ Wrong! The word was <strong>${esc(S.civilianWord)}</strong>.`}
      </div>
      <button class="btn btn-primary" id="ag" style="margin-top:12px">Continue</button>`:''}
  </div>`);

  if(!done){
    app.querySelectorAll('.guess-option').forEach(btn=>{
      btn.onclick=()=>{
        const idx=Number(btn.dataset.idx);
        S.guessChosen=idx;
        S.guessResult=S.guessOptions[idx]===S.civilianWord?'correct':'wrong';
        render();
      };
    });
  } else {
    q('#ag').onclick=afterElim;
  }
}

// ── After elimination ─────────────────────────────────────────────────────────
function afterElim() {
  const ei=S.eliminated, ep=S.players[ei];
  ep.alive=false;

  if(ep.role===MR_WHITE&&S.guessResult==='correct'){ ep.score+=3; endGame('mrwhite',ep); return; }
  if(ep.role===UNDERCOVER&&S.guessResult==='correct') ep.score+=1;

  const civAlive=aliveOf(CIVILIAN), badAlive=aliveOf(UNDERCOVER)+aliveOf(MR_WHITE);
  if(badAlive===0){ S.players.filter(p=>p.role===CIVILIAN).forEach(p=>{p.score+=2;}); endGame('civilians',null); return; }
  if(badAlive>=civAlive){ S.players.filter(p=>p.alive&&(p.role===UNDERCOVER||p.role===MR_WHITE)).forEach(p=>{p.score+=3;}); endGame('undercover',null); return; }

  // continue — new hint round
  S.hintOrder=shuffle(S.players.map((_,i)=>i).filter(i=>S.players[i].alive));
  S.hintStep=0; S.hints=[]; S._hintRevealed=false;
  S.voteStep=0; S.votes=[]; S._voteRevealed=false;
  S.eliminated=null; S.guessOptions=[]; S.guessChosen=null; S.guessResult=null;
  go('hint');
}

function endGame(winner,mvp){ S._winner=winner; S._mvp=mvp; go('gameover'); }

// ── Game Over ─────────────────────────────────────────────────────────────────
function rGameOver() {
  const w=S._winner, mvp=S._mvp;
  const icon=w==='civilians'?'🎉':w==='undercover'?'🕵️':'❓';
  const title=w==='civilians'?'Civilians Win!':w==='undercover'?'Undercover Wins!':'Mr. White Wins!';
  const sub=w==='civilians'?'All imposters eliminated.':w==='undercover'?'The imposters outnumbered the civilians.':`${esc(mvp.name)} correctly guessed the word!`;

  const sorted=[...S.players].sort((a,b)=>b.score-a.score);
  const rows=sorted.map((p,rank)=>{
    const oi=S.players.indexOf(p);
    const medal=['🏆','🥈','🥉'][rank]||(rank+1+'.');
    const pill=p.role===CIVILIAN?'civilian':p.role===UNDERCOVER?'undercover':'mrwhite';
    const pillLabel=p.role===CIVILIAN?'👤 Civilian':p.role===UNDERCOVER?'🕵️ Undercover':'❓ Mr. White';
    return `<div class="score-row">
      <span style="font-size:1.1rem">${medal}</span>
      ${mkAvatar(oi)}
      <span style="flex:1;font-weight:600">${esc(p.name)}</span>
      <span class="role-pill ${pill}">${pillLabel}</span>
      <span class="score-num">${p.score}</span>
    </div>`;
  }).join('');

  set(`<div class="card">
    <div class="result-header">
      <span class="result-icon">${icon}</span>
      <div class="result-title">${title}</div>
      <div class="result-subtitle">${sub}</div>
    </div>
    <div class="word-box">
      <div class="label">The Words Were</div>
      <div style="display:flex;justify-content:center;gap:24px;margin-top:8px">
        <div><div class="label">Civilian</div><div class="secret-word" style="font-size:1.3rem">${esc(S.civilianWord)}</div></div>
        <div style="color:var(--text-muted);font-size:1.5rem;align-self:center">vs</div>
        <div><div class="label">Undercover</div><div class="secret-word" style="font-size:1.3rem;background:linear-gradient(135deg,var(--danger),#ff9f43);-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text">${esc(S.undercoverWord)}</div></div>
      </div>
    </div>
    <div class="section-label" style="margin-top:16px">Scores</div>
    <div class="scoreboard">${rows}</div>
    <div class="btn-group">
      <button class="btn btn-primary" id="again">Play Again (Same Players)</button>
      <button class="btn btn-secondary" id="newgame">New Game</button>
    </div>
  </div>`);

  q('#again').onclick=()=>{
    S.players.forEach(p=>{ p.score=0; p.alive=true; });
    S._winner=null; S._mvp=null;
    go('category');
  };
  q('#newgame').onclick=()=>{ resetState(); render(); };
}

// ── Micro-helpers ─────────────────────────────────────────────────────────────
function set(html) {
  const s=document.createElement('div'); s.className='screen';
  s.innerHTML=html; app.appendChild(s);
}
function q(sel){ return app.querySelector(sel); }
function go(screen){ S.screen=screen; render(); }

render();
