// ============================================
// BLXQ计划 · 登录/注册页面逻辑
// ============================================

// 切换登录/注册 Tab
function switchTab(tab) {
  const loginForm = document.getElementById('loginForm');
  const registerForm = document.getElementById('registerForm');
  const tabs = document.querySelectorAll('.tab-btn');

  if (tab === 'login') {
    loginForm.classList.remove('hidden');
    registerForm.classList.add('hidden');
    tabs[0].classList.add('active');
    tabs[1].classList.remove('active');
  } else {
    loginForm.classList.add('hidden');
    registerForm.classList.remove('hidden');
    tabs[0].classList.remove('active');
    tabs[1].classList.add('active');
  }
}

// 密码显示/隐藏
function togglePassword(id) {
  const input = document.getElementById(id);
  if (!input) return;
  input.type = input.type === 'password' ? 'text' : 'password';
}

// 登录处理（演示）
function handleLogin(e) {
  e.preventDefault();
  const btn = e.target.querySelector('.btn-primary');
  const btnText = btn.querySelector('.btn-text');

  // 加载动画
  btnText.textContent = '登录中...';
  btn.style.opacity = '0.7';
  btn.style.pointerEvents = 'none';

  setTimeout(() => {
    // 跳转到仪表板
    window.location.href = 'dashboard.html';
  }, 1200);
}

// 注册处理（演示）
function handleRegister(e) {
  e.preventDefault();
  const btn = e.target.querySelector('.btn-primary');
  const btnText = btn.querySelector('.btn-text');

  btnText.textContent = '创建中...';
  btn.style.opacity = '0.7';
  btn.style.pointerEvents = 'none';

  setTimeout(() => {
    window.location.href = 'dashboard.html';
  }, 1200);
}

// 数字滚动动画
function animateNumbers() {
  const nums = document.querySelectorAll('.stat-num');
  nums.forEach(el => {
    const target = parseFloat(el.textContent.replace(/[^0-9.]/g, ''));
    const suffix = el.innerHTML.includes('<sup>') ? '<sup>+</sup>' : '';
    const hasDot = target % 1 !== 0;
    let start = 0;
    const duration = 1500;
    const startTime = performance.now();

    function update(now) {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = start + (target - start) * eased;
      el.innerHTML = (hasDot ? current.toFixed(1) : Math.floor(current).toLocaleString()) + suffix;
      if (progress < 1) requestAnimationFrame(update);
    }
    requestAnimationFrame(update);
  });
}

// 页面加载动画
document.addEventListener('DOMContentLoaded', () => {
  // 卡片入场动画
  const card = document.querySelector('.login-card');
  if (card) {
    card.style.opacity = '0';
    card.style.transform = 'translateY(20px)';
    setTimeout(() => {
      card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
      card.style.opacity = '1';
      card.style.transform = 'translateY(0)';
    }, 100);
  }

  // 数字动画（延迟触发）
  setTimeout(animateNumbers, 300);
});
