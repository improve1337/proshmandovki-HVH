const burger = document.getElementById('burger');
const nav = document.getElementById('nav');

if (burger && nav) {
  burger.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    burger.setAttribute('aria-expanded', String(open));
    burger.textContent = open ? 'закрыть' : 'меню';
  });
  nav.querySelectorAll('a').forEach((a) => {
    a.addEventListener('click', () => {
      nav.classList.remove('open');
      burger.setAttribute('aria-expanded', 'false');
      burger.textContent = 'меню';
    });
  });
}

const nums = { Алина: 'ALINA', Алиса: 'ALISA' };
const elNum = document.getElementById('cardNum');
const elExp = document.getElementById('cardExp');
const elCvv = document.getElementById('cardCvv');
const elHolder = document.getElementById('cardHolder');
const elBank = document.getElementById('cardBank');
const bankSelect = document.getElementById('bank');
const commentInput = document.getElementById('comment');
const rcptWho = document.getElementById('rcptWho');
const rcptBank = document.getElementById('rcptBank');
const rcptSum = document.getElementById('rcptSum');
const rcptExp = document.getElementById('rcptExp');
const invite = document.getElementById('invite');
const sumInput = document.getElementById('sum');
const status = document.getElementById('status');
const sendInvite = document.getElementById('sendInvite');

let card = { num: '', exp: '', cvv: '' };
let who = 'Алина';

function group(num) {
  return num.replace(/(\d{4})(?=\d)/g, '$1 ');
}

function checkDigit(partial) {
  let sum = 0;
  for (let i = 0; i < partial.length; i++) {
    let d = Number(partial[partial.length - 1 - i]);
    if (i % 2 === 0) {
      d *= 2;
      if (d > 9) d -= 9;
    }
    sum += d;
  }
  return String((10 - (sum % 10)) % 10);
}

function makeCard() {
  const option = bankSelect.selectedOptions[0];
  let base = option.dataset.bin || '220220';
  while (base.length < 15) base += Math.floor(Math.random() * 10);
  const num = base + checkDigit(base);

  const now = new Date();
  const month = String(1 + Math.floor(Math.random() * 12)).padStart(2, '0');
  const year = String((now.getFullYear() + 1 + Math.floor(Math.random() * 4)) % 100).padStart(2, '0');

  card = { num, exp: `${month}/${year}`, cvv: String(100 + Math.floor(Math.random() * 900)) };

  elNum.textContent = group(num);
  elExp.textContent = card.exp;
  elCvv.textContent = card.cvv;
  rcptExp.textContent = card.exp;
  elBank.textContent = `${option.value.toUpperCase()} · МИР`;
  rcptBank.textContent = option.value;
  syncInvite();
}

function amount() {
  const raw = Number(sumInput.value);
  const value = Number.isFinite(raw) ? Math.max(0, Math.round(raw)) : 0;
  return value.toLocaleString('ru-RU');
}

function syncInvite() {
  elHolder.textContent = nums[who] + ' · HVH';
  rcptWho.textContent = who;
  rcptSum.textContent = `${amount()} ₽`;
  invite.textContent = [
    'СКИТ',
    who,
    `${amount()} ₽`,
    `${bankSelect.value}, карта ${group(card.num)}`,
    `срок ${card.exp}, CVV ${card.cvv}`,
    `комментарий: ${commentInput.value.trim() || 'без комментария'}`,
    '',
    'скинь и пришли скрин перевода'
  ].join('\n');

  const text = invite.textContent;
  sendInvite.href = `https://t.me/share/url?url=${encodeURIComponent(location.href.split('#')[0])}&text=${encodeURIComponent(text)}`;
}

document.querySelectorAll('input[name="who"]').forEach((radio) => {
  radio.addEventListener('change', () => {
    who = radio.value;
    syncInvite();
  });
});

sumInput.addEventListener('input', syncInvite);
sumInput.addEventListener('blur', () => {
  if (!sumInput.value || Number(sumInput.value) < 500) sumInput.value = '500';
  syncInvite();
});

commentInput.addEventListener('input', syncInvite);
bankSelect.addEventListener('change', makeCard);

document.getElementById('gen').addEventListener('click', makeCard);

document.getElementById('copyInvite').addEventListener('click', async () => {
  const text = invite.textContent;
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    const field = document.createElement('textarea');
    field.value = text;
    field.style.position = 'fixed';
    field.style.opacity = '0';
    document.body.appendChild(field);
    field.select();
    document.execCommand('copy');
    field.remove();
  }
  status.textContent = 'скит-инвайт скопирован';
  setTimeout(() => { status.textContent = ''; }, 2400);
});

makeCard();
