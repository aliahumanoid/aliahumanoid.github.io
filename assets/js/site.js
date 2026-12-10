// aliahumanoid.com: the only script. Budget ≤ 4 KB, nothing from a CDN.

// YouTube facade: our own thumbnail and a link; the youtube-nocookie iframe is inserted
// only on click. Without JavaScript the link simply opens the video on YouTube.
document.addEventListener('click', function (e) {
  var a = e.target.closest && e.target.closest('a.yt-facade');
  if (!a) return;
  var id = a.getAttribute('data-yt');
  if (!/^[\w-]{11}$/.test(id || '')) return;
  e.preventDefault();
  var f = document.createElement('iframe');
  f.src = 'https://www.youtube-nocookie.com/embed/' + id + '?autoplay=1&rel=0';
  f.title = a.getAttribute('data-title') || 'YouTube video';
  f.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
  f.allowFullscreen = true;
  f.referrerPolicy = 'strict-origin-when-cross-origin';
  f.width = 1280;
  f.height = 720;
  f.className = 'yt-frame';
  a.replaceWith(f);
  f.focus();
});

// Clips ship with native controls and no autoplay. Here a loop plays only while on screen,
// never under reduced motion or Save-Data, and stays paused once the viewer pauses it. On phones
// only a clip marked data-loop="always" (the Home hero) plays by itself.
(function () {
  if (!('IntersectionObserver' in window)) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  if (navigator.connection && navigator.connection.saveData) return;
  var phone = window.matchMedia('(max-width: 40rem)').matches;
  var clips = Array.prototype.filter.call(document.querySelectorAll('video[data-loop]'), function (v) {
    return !phone || v.getAttribute('data-loop') === 'always';
  });
  if (!clips.length) return;
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      var v = en.target;
      if (v.dataset.userPaused) return;
      if (en.isIntersecting) v.play().catch(function () {});
      else if (!v.paused) { v.dataset.auto = '1'; v.pause(); }
    });
  }, { threshold: 0.5 });
  clips.forEach(function (v) {
    // The hero loop: no native controls (their overlay greys the clip at start); a Pause/Play button instead.
    var b = v.id && document.querySelector('[data-video="' + v.id + '"]');
    if (b) {
      v.controls = false;
      b.hidden = false;
      var sync = function () { b.textContent = v.paused ? 'Play' : 'Pause'; };
      v.addEventListener('play', sync);
      v.addEventListener('pause', sync);
      b.addEventListener('click', function () {
        if (v.paused) { delete v.dataset.userPaused; v.play().catch(function () {}); } else v.pause();
      });
    }
    v.muted = true;
    v.loop = true;
    v.playsInline = true;
    v.addEventListener('pause', function () {
      if (v.dataset.auto) { delete v.dataset.auto; return; }
      v.dataset.userPaused = '1';
    });
    io.observe(v);
  });
})();
