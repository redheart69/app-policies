// 한국어/영어 전환 버튼 (첫 표시 언어는 각 페이지 <head>의 인라인 스크립트가 정함)
document.getElementById('lang-toggle').addEventListener('click', function () {
  var l = document.documentElement.getAttribute('data-lang') === 'ko' ? 'en' : 'ko';
  document.documentElement.setAttribute('data-lang', l);
  document.documentElement.lang = l;
  try { localStorage.setItem('lang', l); } catch (e) {}
});
