// Play buttons on the video tiles in the website section. One video plays at a time.
(function () {
  const tiles = [...document.querySelectorAll('.video-tile')];
  const videos = tiles.map((tile) => tile.querySelector('video'));

  tiles.forEach((tile, i) => {
    const video = videos[i];
    const button = tile.querySelector('.play-button');
    button.hidden = false;
    button.addEventListener('click', () => {
      if (video.paused) video.play().catch(() => {});
      else video.pause();
    });
    video.addEventListener('play', () => {
      button.classList.add('is-playing');
      videos.forEach((other) => other !== video && other.pause());
    });
    video.addEventListener('pause', () => button.classList.remove('is-playing'));
  });
})();
