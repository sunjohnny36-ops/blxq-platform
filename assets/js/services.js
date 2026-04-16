// ============================================
// BLXQ计划 · 下单服务页面逻辑
// ============================================

const platforms = {
  instagram: 'Instagram',
  youtube: 'YouTube',
  tiktok: '抖音',
  weibo: '微博',
  xiaohongshu: '小红书',
  bilibili: 'Bilibili',
  facebook: 'Facebook',
  twitter: 'X (Twitter)'
};

const serviceItems = {
  followers: ['真实粉丝 - 高质量账号', '活跃粉丝 - 有互动', '精准粉丝 - 同类账号', '快速粉丝 - 极速补量'],
  likes: ['真实点赞 - 活跃用户', '快速点赞 - 极速涨赞', '精准点赞 - 目标人群'],
  views: ['自然流量 - 真实播放', '快速补量 - 极速刷量', '精准投放 - 精准推送'],
  comments: ['精品留言 - 定制内容', '互动评论 - 真实互动', '情感评论 - 正向反馈'],
  saves: ['真实收藏 - 活跃账号', '精准收藏 - 目标用户'],
  shares: ['转发扩散 - 多平台传播', '活跃转发 - 真实账号']
};

let selectedPlatform = 'instagram';
let selectedPrice = 0;
let selectedQty = 0;

function selectPlatform(card, platform) {
  document.querySelectorAll('.platform-card').forEach(c => c.classList.remove('active'));
  card.classList.add('active');
  selectedPlatform = platform;
  document.getElementById('selectedPlatformLabel').textContent = platforms[platform];
  document.getElementById('summaryPlatform').textContent = platforms[platform];
  document.getElementById('targetUrl').placeholder = getPlaceholder(platform);
  updateServiceItems();
}

function getPlaceholder(platform) {
  const ph = {
    instagram: 'https://www.instagram.com/yourprofile',
    youtube: 'https://www.youtube.com/watch?v=...',
    tiktok: 'https://www.douyin.com/video/...',
    weibo: 'https://weibo.com/u/...',
    xiaohongshu: 'https://www.xiaohongshu.com/...',
    bilibili: 'https://www.bilibili.com/video/BV...',
    facebook: 'https://www.facebook.com/...',
    twitter: 'https://x.com/...'
  };
  return ph[platform] || 'https://...';
}

function updateServiceItems() {
  const type = document.getElementById('serviceType').value;
  const itemSelect = document.getElementById('serviceItem');

  if (!type) {
    itemSelect.innerHTML = '<option value="">-- 请先选择服务类型 --</option>';
    document.getElementById('summaryService').textContent = '未选择';
    return;
  }

  const items = serviceItems[type] || [];
  itemSelect.innerHTML = '<option value="">-- 请选择具体项目 --</option>' +
    items.map(i => `<option value="${i}">${i}</option>`).join('');

  itemSelect.addEventListener('change', function() {
    document.getElementById('summaryService').textContent = this.value || '未选择';
  });
}

function selectPackage(card, qty, price) {
  document.querySelectorAll('.package-card').forEach(c => c.classList.remove('selected'));
  card.classList.add('selected');
  selectedPrice = price;
  selectedQty = qty;
  document.getElementById('summaryQty').textContent = qty.toLocaleString();
  document.getElementById('summaryPrice').textContent = '¥ ' + price;
}

function submitOrder() {
  const url = document.getElementById('targetUrl').value;
  const type = document.getElementById('serviceType').value;
  const item = document.getElementById('serviceItem').value;

  if (!type || !item) {
    alert('请选择服务类型和服务项目');
    return;
  }
  if (!selectedQty) {
    alert('请选择数量套餐');
    return;
  }
  if (!url || !url.startsWith('http')) {
    alert('请填写有效的目标链接（以 http 开头）');
    return;
  }

  // 显示成功弹窗
  const modal = document.getElementById('successModal');
  if (modal) modal.style.display = 'flex';
}

function closeModal() {
  const modal = document.getElementById('successModal');
  if (modal) modal.style.display = 'none';
}

// URL参数处理（快捷跳转平台）
document.addEventListener('DOMContentLoaded', () => {
  const params = new URLSearchParams(window.location.search);
  const platform = params.get('platform');
  if (platform) {
    const card = document.querySelector(`[data-platform="${platform}"]`);
    if (card) {
      selectPlatform(card, platform);
      card.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }
});
