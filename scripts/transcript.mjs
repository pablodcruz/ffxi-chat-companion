const escapeHtml = (value) => String(value)
  .replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;")
  .replaceAll('"', "&quot;");

// Draw the cover inline so saved transcripts work offline, even without JavaScript.
function nightScene() {
  const ridge = (trees) => trees.map(([x, y, size]) =>
    `<path transform="translate(${x} ${y}) scale(${size})" d="M0-100l-10 32 5-2-12 25 8-3-14 26 10-4-16 22 25-4v9h8v-9l25 4-16-22 10 4-14-26 8 3-12-25 5 2Z"/>`
  ).join("");
  const stars = Array.from({length: 61}, (_,i) =>
    `<circle cx="${(i*127)%608}" cy="${(i*i*53 + 4)%135}" r="${i%6===0 ? 1.2 : .6}"/>`
  ).join("");
  return `<svg class="vista" aria-hidden="true" viewBox="0 0 610 250" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="dusk" x2="0" y2="1">
        <stop stop-color="#142133"/><stop offset=".38" stop-color="#3a425e"/>
        <stop offset=".72" stop-color="#df8670"/><stop offset="1" stop-color="#ffbd7d"/>
      </linearGradient>
      <radialGradient id="heat">
        <stop stop-color="#ffbd5b" stop-opacity=".8"/><stop offset="1" stop-color="#ed4928" stop-opacity="0"/>
      </radialGradient>
      <linearGradient id="mist">
        <stop stop-color="#111c28"/><stop offset=".56" stop-color="#111c28" stop-opacity="0"/>
      </linearGradient>
    </defs>
    <rect width="610" height="250" fill="url(#dusk)"/>
    <g fill="#ffe7be">${stars}
      <path d="M410 29a25 25 0 1 0 29 36 27 27 0 0 1-29-36"/>
      <path d="M247 40l1 6 5 1-5 1-1 6-1-6-5-1 5-1zm221 32 1 5 4 1-4 1-1 5-1-5-4-1 4-1z"/>
    </g>
    <g fill="#e1aba0" opacity=".38">
      <path d="M106 101h89l31 3H89zm208-21h89l43 3H285zm86 12h85l26 3H365z"/>
    </g>
    <path fill="#735b6b" d="M0 160l140-24 42-23 22 6 50-29 42 28 18-7 56 30 83-42 25 16 65-14 67 45v104H0Z"/>
    <path fill="#3a4057" d="M0 125l111-18 72 35 39-8 49 19 21-9 63 29 62-31 18 5 50-32 32 14 93-54v175H0Z"/>
    <g fill="#232f42">
      <path d="M0 160l180-10 100 30 55 14 79-15 97-35 99 12v94H0Z"/>
      ${ridge([[125,163,.87],[160,160,.79],[192,164,.46],[221,169,.71],[249,180,.48],[270,182,.31],[293,188,.48],[319,195,.24],[418,180,.23],[444,175,.41],[461,173,.4],[479,165,.55],[504,160,.69],[571,167,1.32]])}
    </g>
    <g fill="#101c29">
      <path d="M0 158l145-9 96 35 58 23 71-8 63 3 76-31 101-30v109H0Z"/>
      ${ridge([[88,180,1.87],[150,165,1.35],[187,173,1.07],[225,190,.56],[481,194,.92],[523,175,1.63],[562,178,1.15],[603,165,2.01]])}
    </g>
    <ellipse cx="362" cy="193" rx="104" ry="88" fill="url(#heat)"/>
    <ellipse cx="362" cy="213" rx="62" ry="4" fill="#ff9944" opacity=".25"/>
    <path fill="#ff733d" d="M340 193q-9-14 3-36 1 9 8 14-5-14 12-40-1 18 12 26l3 13 5-12q17 30-2 39Z"/>
    <path fill="#ffd169" d="M349 194q-5-7 1-19l6 5q-1-15 10-28 1 14 8 19 8 14-1 24Z"/>
    <path fill="#fff5bb" d="M354 194l8-20 8 20Z"/>
    <g fill="#ffc86f"><path d="M345 133l-2 8-3-4zm24-26 1 9-4-4zm12 22-4 8-1-5zm-27-13-2 6-2-4z"/></g>
    <path stroke="#301e22" stroke-width="9" stroke-linecap="round" d="M335 206l50-14m-48 0 49 14"/>
    <path stroke="#d47144" stroke-width="2" d="M336 201l14-4m-13-10 45 13m-14-8 17-5"/>
    <path stroke="#995538" stroke-width="2" d="M263 219h29m110 5h38m-128 4h30m133-16h13m-79 21h11"/>
    <rect width="610" height="250" fill="url(#mist)"/>
  </svg>`;
}

export function renderTranscript(messages) {
  const lines = messages.map(({ speaker, text }, i) => `
    <li class="${speaker === "Kupobot" ? "bot" : "viewer"}">
      <p class="speaker"><span aria-hidden="true">${String(i + 1).padStart(2, "0")}</span><strong>${escapeHtml(speaker)}</strong></p>
      <p class="message">${escapeHtml(text)}</p>
    </li>`).join("");
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'unsafe-inline'; script-src 'unsafe-inline'; base-uri 'none'; form-action 'none'">
<title>Campfire Transcript | Kupobot</title>
<style>
  :root {
    color-scheme:dark;
    --paper:#111c28; --line:#334252; --ink:#fff3df;
    --muted:#b5c2cc; --mint:#9ce2cf; --ember:#ffc485;
    --mono:ui-monospace,Consolas,"Liberation Mono",monospace;
  }
  * {box-sizing:border-box}
  body {margin:0;color:var(--ink);background:#0a121c;font:16px/1.55 system-ui,sans-serif}
  main {width:min(60rem,calc(100% - 40px));margin:clamp(20px,5vh,68px) auto}
  header {position:relative;isolation:isolate;overflow:hidden;background:var(--paper);
    border-radius:16px 16px 0 0;padding:32px;min-height:250px;display:grid;align-content:center}
  .vista {position:absolute;right:0;bottom:0;z-index:-1;height:100%}
  h1 {font:normal clamp(2.5rem,6vw,4.25rem)/1.04 Georgia,serif;
    letter-spacing:-.055em;margin:9px 0 13px;text-wrap:balance}
  p {margin:0}
  .deck {max-width:41ch;color:#d6dfe7;font-size:.96rem;text-wrap:pretty}
  .note,.speaker,.meta {font:700 .78rem/1.5 var(--mono);letter-spacing:.04em}
  .note {text-transform:uppercase;letter-spacing:.14em;color:var(--ember)}
  .controls {display:flex;gap:10px;padding:20px 24px 0;background:#182536}
  .controls[hidden],li[hidden] {display:none}
  button {display:inline-flex;align-items:center;justify-content:center;gap:10px;min-height:46px;
    padding:10px 16px;color:var(--ink);background:#213146;border:1px solid #596b7c;
    border-radius:7px;font:600 .93rem/1.3 system-ui,sans-serif}
  button:not(:disabled) {cursor:pointer}
  button:not(:disabled):hover {filter:brightness(1.15)}
  button:not(:disabled):active {filter:brightness(.92)}
  #next:enabled {background:var(--ember);border-color:var(--ember);color:#22180e}
  #next::after {content:"";width:7px;height:7px;border-right:2px solid;border-top:2px solid;transform:rotate(45deg)}
  #play {min-width:148px}
  #play::before {content:"";width:11px;height:13px;background:currentColor;clip-path:polygon(0 0,100% 50%,0 100%)}
  #play[data-playing=true]::before {background:linear-gradient(to right,currentColor 38%,transparent 38% 62%,currentColor 62%);clip-path:none}
  #follow {margin-left:auto;font-size:.84rem;color:var(--muted);background:transparent;border-color:transparent}
  #follow::before {content:"";width:32px;height:18px;border-radius:12px;
    background:radial-gradient(circle at 9px 9px,#172635 5.5px,transparent 6px),#9aabba}
  #follow[aria-pressed=true] {color:var(--mint)}
  #follow[aria-pressed=true]::before {background:radial-gradient(circle at 23px 9px,#142733 5.5px,transparent 6px),var(--mint)}
  button:disabled {color:#9da9b3;border-color:#455468;background:transparent}
  button:focus-visible,.tape:focus-visible {outline:3px solid var(--ember);outline-offset:3px}
  .meta {display:flex;position:relative;gap:6px 14px;justify-content:space-between;
    padding:15px 24px 14px;background:#182536;color:var(--muted)}
  #state {color:var(--mint)}
  #progress:not(:empty)::after {content:"";position:absolute;inset:auto 0 0;height:3px;
    background:linear-gradient(to right,var(--ember) var(--elapsed),#425163 var(--elapsed))}
  .sr-only {position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
  .tape {background:var(--paper);border-radius:0 0 16px 16px;overflow-wrap:anywhere}
  .controls:not([hidden]) ~ .tape {overflow:auto;max-height:clamp(12rem,43vh,36rem);
    overscroll-behavior:contain;scrollbar-color:#65778a var(--paper)}
  ol {margin:0;padding:8px 24px 12px;list-style:none}
  li {display:grid;grid-template-columns:132px 1fr;align-items:baseline;padding:16px 0;gap:10px}
  li.viewer:not(:first-child) {border-top:1px solid var(--line)}
  .speaker {display:flex;align-items:baseline;gap:13px;color:var(--ember)}
  .speaker span {font-weight:400;color:#99aab9}
  .bot {padding-top:0}
  .bot .speaker {color:var(--mint)}
  .bot .message {color:#deeae9;border-left:2px solid #518e89;padding-left:14px}
  .viewer .message {font:600 1rem/1.55 var(--mono);color:var(--ember)}
  footer {display:flex;justify-content:space-between;gap:12px;padding:16px 4px;color:var(--muted);font-size:.83rem}
  kbd {font:700 .8rem var(--mono);border:1px solid #687585;border-radius:4px;padding:2px 5px}
  main:has(.controls[hidden]) .shortcut {display:none}
  @media(max-width:940px) {
    header {min-height:220px;padding:24px}
    .vista {right:-6%}
    .deck {max-width:37ch}
    h1 {font-size:5.7vw}
    .controls {gap:6px}
    button {padding-inline:11px}
  }
  @media(max-width:740px) {
    main {width:min(560px,calc(100% - 24px));margin:14px auto}
    header {padding:18px 16px 0;display:block}
    .vista {position:static;display:block;width:calc(100% + 32px);height:auto;margin:6px -16px 0;
      mask-image:linear-gradient(transparent,#000 18%)}
    .note {font-size:.69rem}
    h1 {font-size:clamp(1.83rem,8.4vw,3rem);margin:6px 0}
    .deck {max-width:none;font-size:.86rem}
    .controls {display:grid;grid-template-columns:1fr 1fr;gap:6px;padding:12px 12px 0}
    button,#follow {font-size:.84rem;padding:6px;gap:6px}
    #play {min-width:0}
    #follow {margin:0;font-size:.78rem}
    #follow::before {flex:none}
    .meta {font-size:.7rem;gap:4px;padding:12px}
    ol {padding:2px 14px}
    li {display:block;padding:14px 0}
    .speaker {margin-bottom:5px}
    .bot .message {padding-left:10px}
    .message {font-size:.93rem}
    footer {flex-direction:column;gap:6px;font-size:.8rem}
  }
</style>
</head>
<body>
<main>
  <header>
    <p class="note">Mog Research · Offline replay</p>
    <h1>Campfire Transcript</h1>
    <p class="deck">A scripted chat with Kupobot. Nothing goes to a stream. <span class="shortcut">Step through each message or play the whole exchange.</span></p>
    ${nightScene()}
  </header>
  <div class="controls" id="controls" role="group" aria-label="Transcript playback" hidden>
    <button id="next" type="button">Next message</button>
    <button id="play" type="button">Play chat</button>
    <button id="restart" type="button">Restart</button>
    <button id="follow" type="button" aria-pressed="true" aria-controls="tape">Follow new messages</button>
  </div>
  <p class="meta"><span id="state" role="status">Recorded example</span><span id="progress"></span></p>
  <p class="sr-only" id="announcement" aria-live="polite"></p>
  <section class="tape" id="tape" aria-label="Synthetic chat transcript" tabindex="0">
    <ol role="list">${lines}</ol>
  </section>
  <footer><span>Sample questions and status only. AI is offline.</span><span class="shortcut">Press <kbd>Esc</kbd> to pause playback.</span></footer>
</main>
<script>
  const tape=document.getElementById("tape");
  const lines=[...tape.querySelectorAll("li")];
  const next=document.getElementById("next");
  const play=document.getElementById("play");
  const restart=document.getElementById("restart");
  const follow=document.getElementById("follow");
  const state=document.getElementById("state");
  const progress=document.getElementById("progress");
  const announcement=document.getElementById("announcement");
  let shown=0, mode="Ready", timer=null, following=true;

  function followLatest() {
    tape.scrollTop=tape.scrollHeight;
  }

  follow.addEventListener("click",() => {
    following=!following;
    follow.setAttribute("aria-pressed",String(following));
    if (following) followLatest();
  });

  function update() {
    if (state.textContent!==mode) state.textContent=mode;
    progress.textContent=shown+" / "+lines.length+" messages";
    progress.setAttribute("style","--elapsed:"+(lines.length ? 100*shown/lines.length : 0)+"%");
    play.setAttribute("data-playing",String(mode==="Playing"));
    next.disabled=mode==="Playing"||shown>=lines.length;
    play.disabled=shown>=lines.length;
    play.textContent=mode==="Playing"?"Pause chat":"Play chat";
  }

  function halt(label) {
    if (timer!==null) clearTimeout(timer);
    timer=null;
    mode=label;
    update();
  }

  function reveal() {
    if (shown>=lines.length) return;
    const line=lines[shown++];
    line.hidden=false;
    announcement.textContent=line.querySelector(".speaker strong").textContent
      +": "+line.querySelector(".message").textContent;
    if (following) followLatest();
    if (shown>=lines.length) {
      const focusOnPlayback=[play,next].includes(document.activeElement);
      halt("End of tape");
      if (focusOnPlayback) restart.focus();
    } else update();
  }

  function schedule() {
    timer=setTimeout(() => {
      timer=null;
      reveal();
      if (mode==="Playing") schedule();
    },900);
  }

  next.addEventListener("click",reveal);
  play.addEventListener("click",() => {
    if (mode==="Playing") halt("Paused");
    else if (shown<lines.length) {
      mode="Playing";
      update();
      schedule();
    }
  });

  function rewind(label) {
    for (const line of lines) line.hidden=true;
    shown=0;
    tape.scrollTop=0;
    halt(label);
    reveal();
  }

  restart.addEventListener("click",() => rewind("Rewound"));
  document.addEventListener("keydown",event => {
    if (event.key==="Escape"&&mode==="Playing") {
      event.preventDefault();
      halt("Paused");
    }
  });
  rewind("Ready");
  document.getElementById("controls").hidden=false;
</script>
</body>
</html>`;
}
