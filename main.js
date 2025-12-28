const buttons = document.querySelectorAll('.meme-btn');

buttons.forEach(btn => {
  btn.addEventListener('mouseenter', () => {
    btn.style.transform = 'scale(1.15) rotate(-5deg)';
  });

  btn.addEventListener('mouseleave', () => {
    btn.style.transform = 'scale(1) rotate(0)';
  });

  btn.addEventListener('click', () => {
    btn.style.transform = 'scale(1.3) rotate(10deg)';
    setTimeout(() => {
      btn.style.transform = 'scale(1) rotate(0)';
    }, 200);
  });
});
