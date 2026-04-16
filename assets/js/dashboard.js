// ============================================
// BLXQ计划 · Dashboard 全局逻辑
// ============================================

// 侧边栏切换
function toggleSidebar() {
  const sidebar = document.getElementById('sidebar');
  if (sidebar) sidebar.classList.toggle('open');
}

// 页面导航（带加载效果）
function navigateTo(e, url) {
  e.preventDefault();
  document.body.style.opacity = '0.7';
  document.body.style.transition = 'opacity 0.15s ease';
  setTimeout(() => { window.location.href = url; }, 150);
}

// 快捷下单：跳转到服务页面并带参数
function goToService(platform) {
  window.location.href = 'services.html?platform=' + platform;
}

// 页面进入动画
document.addEventListener('DOMContentLoaded', () => {
  document.body.style.opacity = '0';
  document.body.style.transition = 'opacity 0.25s ease';
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      document.body.style.opacity = '1';
    });
  });

  // Progress bar 动画
  document.querySelectorAll('.progress-fill').forEach(bar => {
    const target = bar.style.width;
    bar.style.width = '0%';
    setTimeout(() => {
      bar.style.transition = 'width 1s ease';
      bar.style.width = target;
    }, 300);
  });

  // 关闭成功弹窗
  const modal = document.getElementById('successModal');
  if (modal) modal.style.display = 'none';
});
