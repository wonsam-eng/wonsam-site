// 축하 팝업: 그림과 칭찬 문구가 무작위로 바뀜. cheer('제목') 으로 호출
(() => {
  const css = `
  .ch-bg{position:fixed;inset:0;background:#14183f99;display:grid;place-items:center;z-index:50;padding:24px;opacity:0;transition:opacity .25s}
  .ch-bg.on{opacity:1}
  .ch-card{position:relative;background:#fff;border-radius:18px;padding:26px 20px 18px;width:min(320px,100%);text-align:center;transform:scale(.85);transition:transform .35s cubic-bezier(.2,1.4,.4,1);overflow:hidden}
  .ch-bg.on .ch-card{transform:scale(1)}
  .ch-card svg.art{width:120px;height:120px;display:block;margin:0 auto 6px}
  .ch-card h3{margin:4px 0 2px;font-size:21px;color:#1a1c5c}
  .ch-card p{margin:0 0 16px;font-size:15px;color:#5b6085}
  .ch-card button{width:100%;min-height:48px;border:0;border-radius:10px;font:700 16px "Noto Sans KR",sans-serif;color:#1a1c5c;background:linear-gradient(180deg,#e6cd92,#c9a65f);box-shadow:inset 0 1px 0 #f3e3b9;cursor:pointer}
  .ch-cf{position:absolute;top:-12px;width:8px;height:12px;border-radius:2px;animation:chf 1.8s ease-in forwards}
  @keyframes chf{to{transform:translateY(420px) rotate(540deg);opacity:0}}
  .ch-art{animation:chb .9s ease-in-out infinite alternate}
  @keyframes chb{to{transform:translateY(-6px) scale(1.04)}}
  @media(prefers-reduced-motion:reduce){.ch-cf{display:none}.ch-art{animation:none}.ch-card{transition:none}}`;
  const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  const G = '#e6cd92', G2 = '#c9a65f', N = '#1a1c5c';
  const arts = [
    // 트로피
    `<path d="M38 22h44v18a22 22 0 0 1-44 0z" fill="${G}"/><path d="M38 28H26a12 12 0 0 0 14 16M82 28h12a12 12 0 0 1-14 16" fill="none" stroke="${G2}" stroke-width="5"/><rect x="54" y="62" width="12" height="16" fill="${G2}"/><rect x="40" y="78" width="40" height="10" rx="3" fill="${N}"/><path d="M60 30l3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z" fill="#fff"/>`,
    // 별
    `<path d="M60 14l13 27 30 4-22 21 5 30-26-14-26 14 5-30-22-21 30-4z" fill="${G}" stroke="${G2}" stroke-width="3" stroke-linejoin="round"/><circle cx="50" cy="58" r="4" fill="${N}"/><circle cx="70" cy="58" r="4" fill="${N}"/><path d="M50 70q10 9 20 0" fill="none" stroke="${N}" stroke-width="3" stroke-linecap="round"/>`,
    // 메달
    `<path d="M42 12l10 30h16l10-30z" fill="${N}"/><path d="M52 12l8 26 8-26" fill="#3a3d82"/><circle cx="60" cy="72" r="28" fill="${G}" stroke="${G2}" stroke-width="5"/><text x="60" y="83" text-anchor="middle" font-size="30" font-weight="700" fill="${N}" font-family="sans-serif">1</text>`,
    // 엄지
    `<circle cx="60" cy="60" r="44" fill="#eef0f7"/><path d="M46 56h-8v30h8zM50 56l12-22c6 0 8 4 7 9l-3 11h16c5 0 8 4 7 8l-4 18c-1 4-4 6-8 6H50z" fill="${G}" stroke="${G2}" stroke-width="3" stroke-linejoin="round"/>`,
    // 왕관
    `<path d="M22 44l18 16 20-28 20 28 18-16-8 42H30z" fill="${G}" stroke="${G2}" stroke-width="3" stroke-linejoin="round"/><rect x="30" y="86" width="60" height="10" rx="3" fill="${N}"/><circle cx="60" cy="64" r="6" fill="#fff"/><circle cx="22" cy="44" r="5" fill="${G2}"/><circle cx="98" cy="44" r="5" fill="${G2}"/><circle cx="60" cy="32" r="5" fill="${G2}"/>`,
    // 로켓
    `<path d="M60 12c16 12 20 34 14 56H46c-6-22-2-44 14-56z" fill="#fff" stroke="${N}" stroke-width="4"/><circle cx="60" cy="40" r="8" fill="${G}" stroke="${N}" stroke-width="3"/><path d="M46 58l-12 14 14 2M74 58l12 14-14 2" fill="${N}"/><path d="M50 72q10 26 20 0" fill="${G}"/><path d="M55 74q5 14 10 0" fill="${G2}"/>`
  ];
  const words = [
    ['잘했어요!','오늘 숙제를 모두 끝냈어요.'],
    ['최고예요!','꾸준함이 실력이 됩니다.'],
    ['멋져요!','오늘도 한 걸음 성장했어요.'],
    ['완벽해요!','원샘이 칭찬합니다.'],
    ['대단해요!','끝까지 해낸 것이 제일 중요해요.'],
    ['수고했어요!','이제 편하게 쉬어도 좋아요.'],
    ['훌륭해요!','이 기세로 다음 숙제도 가 봐요.']
  ];
  const pick = a => a[Math.floor(Math.random()*a.length)];
  window.cheer = (sub) => {
    const [h, p] = pick(words);
    const bg = document.createElement('div');
    bg.className = 'ch-bg'; bg.setAttribute('role','dialog'); bg.setAttribute('aria-modal','true'); bg.setAttribute('aria-label', h);
    const cols = [G, G2, N, '#8fb3ff', '#ff9bb0', '#9be3b8'];
    const conf = Array.from({length:28}, () => `<i class="ch-cf" style="left:${Math.random()*100}%;background:${pick(cols)};animation-delay:${(Math.random()*.6).toFixed(2)}s"></i>`).join('');
    bg.innerHTML = `<div class="ch-card">${conf}<svg class="art ch-art" viewBox="0 0 120 120" aria-hidden="true">${pick(arts)}</svg><h3>${h}</h3><p>${sub || p}</p><button type="button">고마워요</button></div>`;
    document.body.appendChild(bg);
    requestAnimationFrame(() => bg.classList.add('on'));
    const btn = bg.querySelector('button'); btn.focus();
    const close = () => { bg.classList.remove('on'); setTimeout(() => bg.remove(), 250); };
    btn.addEventListener('click', close);
    bg.addEventListener('click', e => { if (e.target === bg) close(); });
    document.addEventListener('keydown', function k(e){ if (e.key === 'Escape') { close(); document.removeEventListener('keydown', k); } });
  };
})();
