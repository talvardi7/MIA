'use strict';

// ── Word Bank ──────────────────────────────────────────────────────────────
const WORD_BANK = {
  'Food & Drink': [
    'Pizza','Sushi','Tacos','Coffee','Ice Cream','Burger','Pasta','Chocolate',
    'Sandwich','Donut','Popcorn','Ramen','Burrito','Pancake','Smoothie',
  ],
  'Animals': [
    'Elephant','Penguin','Tiger','Dolphin','Giraffe','Octopus','Eagle',
    'Kangaroo','Panda','Shark','Flamingo','Chameleon','Sloth','Wolf','Peacock',
  ],
  'Places': [
    'Beach','Museum','Airport','Hospital','Library','Stadium','Restaurant',
    'Casino','School','Prison','Gym','Cinema','Zoo','Carnival','Subway',
  ],
  'Objects': [
    'Guitar','Telescope','Umbrella','Camera','Bicycle','Piano','Mirror',
    'Clock','Compass','Candle','Backpack','Microscope','Surfboard','Magnet','Lantern',
  ],
  'Activities': [
    'Yoga','Dancing','Cooking','Surfing','Knitting','Painting','Hiking',
    'Karaoke','Gardening','Meditating','Skateboarding','Rock Climbing','Archery','Juggling','Scuba Diving',
  ],
  'Pop Culture': [
    'Batman','Titanic','Netflix','Friends','Matrix','Avengers','Disney',
    'TikTok','Minecraft','Harry Potter','Emoji','Selfie','Podcast','Meme','Instagram',
  ],
};

const AVATAR_COLORS = [
  '#6c63ff','#ff6b9d','#2ed573','#ffa502','#1e90ff',
  '#ff4757','#eccc68','#a29bfe','#fd79a8','#00cec9',
];

// ── State ──────────────────────────────────────────────────────────────────
const state = {
  screen: 'welcome',   // welcome | rules | setup | peek | hint | vote | result | scoreboard
  players: [],         // [{ name, score }]
  round: 0,
  totalRounds: 3,
  currentWord: '',
  currentCategory: '',
  outPlayerIndex: -1,
  peekIndex: 0,        // which player is currently peeking
  hintsPhase: {
    currentIndex: 0,
    hints: [],         // [{ playerIndex, hint }]
    revealed: false,   // whether role was shown to current player
  },
  votePhase: {
    currentVoterIndex: 0,
    votes: [],         // indexed by playerIndex → voted-for playerIndex
    revealed: false,
  },
  guessPhase: {
    guess: '',
    submitted: false,
    correct: false,
  },
};

// ── Utilities ──────────────────────────────────────────────────────────────
function pickRandom(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function avatarColor(i) {
  return AVATAR_COLORS[i % AVATAR_COLORS.length];
}

function initials(name) {
  return name.trim().split(/\s+/).map(w => w[0]).join('').toUpperCase().slice(0, 2);
}

function avatarEl(playerIndex, size = 36) {
  const p = state.players[playerIndex];
  const div = document.createElement('div');
  div.className = 'player-avatar';
  div.style.cssText = `width:${size}px;height:${size}px;background:${avatarColor(playerIndex)};color:#fff`;
  div.textContent = initials(p.name);
  return div;
}

// ── Render ──────────────────────────────────────────────────────────────────
const app = document.getElementById('app');

function render() {
  app.innerHTML = '';
  const screens = {
    welcome:    renderWelcome,
    rules:      renderRules,
    setup:      renderSetup,
    peek:       renderPeek,
    hint:       renderHint,
    hintsummary:renderHintSummary,
    vote:       renderVote,
    result:     renderResult,
    scoreboard: renderScoreboard,
  };
  const fn = screens[state.screen];
  if (fn) fn();
}

// ── Welcome ────────────────────────────────────────────────────────────────
function renderWelcome() {
  const screen = document.createElement('div');
  screen.className = 'screen';
  screen.innerHTML = `
    <div class="logo">
      <div class="logo-icon">&#x1F4AD;</div>
      <h1>Out of the Loop</h1>
      <p>The social bluffing party game</p>
    </div>
    <div class="card">
      <div class="btn-group">
        <button class="btn btn-primary" id="btn-play">Play Game</button>
        <button class="btn btn-ghost" id="btn-rules">How to Play</button>
      </div>
    </div>
  `;
  app.appendChild(screen);
  screen.querySelector('#btn-play').onclick = () => { state.screen = 'setup'; render(); };
  screen.querySelector('#btn-rules').onclick = () => { state.screen = 'rules'; render(); };
}

// ── Rules ──────────────────────────────────────────────────────────────────
function renderRules() {
  const screen = document.createElement('div');
  screen.className = 'screen';
  screen.innerHTML = `
    <div class="card">
      <h2>How to Play</h2>
      <p class="subtitle">Out of the Loop is a social bluffing game for 3–10 players.</p>
      <ul class="rules-list">
        <li><span class="rule-num">1</span>A secret word is chosen. All players secretly peek at their role — most players see the word, but <strong>one player</strong> is "Out of the Loop" and sees nothing.</li>
        <li><span class="rule-num">2</span>Each player takes a turn giving a <strong>one-word hint</strong> related to the secret word. The out-of-the-loop player must bluff!</li>
        <li><span class="rule-num">3</span>After all hints, players <strong>discuss</strong> who seems suspicious.</li>
        <li><span class="rule-num">4</span>Everyone <strong>votes</strong> on who they think is out of the loop.</li>
        <li><span class="rule-num">5</span>If the group catches the out-of-the-loop player, the <strong>group wins 2 points</strong>. But if the out-of-the-loop player can <strong>correctly guess the secret word</strong>, they win 1 point back!</li>
        <li><span class="rule-num">6</span>If the group votes wrong, the <strong>out-of-the-loop player wins 3 points</strong>.</li>
      </ul>
      <button class="btn btn-primary" id="btn-back">Got It!</button>
    </div>
  `;
  app.appendChild(screen);
  screen.querySelector('#btn-back').onclick = () => { state.screen = 'welcome'; render(); };
}

// ── Setup ──────────────────────────────────────────────────────────────────
function renderSetup() {
  const screen = document.createElement('div');
  screen.className = 'screen';

  const card = document.createElement('div');
  card.className = 'card';
  card.innerHTML = `
    <h2>Players</h2>
    <p class="subtitle">Add 3–10 players. Pass the device around!</p>
    <div class="player-list" id="player-list"></div>
    <div class="input-group">
      <input type="text" id="name-input" placeholder="Enter player name" maxlength="20" />
      <button class="btn btn-primary btn-sm" id="btn-add">Add</button>
    </div>
    <hr class="divider" />
    <div class="section-label">Rounds</div>
    <div style="display:flex;gap:8px;margin-bottom:20px">
      ${[1,2,3,5].map(n => `<button class="btn btn-${n===state.totalRounds?'primary':'secondary'} btn-sm round-sel" data-n="${n}">${n}</button>`).join('')}
    </div>
    <button class="btn btn-success" id="btn-start" ${state.players.length < 3 ? 'disabled style="opacity:.5;cursor:not-allowed"' : ''}>Start Game</button>
  `;
  screen.appendChild(card);
  app.appendChild(screen);

  refreshPlayerList();

  const nameInput = card.querySelector('#name-input');
  card.querySelector('#btn-add').onclick = addPlayer;
  nameInput.addEventListener('keydown', e => { if (e.key === 'Enter') addPlayer(); });
  nameInput.focus();

  card.querySelectorAll('.round-sel').forEach(btn => {
    btn.onclick = () => {
      state.totalRounds = Number(btn.dataset.n);
      card.querySelectorAll('.round-sel').forEach(b => {
        b.className = `btn btn-${b === btn ? 'primary' : 'secondary'} btn-sm round-sel`;
      });
    };
  });

  card.querySelector('#btn-start').onclick = startGame;

  function refreshPlayerList() {
    const list = card.querySelector('#player-list');
    list.innerHTML = '';
    state.players.forEach((p, i) => {
      const item = document.createElement('div');
      item.className = 'player-item';
      const av = avatarEl(i);
      item.appendChild(av);
      const nameEl = document.createElement('span');
      nameEl.className = 'player-name';
      nameEl.textContent = p.name;
      item.appendChild(nameEl);
      const removeBtn = document.createElement('button');
      removeBtn.className = 'remove-btn';
      removeBtn.innerHTML = '&times;';
      removeBtn.onclick = () => {
        state.players.splice(i, 1);
        refreshPlayerList();
        updateStartBtn();
      };
      item.appendChild(removeBtn);
      list.appendChild(item);
    });
  }

  function addPlayer() {
    const val = nameInput.value.trim();
    if (!val) return;
    if (state.players.length >= 10) return;
    if (state.players.some(p => p.name.toLowerCase() === val.toLowerCase())) {
      nameInput.style.borderColor = 'var(--danger)';
      setTimeout(() => { nameInput.style.borderColor = ''; }, 1200);
      return;
    }
    state.players.push({ name: val, score: 0 });
    nameInput.value = '';
    nameInput.focus();
    refreshPlayerList();
    updateStartBtn();
  }

  function updateStartBtn() {
    const btn = card.querySelector('#btn-start');
    const ok = state.players.length >= 3;
    btn.disabled = !ok;
    btn.style.opacity = ok ? '1' : '0.5';
    btn.style.cursor = ok ? 'pointer' : 'not-allowed';
  }
}

// ── Start Game / New Round ─────────────────────────────────────────────────
function startGame() {
  state.round = 1;
  state.players.forEach(p => { p.score = 0; });
  startRound();
}

function startRound() {
  // Pick word & out-player
  const cats = Object.keys(WORD_BANK);
  state.currentCategory = pickRandom(cats);
  state.currentWord = pickRandom(WORD_BANK[state.currentCategory]);
  state.outPlayerIndex = Math.floor(Math.random() * state.players.length);

  state.peekIndex = 0;
  state.hintsPhase = { currentIndex: 0, hints: [], revealed: false };
  state.votePhase = { currentVoterIndex: 0, votes: new Array(state.players.length).fill(-1), revealed: false };
  state.guessPhase = { guess: '', submitted: false, correct: false };

  state.screen = 'peek';
  render();
}

// ── Peek Phase ─────────────────────────────────────────────────────────────
function renderPeek() {
  // Cover: ask player to take the phone
  const isOut = state.peekIndex === state.outPlayerIndex;
  const player = state.players[state.peekIndex];
  const total = state.players.length;
  const current = state.peekIndex;

  const screen = document.createElement('div');
  screen.className = 'screen';

  if (!state._peekRevealed) {
    // Pre-reveal: pass phone screen
    const card = document.createElement('div');
    card.className = 'card peek-card';
    card.innerHTML = `
      <div class="section-label">Round ${state.round} of ${state.totalRounds} &mdash; Player ${current + 1} of ${total}</div>
      <div class="player-name-large">${escHtml(player.name)}</div>
      <p class="pass-instruction">Pass the phone to this player, then tap the button below.</p>
      <button class="reveal-btn" id="btn-reveal">&#x1F440; Reveal My Role</button>
    `;
    screen.appendChild(card);
    app.appendChild(screen);
    screen.querySelector('#btn-reveal').onclick = () => {
      state._peekRevealed = true;
      render();
    };
  } else {
    // Role revealed
    const card = document.createElement('div');
    card.className = 'card peek-card';

    if (isOut) {
      card.innerHTML = `
        <div class="role-reveal">
          <span class="role-icon">&#x1F62C;</span>
          <div class="role-title out-loop">You're OUT of the Loop!</div>
          <p class="role-hint">You do NOT know the secret word.<br>Listen to others' hints and try to blend in!</p>
          <button class="btn btn-primary" id="btn-got-it">Got it &mdash; I won't peek!</button>
        </div>
      `;
    } else {
      card.innerHTML = `
        <div class="role-reveal">
          <span class="role-icon">&#x1F60E;</span>
          <div class="role-title in-loop">You're IN the Loop!</div>
          <p class="role-hint">The secret word is:</p>
          <div class="role-word">${escHtml(state.currentWord)}</div>
          <span class="category-badge">&#x1F3F7; ${escHtml(state.currentCategory)}</span>
          <br /><br />
          <button class="btn btn-primary" id="btn-got-it">Got it &mdash; I won't show anyone!</button>
        </div>
      `;
    }
    screen.appendChild(card);
    app.appendChild(screen);
    screen.querySelector('#btn-got-it').onclick = () => {
      state._peekRevealed = false;
      state.peekIndex++;
      if (state.peekIndex >= state.players.length) {
        state.screen = 'hint';
        state._peekRevealed = false;
      }
      render();
    };
  }
}

// ── Hint Phase ─────────────────────────────────────────────────────────────
function renderHint() {
  const phase = state.hintsPhase;
  const total = state.players.length;
  const ci = phase.currentIndex;
  const player = state.players[ci];
  const progress = ci / total;

  const screen = document.createElement('div');
  screen.className = 'screen';
  const card = document.createElement('div');
  card.className = 'card';

  if (!phase.revealed) {
    // Ask player to take phone, show no hint yet
    card.innerHTML = `
      <div class="round-badge">Round ${state.round} of ${state.totalRounds}</div>
      <div class="progress-bar-wrap"><div class="progress-bar-fill" style="width:${progress * 100}%"></div></div>
      <div class="section-label">Hint Phase &mdash; ${ci + 1} of ${total}</div>
      <div class="hint-player-name">${escHtml(player.name)}</div>
      <p class="hint-prompt">Pass the phone to this player.</p>
      <button class="btn btn-primary" id="btn-ready">I'm Ready to Give My Hint</button>
    `;
    screen.appendChild(card);
    app.appendChild(screen);
    screen.querySelector('#btn-ready').onclick = () => {
      phase.revealed = true;
      render();
    };
  } else {
    // Player types their hint
    card.innerHTML = `
      <div class="round-badge">Round ${state.round} of ${state.totalRounds}</div>
      <div class="progress-bar-wrap"><div class="progress-bar-fill" style="width:${progress * 100}%"></div></div>
      <div class="section-label">Hint Phase &mdash; ${ci + 1} of ${total}</div>
      <div class="hint-player-name">${escHtml(player.name)}</div>
      <p class="hint-prompt">Give one word related to the secret word.<br><small style="color:var(--text-muted)">No phrases — one word only!</small></p>
      <div class="hint-input-wrapper">
        <input type="text" id="hint-input" placeholder="Your one-word hint..." maxlength="30" autocomplete="off" />
        <button class="btn btn-primary" id="btn-submit-hint">Submit Hint</button>
      </div>
    `;
    screen.appendChild(card);
    app.appendChild(screen);

    const hintInput = screen.querySelector('#hint-input');
    hintInput.focus();

    screen.querySelector('#btn-submit-hint').onclick = submitHint;
    hintInput.addEventListener('keydown', e => { if (e.key === 'Enter') submitHint(); });

    function submitHint() {
      const val = hintInput.value.trim().split(/\s+/)[0]; // one word only
      if (!val) return;
      phase.hints.push({ playerIndex: ci, hint: val });
      phase.revealed = false;
      phase.currentIndex++;
      if (phase.currentIndex >= total) {
        state.screen = 'hintsummary';
      }
      render();
    }
  }
}

// ── Hint Summary (all hints visible, discussion time) ─────────────────────
function renderHintSummary() {
  const screen = document.createElement('div');
  screen.className = 'screen';
  const card = document.createElement('div');
  card.className = 'card';

  const listHTML = state.hintsPhase.hints.map(({ playerIndex, hint }) => `
    <div class="hint-row">
      <div class="hint-avatar" style="background:${avatarColor(playerIndex)};color:#fff">${escHtml(initials(state.players[playerIndex].name))}</div>
      <span class="hint-player">${escHtml(state.players[playerIndex].name)}</span>
      <span class="hint-word">${escHtml(hint)}</span>
    </div>
  `).join('');

  card.innerHTML = `
    <div class="round-badge">Round ${state.round} of ${state.totalRounds}</div>
    <h2>All Hints</h2>
    <p class="subtitle">Discuss! Who do you think is Out of the Loop?</p>
    <div class="hints-list">${listHTML}</div>
    <div class="info-box">Talk it out, then proceed to vote.</div>
    <button class="btn btn-primary" id="btn-vote">Proceed to Vote</button>
  `;
  screen.appendChild(card);
  app.appendChild(screen);
  screen.querySelector('#btn-vote').onclick = () => { state.screen = 'vote'; render(); };
}

// ── Vote Phase ─────────────────────────────────────────────────────────────
function renderVote() {
  const phase = state.votePhase;
  const total = state.players.length;
  const ci = phase.currentVoterIndex;

  if (ci >= total) {
    // All voted, go to results
    state.screen = 'result';
    render();
    return;
  }

  const voter = state.players[ci];
  const screen = document.createElement('div');
  screen.className = 'screen';
  const card = document.createElement('div');
  card.className = 'card';

  if (!phase.revealed) {
    card.innerHTML = `
      <div class="round-badge">Round ${state.round} of ${state.totalRounds}</div>
      <div class="section-label">Voting &mdash; ${ci + 1} of ${total}</div>
      <div class="hint-player-name">${escHtml(voter.name)}</div>
      <p class="hint-prompt">Pass the phone to this player to cast their vote.</p>
      <button class="btn btn-primary" id="btn-vote-ready">I'm Ready to Vote</button>
    `;
    screen.appendChild(card);
    app.appendChild(screen);
    screen.querySelector('#btn-vote-ready').onclick = () => {
      phase.revealed = true;
      render();
    };
    return;
  }

  // Vote options: everyone except self
  let selected = phase.votes[ci] !== -1 ? phase.votes[ci] : null;

  const optionsHTML = state.players.map((p, i) => {
    if (i === ci) return ''; // can't vote for yourself
    return `
      <div class="vote-option ${selected === i ? 'selected' : ''}" data-idx="${i}">
        <div class="player-avatar" style="width:36px;height:36px;background:${avatarColor(i)};color:#fff;border-radius:50%;display:flex;align-items:center;justify-content:center;font-weight:700;font-size:.85rem;flex-shrink:0">${escHtml(initials(p.name))}</div>
        <span class="player-name">${escHtml(p.name)}</span>
        <div class="checkmark"></div>
      </div>
    `;
  }).join('');

  card.innerHTML = `
    <div class="round-badge">Round ${state.round} of ${state.totalRounds}</div>
    <div class="section-label">Voting &mdash; ${ci + 1} of ${total}</div>
    <div class="hint-player-name">${escHtml(voter.name)}</div>
    <p class="hint-prompt">Who do you think is Out of the Loop?</p>
    <div class="vote-list" id="vote-list">${optionsHTML}</div>
    <button class="btn btn-primary" id="btn-cast" ${selected === null ? 'disabled style="opacity:.5;cursor:not-allowed"' : ''}>Cast Vote</button>
  `;
  screen.appendChild(card);
  app.appendChild(screen);

  // Selection logic
  screen.querySelectorAll('.vote-option').forEach(opt => {
    opt.onclick = () => {
      selected = Number(opt.dataset.idx);
      screen.querySelectorAll('.vote-option').forEach(o => o.classList.remove('selected'));
      opt.classList.add('selected');
      const castBtn = screen.querySelector('#btn-cast');
      castBtn.disabled = false;
      castBtn.style.opacity = '1';
      castBtn.style.cursor = 'pointer';
    };
  });

  screen.querySelector('#btn-cast').onclick = () => {
    if (selected === null) return;
    phase.votes[ci] = selected;
    phase.revealed = false;
    phase.currentVoterIndex++;
    if (phase.currentVoterIndex >= total) {
      state.screen = 'result';
    }
    render();
  };
}

// ── Result Phase ───────────────────────────────────────────────────────────
function renderResult() {
  const votes = state.votePhase.votes;
  const outIdx = state.outPlayerIndex;
  const total = state.players.length;

  // Tally votes
  const tally = new Array(total).fill(0);
  votes.forEach(v => { if (v >= 0) tally[v]++; });

  // Who got the most votes?
  const maxVotes = Math.max(...tally);
  const mostVoted = tally.map((v, i) => ({ i, v })).filter(x => x.v === maxVotes);
  const groupCaughtOut = mostVoted.some(x => x.i === outIdx);

  const screen = document.createElement('div');
  screen.className = 'screen';

  // Show vote results first
  const resultCard = document.createElement('div');
  resultCard.className = 'card';

  if (!state._resultPhase) {
    // Phase 1: Show vote tallies
    const maxV = Math.max(...tally, 1);
    const rowsHTML = state.players.map((p, i) => `
      <div class="vote-result-row ${i === outIdx ? 'out-player' : ''}">
        <div class="player-avatar" style="width:36px;height:36px;background:${avatarColor(i)};color:#fff;border-radius:50%;display:flex;align-items:center;justify-content:center;font-weight:700;font-size:.85rem;flex-shrink:0">${escHtml(initials(p.name))}</div>
        <span style="min-width:80px;font-weight:600;font-size:.9rem">${escHtml(p.name)}</span>
        <div class="vote-bar-wrap"><div class="vote-bar-fill" style="width:${(tally[i] / maxV * 100)}%"></div></div>
        <span class="vote-count">${tally[i]}</span>
      </div>
    `).join('');

    resultCard.innerHTML = `
      <div class="round-badge">Round ${state.round} of ${state.totalRounds}</div>
      <h2>Vote Results</h2>
      <p class="subtitle">Here's how everyone voted.</p>
      <div class="vote-result-list">${rowsHTML}</div>
      <button class="btn btn-primary" id="btn-reveal-result">Reveal Who Was Out of the Loop</button>
    `;
    screen.appendChild(resultCard);
    app.appendChild(screen);
    screen.querySelector('#btn-reveal-result').onclick = () => {
      state._resultPhase = 'reveal';
      render();
    };

  } else if (state._resultPhase === 'reveal') {
    // Phase 2: Reveal the out-of-the-loop player
    const outPlayer = state.players[outIdx];

    resultCard.innerHTML = `
      <div class="round-badge">Round ${state.round} of ${state.totalRounds}</div>
      <div class="result-header">
        <span class="result-icon">${groupCaughtOut ? '&#x1F575;' : '&#x1F92B;'}</span>
        <div class="result-title">${groupCaughtOut ? 'Caught!' : 'They got away!'}</div>
        <div class="result-subtitle">${escHtml(outPlayer.name)} was Out of the Loop!</div>
      </div>
      <div class="word-box">
        <div class="label">The Secret Word Was</div>
        <div class="secret-word">${escHtml(state.currentWord)}</div>
        <div style="margin-top:4px"><span class="category-badge">&#x1F3F7; ${escHtml(state.currentCategory)}</span></div>
      </div>
      ${groupCaughtOut
        ? `<div class="info-box"><strong>${escHtml(outPlayer.name)}</strong>, you were caught! But can you guess the secret word to steal a point?</div>
           <button class="btn btn-primary" id="btn-guess">Let ${escHtml(outPlayer.name)} Guess the Word</button>`
        : `<div class="info-box"><strong>${escHtml(outPlayer.name)}</strong> fooled everyone and wins <strong>3 points</strong>!</div>
           <button class="btn btn-success" id="btn-no-guess">Continue</button>`
      }
    `;
    screen.appendChild(resultCard);
    app.appendChild(screen);

    if (groupCaughtOut) {
      screen.querySelector('#btn-guess').onclick = () => {
        state._resultPhase = 'guess';
        render();
      };
    } else {
      // Out player wins — award 3 points
      state.players[outIdx].score += 3;
      screen.querySelector('#btn-no-guess').onclick = endRound;
    }

  } else if (state._resultPhase === 'guess') {
    // Phase 3: Out player guesses the word
    const outPlayer = state.players[outIdx];

    resultCard.innerHTML = `
      <div class="round-badge">Round ${state.round} of ${state.totalRounds}</div>
      <div class="section-label">Last Chance</div>
      <div class="hint-player-name">${escHtml(outPlayer.name)}</div>
      <p class="hint-prompt">You were caught! Guess the secret word to steal a point.</p>
      <div class="hint-input-wrapper">
        <input type="text" id="guess-input" placeholder="Your guess..." maxlength="40" autocomplete="off" />
        <button class="btn btn-primary" id="btn-submit-guess">Submit Guess</button>
      </div>
    `;
    screen.appendChild(resultCard);
    app.appendChild(screen);

    const guessInput = screen.querySelector('#guess-input');
    guessInput.focus();

    function submitGuess() {
      const val = guessInput.value.trim();
      if (!val) return;
      state.guessPhase.guess = val;
      state.guessPhase.submitted = true;
      const correct = val.toLowerCase() === state.currentWord.toLowerCase();
      state.guessPhase.correct = correct;
      state._resultPhase = 'guessresult';
      render();
    }

    screen.querySelector('#btn-submit-guess').onclick = submitGuess;
    guessInput.addEventListener('keydown', e => { if (e.key === 'Enter') submitGuess(); });

  } else if (state._resultPhase === 'guessresult') {
    const outPlayer = state.players[outIdx];
    const correct = state.guessPhase.correct;

    // Award points:
    // Group catches out player: group gets 2pts each (in-loop players)
    // If out player guesses correctly: out player gets 1 pt
    // Points to in-loop players
    state.players.forEach((p, i) => {
      if (i !== outIdx) p.score += 2;
    });
    if (correct) {
      outPlayer.score += 1;
    }

    resultCard.innerHTML = `
      <div class="round-badge">Round ${state.round} of ${state.totalRounds}</div>
      <div class="result-header">
        <span class="result-icon">${correct ? '&#x1F389;' : '&#x1F62D;'}</span>
        <div class="result-title">${correct ? 'Correct guess!' : 'Wrong guess!'}</div>
        <div class="result-subtitle">${correct
          ? `${escHtml(outPlayer.name)} guessed it! +1 point.`
          : `The word was "${escHtml(state.currentWord)}". No bonus point.`
        }</div>
      </div>
      <div class="word-box">
        <div class="label">The Secret Word Was</div>
        <div class="secret-word">${escHtml(state.currentWord)}</div>
      </div>
      <div class="info-box">In-loop players each get <strong>2 points</strong>${correct ? `. ${escHtml(outPlayer.name)} gets <strong>1 point</strong> for the correct guess.` : '.'}</div>
      <button class="btn btn-primary" id="btn-continue">Continue</button>
    `;
    screen.appendChild(resultCard);
    app.appendChild(screen);
    screen.querySelector('#btn-continue').onclick = endRound;
  }
}

function endRound() {
  state._resultPhase = null;
  state._peekRevealed = false;
  if (state.round >= state.totalRounds) {
    state.screen = 'scoreboard';
  } else {
    state.round++;
    startRound();
    return;
  }
  render();
}

// ── Scoreboard ─────────────────────────────────────────────────────────────
function renderScoreboard() {
  const sorted = [...state.players].sort((a, b) => b.score - a.score);
  const winner = sorted[0];

  const screen = document.createElement('div');
  screen.className = 'screen';
  const card = document.createElement('div');
  card.className = 'card';

  const rowsHTML = sorted.map((p, rank) => `
    <div class="score-row">
      <span style="font-size:1.2rem">${rank === 0 ? '&#x1F3C6;' : rank === 1 ? '&#x1F948;' : rank === 2 ? '&#x1F949;' : `${rank + 1}.`}</span>
      <div class="player-avatar" style="width:36px;height:36px;background:${avatarColor(state.players.indexOf(p))};color:#fff;border-radius:50%;display:flex;align-items:center;justify-content:center;font-weight:700;font-size:.85rem;flex-shrink:0">${escHtml(initials(p.name))}</div>
      <span style="flex:1;font-weight:600">${escHtml(p.name)}</span>
      <span class="score-num">${p.score}</span>
    </div>
  `).join('');

  card.innerHTML = `
    <div class="result-header">
      <span class="result-icon">&#x1F3C6;</span>
      <div class="result-title">Game Over!</div>
      <div class="result-subtitle">${escHtml(winner.name)} wins with ${winner.score} point${winner.score !== 1 ? 's' : ''}!</div>
    </div>
    <div class="section-label">Final Scores</div>
    <div class="scoreboard">${rowsHTML}</div>
    <div class="btn-group">
      <button class="btn btn-primary" id="btn-play-again">Play Again (Same Players)</button>
      <button class="btn btn-secondary" id="btn-new-game">New Game</button>
    </div>
  `;
  screen.appendChild(card);
  app.appendChild(screen);

  screen.querySelector('#btn-play-again').onclick = () => {
    state.players.forEach(p => { p.score = 0; });
    state.round = 1;
    startRound();
  };
  screen.querySelector('#btn-new-game').onclick = () => {
    state.players = [];
    state.round = 0;
    state.screen = 'welcome';
    render();
  };
}

// ── Helpers ────────────────────────────────────────────────────────────────
function escHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

// ── Boot ───────────────────────────────────────────────────────────────────
render();
