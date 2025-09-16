// 모바일 내비 토글
const navToggleButton = document.getElementById('navToggle');
const navMenu = document.getElementById('navMenu');

if (navToggleButton && navMenu) {
  navToggleButton.addEventListener('click', () => {
    const willOpen = !navMenu.classList.contains('open');
    navMenu.classList.toggle('open', willOpen);
    navToggleButton.setAttribute('aria-expanded', String(willOpen));
  });
}

// CTA 폼 인터랙션 (데모)
const ctaBtn = document.getElementById('ctaBtn');
const emailInput = document.getElementById('email');

if (ctaBtn && emailInput) {
  ctaBtn.addEventListener('click', () => {
    if (!emailInput.checkValidity()) {
      emailInput.focus();
      emailInput.reportValidity();
      return;
    }
    ctaBtn.disabled = true;
    ctaBtn.textContent = '가입 처리 중...';
    setTimeout(() => {
      alert('가입이 완료되었습니다!');
      ctaBtn.disabled = false;
      ctaBtn.textContent = '가입';
      emailInput.value = '';
    }, 900);
  });
}

// 외부 클릭으로 모바일 메뉴 닫기
document.addEventListener('click', (e) => {
  if (!navMenu || !navToggleButton) return;
  const clickedInside = navMenu.contains(e.target) || navToggleButton.contains(e.target);
  if (!clickedInside && navMenu.classList.contains('open')) {
    navMenu.classList.remove('open');
    navToggleButton.setAttribute('aria-expanded', 'false');
  }
});


