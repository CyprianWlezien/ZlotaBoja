if (!localStorage.getItem('neon-awards-username')) location.replace('index.html');
for (const stylesheet of ['theme.css', 'media.css', 'category-marine.css']) { const link = document.createElement('link'); link.rel = 'stylesheet'; link.href = stylesheet; document.head.append(link); }
const categories = window.NeonData ? NeonData.getCategories() : [];
const params = new URLSearchParams(location.search);
const legacyIndex = document.body.dataset.category;
const index = Number(params.get('category') ?? legacyIndex ?? 0);
const category = categories[index];
const picks = JSON.parse(localStorage.getItem('neon-awards-votes') || '{}');
const initials = name => name.replace(/[^A-Za-zĄĆĘŁŃÓŚŹŻ0-9]/g, '').slice(0, 2).toUpperCase();
const escapeText = value => String(value || '').replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
function youtubeId(value) { try { const url = new URL(value); if (!['https:', 'http:'].includes(url.protocol)) return null; let id; if (url.hostname === 'youtu.be') id = url.pathname.split('/')[1]; else if (['youtube.com','www.youtube.com','m.youtube.com','youtube-nocookie.com','www.youtube-nocookie.com'].includes(url.hostname)) { const parts = url.pathname.split('/'); id = ['shorts','embed','live'].includes(parts[1]) ? parts[2] : url.pathname === '/watch' ? url.searchParams.get('v') : null; } return /^[\w-]{11}$/.test(id || '') ? id : null; } catch { return null; } }
if (!category) { location.href = 'home.html'; } else {
  document.querySelector('#category-title').textContent = category.title.toLocaleUpperCase('pl');
  document.title = `${category.title} — Złota Boja`;
  const progress = document.querySelector('#progress'); if (progress) progress.textContent = `KROK ${String(index + 1).padStart(2,'0')} / ${String(categories.length).padStart(2,'0')}`;
  const number = document.querySelector('#category-number'); if (number) number.textContent = `KATEGORIA ${String(index + 1).padStart(2,'0')}`;
  document.querySelectorAll('a[href="index.html"]').forEach(link => link.href = 'home.html'); const back = document.querySelector('#back-link'); if (back && index > 0) { back.href = `category.html?category=${index - 1}`; back.textContent = '← POPRZEDNIA KATEGORIA'; }
  const nominees = document.querySelector('#nominees'); const status = document.querySelector('#selection-status'); const next = document.querySelector('#next-button');
  function media(nominee) { const id = youtubeId(nominee.video); if (id) return `<iframe src="https://www.youtube-nocookie.com/embed/${id}" title="Film: ${escapeText(nominee.name)}" allow="encrypted-media; picture-in-picture; fullscreen" allowfullscreen loading="lazy"></iframe>`; if (nominee.video) return `<video src="${escapeText(nominee.video)}" poster="${escapeText(nominee.image)}" controls preload="metadata" playsinline aria-label="Film kandydata ${escapeText(nominee.name)}"></video>`; if (nominee.image) return `<img src="${escapeText(nominee.image)}" alt="Zdjęcie kandydata ${escapeText(nominee.name)}">`; return escapeText(initials(nominee.name)); }
  function render() { nominees.innerHTML = category.nominees.map((nominee, i) => `<article class="nominee nominee-card"><div class="avatar" style="--card-color:${escapeText(nominee.color)}">${media(nominee)}</div><button class="nominee-pick" type="button" data-nominee="${i}" aria-pressed="${picks[index] === i}"><span class="nominee-name">${escapeText(nominee.name)}</span><span class="pick-label">${picks[index] === i ? '✓ WYBRANO' : 'ODDAJ GŁOS'}</span></button></article>`).join(''); const picked = picks[index]; next.disabled = picked === undefined; status.textContent = picked === undefined ? 'WYBIERZ KANDYDATA' : `WYBRANO: ${category.nominees[picked].name.toUpperCase()}`; }
  nominees.addEventListener('click', event => { const button = event.target.closest('.nominee-pick'); if (!button) return; picks[index] = Number(button.dataset.nominee); localStorage.setItem('neon-awards-votes', JSON.stringify(picks)); nominees.querySelectorAll('.nominee-pick').forEach(item => { const selected = Number(item.dataset.nominee) === picks[index]; item.setAttribute('aria-pressed', String(selected)); item.querySelector('.pick-label').textContent = selected ? '✓ WYBRANO' : 'ODDAJ GŁOS'; }); next.disabled = false; status.textContent = `WYBRANO: ${category.nominees[picks[index]].name.toUpperCase()}`; });
  next.addEventListener('click', () => { location.href = index === categories.length - 1 ? 'summary.html' : `category.html?category=${index + 1}`; }); render();
  // Choose at most one matching nominee, or the extra empty option.
  const cards = nominees.querySelectorAll('.nominee-card');
  const matchingCards = Array.from(cards).filter((card, i) => /\bmorek\b/iu.test(category.nominees[i].name));
  const surpriseIndex = Math.floor(Math.random() * (matchingCards.length + 1));
  if (surpriseIndex < matchingCards.length) {
    const surprise = document.createElement('img');
    surprise.className = 'nominee-surprise';
    surprise.src = 'assets/morek-w-kasku.png';
    surprise.alt = '';
    surprise.setAttribute('aria-hidden', 'true');
    matchingCards[surpriseIndex].classList.add('has-surprise');
    matchingCards[surpriseIndex].appendChild(surprise);
  }
}
