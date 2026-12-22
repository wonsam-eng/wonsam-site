// 학생 화면 보호. Supabase 가 연결된 뒤에만 동작하고, 시연 모드에서는 아무것도 하지 않습니다.
(async () => {
  if (!window.ws || !ws.on) return;
  const p = await ws.profile();
  if (!p || (p.role !== 'admin' && p.status !== 'approved')) { location.replace('../index.html'); return; }
  document.querySelectorAll('.row1 span').forEach(el => { el.textContent = el.textContent.replace('김예시', p.name); });
  document.querySelectorAll('a[href="../index.html"]').forEach(a => a.addEventListener('click', async e => { e.preventDefault(); await ws.sb.auth.signOut(); location.href = '../index.html'; }));
})();
