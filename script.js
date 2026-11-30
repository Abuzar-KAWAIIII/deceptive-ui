let patienceTimer = null;

function fail() {
  alert("I told you not to trust the green button.");
  location.reload();
}

function nextLevel(lvl) {
  clearTimeout(patienceTimer);
  document.querySelectorAll('.card').forEach(c => c.classList.add('hidden'));
  document.getElementById('lvl' + lvl).classList.remove('hidden');

  // LEVEL 2: Inverted Cursor
  if (lvl === 2) {
    document.body.style.cursor = 'none';
    const fake = document.getElementById('fake-cursor');
    fake.style.display = 'block';

    window.onmousemove = (e) => {
      const invX = window.innerWidth - e.clientX;
      const invY = window.innerHeight - e.clientY;
      fake.style.left = invX + 'px';
      fake.style.top = invY + 'px';

      const btn = document.getElementById('grav-btn').getBoundingClientRect();
      if (invX >= btn.left && invX <= btn.right && invY >= btn.top && invY <= btn.bottom) {
        document.getElementById('grav-btn').style.outline = '3px solid #fff';
      } else {
        document.getElementById('grav-btn').style.outline = 'none';
      }
    };

    window.onclick = (e) => {
      const invX = window.innerWidth - e.clientX;
      const invY = window.innerHeight - e.clientY;
      const btn = document.getElementById('grav-btn').getBoundingClientRect();
      if (invX >= btn.left && invX <= btn.right && invY >= btn.top && invY <= btn.bottom) {
        document.body.style.cursor = 'default';
        fake.style.display = 'none';
        window.onmousemove = null;
        window.onclick = null;
        nextLevel(3);
      }
    };
  }

  // LEVEL 3: Shrink Window (< 650px so Chrome/Edge toolbar doesn't block you)
  if (lvl === 3) {
    const checkWidth = () => {
      document.getElementById('width-readout').innerText = `Current width: ${window.innerWidth}px (Target: < 650px)`;
      if (window.innerWidth < 650) {
        window.onresize = null;
        nextLevel(4);
      }
    };
    checkWidth();
    window.onresize = checkWidth;
  }

  // LEVEL 4: Runaway Input (Must use Tab key)
  if (lvl === 4) {
    const input = document.getElementById('dodge-input');
    input.onmouseover = () => {
      const randX = (Math.random() - 0.5) * 260;
      const randY = (Math.random() - 0.5) * 260;
      input.style.transform = `translate(${randX}px, ${randY}px)`;
    };
    input.oninput = () => {
      if (input.value.toLowerCase().trim() === 'trustno1') {
        input.onmouseover = null;
        input.style.transform = 'none';
        nextLevel(5);
      }
    };
  }

  // LEVEL 5: Tab-Switch Trap
  if (lvl === 5) {
    const handleVisibility = () => {
      if (document.hidden) {
        document.removeEventListener('visibilitychange', handleVisibility);
        nextLevel(6);
      }
    };
    document.addEventListener('visibilitychange', handleVisibility);
  }

  // LEVEL 6: Browser Console Secret
  if (lvl === 6) {
    console.clear();
    console.log("%cSTOP SNOOPING!", "color: red; font-size: 24px; font-weight: bold;");
    console.log("%cFine. The secret code is: ghost404", "color: #38bdf8; font-size: 16px;");
  }

  // LEVEL 7: Copy-Paste Hijack
  if (lvl === 7) {
    const target = document.getElementById('copy-target');
    target.oncopy = (e) => {
      e.preventDefault();
      e.clipboardData.setData('text/plain', 'NICE_TRY_TYPE_IT_MANUALLY');
    };
  }

  // LEVEL 8: Tab Title Clue
  if (lvl === 8) {
    document.title = "PIN: 9182 — System Verification";
  }

  // LEVEL 9: Right-Click Trap
  if (lvl === 9) {
    document.title = "System Verification";
    const btn = document.getElementById('right-click-btn');
    btn.onclick = () => alert("Error: Left click disabled. Read the instructions.");
    btn.oncontextmenu = (e) => {
      e.preventDefault();
      btn.onclick = null;
      btn.oncontextmenu = null;
      nextLevel(10);
    };
  }

  // LEVEL 11: Patience Test
  if (lvl === 11) {
    patienceTimer = setTimeout(() => {
      nextLevel(12);
    }, 6000);
  }

  // LEVEL 13: Zoom Out Puzzle
  if (lvl === 13) {
    const baseWidth = window.innerWidth;
    const checkZoom = () => {
      document.getElementById('zoom-readout').innerText = `Keep zooming out... (${window.innerWidth}px / ${Math.round(baseWidth * 1.25)}px)`;
      if (window.innerWidth >= baseWidth * 1.25 || window.outerWidth / window.innerWidth <= 0.85) {
        window.onresize = null;
        nextLevel(14);
      }
    };
    checkZoom();
    window.onresize = checkZoom;
  }
}

function checkConsoleCode() {
  const val = document.getElementById('console-input').value.toLowerCase().trim();
  if (val === 'ghost404') nextLevel(7);
  else alert("Wrong code. Check somewhere a normal user never looks.");
}

function checkPasteCode() {
  const val = document.getElementById('paste-input').value.trim();
  if (val === 'VERIFY-77') nextLevel(8);
  else alert("Clipboard tampered! Stop being lazy and type it yourself.");
}

function checkTitleCode() {
  const val = document.getElementById('title-input').value.trim();
  if (val === '9182') nextLevel(9);
  else alert("Wrong PIN. Look at the very top of your browser tab.");
}

// LEVEL 10: FAKE PC HACKED JUMPSCARE
function playJumpscareAlarm() {
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  const ctx = new AudioCtx();
  for (let i = 0; i < 6; i++) {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(i % 2 === 0 ? 880 : 440, ctx.currentTime + i * 0.25);
    gain.gain.setValueAtTime(0.35, ctx.currentTime + i * 0.25);
    gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + (i + 1) * 0.25);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(ctx.currentTime + i * 0.25);
    osc.stop(ctx.currentTime + (i + 1) * 0.25);
  }
}

function triggerHackedJumpscare() {
  playJumpscareAlarm();
  document.title = "⚠️ SYSTEM COMPROMISED ⚠️";
  const screen = document.getElementById('hacked-screen');
  const log = document.getElementById('hack-log');
  screen.classList.remove('hidden');

  const lines = [
    "> ESTABLISHING REMOTE CONNECTION...",
    "> BYPASSING FIREWALL... [SUCCESS]",
    "> ACCESSING C:\\Users\\Admin\\Desktop... [LOCKED]",
    "> UPLOADING BROWSER PASSWORDS & WEBCAM FEED... 89%",
    "> ENCRYPTING LOCAL DRIVE... COMPLETE.",
    "> JUST KIDDING. KEEP GOING."
  ];

  let idx = 0;
  log.innerText = "";
  const interval = setInterval(() => {
    if (idx < lines.length) {
      log.innerText += lines[idx] + "\n";
      idx++;
    } else {
      clearInterval(interval);
      setTimeout(() => {
        screen.classList.add('hidden');
        document.title = "System Verification";
        nextLevel(11);
      }, 1200);
    }
  }, 500);
}

// LEVEL 14: FAKE BSOD CRASH
function playCrashBuzz() {
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  const ctx = new AudioCtx();
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = 'sawtooth';
  osc.frequency.setValueAtTime(110, ctx.currentTime);
  gain.gain.setValueAtTime(0.4, ctx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 1.2);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start();
  osc.stop(ctx.currentTime + 1.2);
}

function triggerBSOD() {
  playCrashBuzz();
  const bsod = document.getElementById('bsod-screen');
  const pctEl = document.getElementById('bsod-percent');
  bsod.classList.remove('hidden');
  
  let pct = 0;
  const interval = setInterval(() => {
    pct += Math.floor(Math.random() * 25) + 10;
    if (pct >= 100) {
      pct = 100;
      pctEl.innerText = "100% complete";
      clearInterval(interval);
      setTimeout(() => {
        bsod.classList.add('hidden');
        nextLevel(15);
      }, 1200);
    } else {
      pctEl.innerText = `${pct}% complete`;
    }
  }, 450);
}

// LEVEL 15: JOB APPLICATION SUBMISSION
function submitJobApp() {
  const name = document.getElementById('job-name').value.trim();
  const role = document.getElementById('job-role').value;
  const reason = document.getElementById('job-reason').value.trim();

  if (!name || !role || !reason) {
    alert("HR Rejected: Fill out the entire job application first.");
    return;
  }

  document.querySelectorAll('.card').forEach(c => c.classList.add('hidden'));
  document.getElementById('win').classList.remove('hidden');
}
