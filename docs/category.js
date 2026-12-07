if (!localStorage.getItem('neon-awards-username')) location.replace('index.html');
for (const stylesheet of ['theme.css', 'media.css', 'ballot.css']) { const link = document.createElement('link'); link.rel = 'stylesheet'; link.href = stylesheet; document.head.append(link); }
const categories = window.NeonData ? NeonData.getCategories() : [];
const params = new URLSearchParams(location.search);
const legacyIndex = document.body.dataset.category;
const index = Number(params.get('category') ?? legacyIndex ?? 0);
const category = categories[index];
const picks = JSON.parse(localStorage.getItem('neon-awards-votes') || '{}');
const initials = name => name.replace(/[^A-Za-zĄĆĘŁŃÓŚŹŻ0-9]/g, '').slice(0, 2).toUpperCase();
function renderBallot() {
  document.querySelector('#ballot-nav')?.remove();
  const complete = categories.reduce((total, item, i) => total + (picks[i] !== undefined && item.nominees[picks[i]] ? 1 : 0), 0);
  const panel = document.createElement('aside'); panel.id = 'ballot-nav'; panel.className = 'ballot-panel'; panel.setAttribute('aria-label', 'Nawigacja kategorii głosowania');
  panel.innerHTML = `<div class="ballot-top"><span>STATUS GŁOSÓW</span><button type="button" class="ballot-close" aria-label="Zwiń panel">−</button></div><div class="ballot-grid">${categories.map((item, i) => `<a class="ballot-item ${i === index ? 'current' : ''} ${picks[i] !== undefined && item.nominees[picks[i]] ? 'done' : ''}" href="category.html?category=${i}" data-category="${item.title}" aria-label="Kategoria ${i + 1}: ${item.title}${picks[i] !== undefined ? ', głos oddany' : ', oczekuje na głos'}"><span>${i + 1}</span></a>`).join('')}</div><p class="ballot-footer"><strong>${complete}</strong> z ${categories.length} zagłosowanych</p>`;
  panel.querySelector('.ballot-close').addEventListener('click', () => { panel.classList.toggle('collapsed'); }); document.body.append(panel);
}
if (!category) { location.href = 'home.html'; } else {
  const title = category.title.replace(' ', '<br><em>') + '</em>';
  document.querySelector('#category-title').innerHTML = title;
  document.title = `${category.title} — Neon Awards`;
  const progress = document.querySelector('#progress'); if (progress) progress.textContent = `KROK ${String(index + 1).padStart(2,'0')} / ${String(categories.length).padStart(2,'0')}`;
  const number = document.querySelector('#category-number'); if (number) number.textContent = `KATEGORIA ${String(index + 1).padStart(2,'0')}`;
  document.querySelectorAll('a[href="index.html"]').forEach(link => link.href = 'home.html'); const back = document.querySelector('#back-link'); if (back && index > 0) { back.href = `category.html?category=${index - 1}`; back.textContent = '← POPRZEDNIA KATEGORIA'; }
  const nominees = document.querySelector('#nominees'); const status = document.querySelector('#selection-status'); const next = document.querySelector('#next-button');
  function media(nominee) { if (nominee.video) return `<video src="${nominee.video}" poster="${nominee.image || ''}" controls preload="metadata" playsinline aria-label="Film kandydata ${nominee.name}"></video>`; if (nominee.image) return `<img src="${nominee.image}" alt="Zdjęcie kandydata ${nominee.name}">`; return initials(nominee.name); }
  function render() { nominees.innerHTML = category.nominees.map((nominee, i) => `<button class="nominee" type="button" data-nominee="${i}" aria-pressed="${picks[index] === i}"><span class="avatar" style="--card-color:${nominee.color}">${media(nominee)}<i class="check">✓</i></span><span class="nominee-name">${nominee.name}</span></button>`).join(''); const picked = picks[index]; next.disabled = picked === undefined; status.textContent = picked === undefined ? 'WYBIERZ KANDYDATA' : `WYBRANO: ${category.nominees[picked].name.toUpperCase()}`; renderBallot(); }
  nominees.addEventListener('click', event => { if (event.target.closest('video')) return; const button = event.target.closest('.nominee'); if (!button) return; picks[index] = Number(button.dataset.nominee); localStorage.setItem('neon-awards-votes', JSON.stringify(picks)); render(); });
  next.addEventListener('click', () => { location.href = index === categories.length - 1 ? 'summary.html' : `category.html?category=${index + 1}`; }); render();
}
