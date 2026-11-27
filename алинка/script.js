const burger = document.getElementById('burger');
const nav = document.getElementById('nav');

if (burger && nav) {
  burger.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    burger.setAttribute('aria-expanded', String(open));
    burger.textContent = open ? 'закрыть' : 'меню';
  });

  nav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      nav.classList.remove('open');
      burger.setAttribute('aria-expanded', 'false');
      burger.textContent = 'меню';
    });
  });
}

document.querySelectorAll('.copy').forEach((btn) => {
  btn.addEventListener('click', async () => {
    const value = btn.dataset.copy;
    const done = btn.dataset.done || 'скопировано';
    try {
      await navigator.clipboard.writeText(value);
    } catch {
      const field = document.createElement('textarea');
      field.value = value;
      field.style.position = 'fixed';
      field.style.opacity = '0';
      document.body.appendChild(field);
      field.select();
      document.execCommand('copy');
      field.remove();
    }
    btn.textContent = done;
    btn.classList.add('copied');
    setTimeout(() => {
      btn.textContent = btn.dataset.copy.startsWith('+') ? 'скопировать номер' : 'скопировать ник';
      btn.classList.remove('copied');
    }, 2200);
  });
});

const targets = document.querySelectorAll(
  '.about-head, .about-body, .shots-head, .g, .dog, .price-head, .card, .rule-list li, .contact-card, .contact-bottom'
);

if (targets.length) {
  if (!('IntersectionObserver' in window)) {
    targets.forEach((el) => el.classList.add('rv', 'in'));
  } else {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in');
            io.unobserve(entry.target);
          }
        });
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 }
    );

    targets.forEach((el) => {
      el.classList.add('rv');
      io.observe(el);
    });
  }
}
