const nav = document.querySelector('.section-nav');
const links = [...document.querySelectorAll('.nav-link')];
const sections = links.map((link) => document.querySelector(link.getAttribute('href'))).filter(Boolean);
let scheduled = false;

function updateActiveSection() {
  scheduled = false;
  const marker = Math.min(window.innerHeight * 0.36, 300);
  let current = sections[0];

  for (const section of sections) {
    if (section.getBoundingClientRect().top <= marker) current = section;
  }

  if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 3) {
    current = sections[sections.length - 1];
  }

  for (const link of links) {
    const active = link.getAttribute('href') === `#${current.id}`;
    link.classList.toggle('active', active);
    if (active) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  }

  if (window.matchMedia('(max-width: 700px)').matches) {
    const activeLink = links.find((link) => link.classList.contains('active'));
    if (activeLink) {
      nav.scrollTo({ left: activeLink.offsetLeft - nav.offsetLeft - (nav.clientWidth - activeLink.clientWidth) / 2, behavior: 'auto' });
    }
  }
}

function scheduleUpdate() {
  if (!scheduled) {
    scheduled = true;
    requestAnimationFrame(updateActiveSection);
  }
}

window.addEventListener('scroll', scheduleUpdate, { passive: true });
window.addEventListener('resize', scheduleUpdate);
window.addEventListener('hashchange', scheduleUpdate);
updateActiveSection();
