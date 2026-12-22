// 예시 단어. 실제로는 원장님 단어 DB에서 DAY별로 불러옵니다.
window.WS_WORDS = {
  book: '워드마스터 수능 2000',
  days: {
    'DAY 21': [['abandon','버리다'],['accurate','정확한'],['adapt','적응하다'],['benefit','이익'],['consume','소비하다'],['decline','감소하다'],['efficient','효율적인'],['emerge','나타나다'],['evident','분명한'],['fragile','깨지기 쉬운'],['generate','생성하다'],['inevitable','불가피한'],['maintain','유지하다'],['obtain','얻다'],['perceive','인식하다'],['reluctant','꺼리는'],['substitute','대신하다'],['vital','필수적인'],['acquire','습득하다'],['diverse','다양한']],
    'DAY 22': [['enhance','향상시키다'],['interpret','해석하다'],['moderate','적당한'],['occupy','차지하다'],['precise','정밀한'],['restrict','제한하다'],['sufficient','충분한'],['tendency','경향'],['undergo','겪다'],['virtue','미덕'],['abundant','풍부한'],['conceal','숨기다'],['distinct','뚜렷한'],['exceed','초과하다'],['hesitate','망설이다'],['inherit','물려받다'],['neglect','소홀히 하다'],['persist','지속하다'],['reveal','드러내다'],['sustain','지속시키다']]
  }
};
// 오답 단어장: 시험에서 틀리면 들어가고, 그 뒤 시험에서 두 번 연속 맞히면 빠집니다.
window.wsWrong = {
  get() { try { return JSON.parse(localStorage.getItem('wsWrong') || '{}'); } catch (e) { return {}; } },
  save(o) { try { localStorage.setItem('wsWrong', JSON.stringify(o)); } catch (e) {} },
  record(results) { // results: [{w, m, ok}]
    const o = this.get();
    results.forEach(({ w, m, ok }) => {
      if (!ok) o[w] = { m, streak: 0, miss: ((o[w] && o[w].miss) || 0) + 1 };
      else if (o[w]) { o[w].streak++; if (o[w].streak >= 2) delete o[w]; }
    });
    this.save(o);
  }
};
// 발음 듣기: 휴대폰·컴퓨터에 들어 있는 영어 음성을 씁니다(무료).
window.wsSay = w => {
  if (!('speechSynthesis' in window)) return false;
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(w); u.lang = 'en-US'; u.rate = 0.9;
  const v = speechSynthesis.getVoices().find(x => /^en(-|_)US/i.test(x.lang)); if (v) u.voice = v;
  speechSynthesis.speak(u); return true;
};
