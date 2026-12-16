// 滚动显现：日记卡片进入视口时淡入上移
const cards = document.querySelectorAll('.diary-card');

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

cards.forEach(card => observer.observe(card));

// 小机关：点击照片，切换“胶片显影”效果
document.querySelectorAll('.photo-wrap').forEach(wrap => {
  wrap.addEventListener('click', () => {
    wrap.classList.toggle('developing');
  });
});