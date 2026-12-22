// 로그인·가입 공통 도우미. config.js 와 supabase-js 다음에 불러옵니다.
(() => {
  const c = window.WS_CONFIG || {};
  const on = !!(c.url && c.key && window.supabase);
  const sb = on ? window.supabase.createClient(c.url, c.key) : null;
  // 학생은 이메일 없이 아이디로 가입하므로, 내부에서만 쓰는 주소로 바꿉니다(메일은 보내지 않음).
  const toEmail = id => `${id.toLowerCase()}@student.wonsam-site.pages.dev`;
  const ID_RE = /^[a-z0-9]{4,16}$/;
  const digits = s => String(s || '').replace(/\D/g, '');
  const PHONE_RE = /^01[016789]\d{7,8}$/;
  async function profile() {
    if (!on) return null;
    const { data: { user } } = await sb.auth.getUser();
    if (!user) return null;
    const { data } = await sb.from('profiles').select('*').eq('id', user.id).maybeSingle();
    return data;
  }
  window.ws = { on, sb, toEmail, ID_RE, PHONE_RE, digits, profile };
})();
