(function () {
  function isMobile() {
    const n = window.navigator;
    return Boolean((n.userAgentData && n.userAgentData.mobile) ||
      /Android|iPhone|iPad|iPod|Mobile/i.test(n.userAgent) ||
      (n.maxTouchPoints > 0 && (n.platform === 'MacIntel' ||
        window.matchMedia('(pointer: coarse)').matches)));
  }

  function watch(canvas) {
    const notice = document.getElementById('landscape-notice');
    function update() {
      const portrait = isMobile() && window.innerHeight > window.innerWidth;
      notice.hidden = !portrait;
      canvas.inert = portrait;
      if (portrait && document.activeElement === canvas) canvas.blur();
    }
    window.addEventListener('resize', update);
    window.addEventListener('orientationchange', update);
    update();
  }

  window.svkOrientation = { isMobile, watch };
})();
