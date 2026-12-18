(() => {
  const header = document.querySelector('.site-header');
  const heroNav = document.querySelector('#top .topbar');
  const links = Array.from(header.querySelectorAll('a[href^="#"]'));
  const pages = links.map(a => document.getElementById(a.hash.slice(1)));
  let frame = 0;
  function markPage() {
    frame = 0;
    const navHeight = header.offsetHeight;
    // Keep navigation available even when the user stops partway through the hero.
    header.toggleAttribute('data-hero-nav', heroNav.getBoundingClientRect().bottom > navHeight / 2);
    const mid = (innerHeight + navHeight) / 2;
    const current = pages.findLast(section => section.getBoundingClientRect().top <= mid) || pages[0];
    if (header.dataset.page === current.id) return;
    header.dataset.page = current.id;
    links.forEach((link, i) => {
      if (pages[i] === current) link.setAttribute('aria-current','location');
      else link.removeAttribute('aria-current');
    });
  }
  function refresh() { if (!frame) frame = requestAnimationFrame(markPage); }
  addEventListener('scroll',refresh,{passive:true});
  addEventListener('resize',refresh);
  // Let the browser handle fragment navigation and history scroll restoration.
  addEventListener('pageshow',refresh);
  markPage();
})();
