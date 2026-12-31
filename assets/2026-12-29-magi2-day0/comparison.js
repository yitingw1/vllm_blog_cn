// With scripts disabled, every clip has its own native playback controls.
document.querySelectorAll('.magi-demo').forEach(demo => {
  const options = [...demo.querySelectorAll('section')];
  const menu = demo.querySelector('nav');
  const controls = demo.querySelector('footer');
  const buttons = [...menu.querySelectorAll('button')];
  const status = controls.querySelector('span');
  const videos = [...demo.querySelectorAll('video')];

  function select(index) {
    videos.forEach(video => video.pause());
    options.forEach((option, i) => {
      option.hidden = i !== index;
      buttons[i].setAttribute('aria-pressed', String(i === index));
    });
  }

  buttons.forEach((button, i) => button.addEventListener('click', () => select(i)));
  controls.querySelectorAll('button').forEach(button => {
    button.addEventListener('click', () => {
      status.textContent = '取消任一播放器的静音，即可听到其音轨。';
      for (const video of videos.filter(v => !v.closest('[hidden]'))) {
        video.muted = true;
        const start = Number(button.dataset.start || 0);
        const playAtCue = () => {
          video.play().then(() => {
            video.currentTime = start;
          }).catch(error => {
            if (error.name !== 'AbortError') {
              status.textContent = '请使用播放器控件，或通过图注链接单独打开 MP4。';
            }
          });
        };
        if (video.readyState >= 2) playAtCue();
        else {
          video.addEventListener('loadeddata', playAtCue, { once: true });
          video.load();
        }
      }
    });
  });

  select(0);
  menu.hidden = controls.hidden = false;
});
