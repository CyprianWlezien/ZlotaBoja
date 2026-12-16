(() => {
  const categories = window.NeonData ? NeonData.getCategories() : [];
  const requested = Number(new URLSearchParams(location.search).get('category') ?? 0);
  const index = Number.isInteger(requested) && requested >= 0 && requested < categories.length ? requested : 0;
  const category = categories[index];
  if (!category) {
    document.querySelector('#category-title').textContent = 'Brak kategorii';
    document.querySelector('.category-subtitle').textContent = 'Dodaj kategorie w panelu administratora.';
    document.querySelector('#next-link').hidden = true;
    return;
  }
  const escapeText = value => String(value || '').replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
  function youtubeId(value) {
    try {
      const url = new URL(value);
      if (!['https:', 'http:'].includes(url.protocol)) return null;
      let id;
      if (url.hostname === 'youtu.be') id = url.pathname.split('/')[1];
      else if (['youtube.com','www.youtube.com','m.youtube.com','youtube-nocookie.com','www.youtube-nocookie.com'].includes(url.hostname)) {
        const parts = url.pathname.split('/');
        id = ['shorts','embed','live'].includes(parts[1]) ? parts[2] : url.pathname === '/watch' ? url.searchParams.get('v') : null;
      }
      return /^[\w-]{11}$/.test(id || '') ? id : null;
    } catch { return null; }
  }
  function media(nominee) {
    const id = youtubeId(nominee.video);
    if (id) return `<iframe src="https://www.youtube-nocookie.com/embed/${id}" title="Film: ${escapeText(nominee.name)}" allow="encrypted-media; picture-in-picture; fullscreen" allowfullscreen loading="lazy"></iframe>`;
    if (nominee.video) return `<video src="${escapeText(nominee.video)}" poster="${escapeText(nominee.image)}" controls preload="metadata" playsinline aria-label="Film ${escapeText(nominee.name)}"></video>`;
    if (nominee.image) return `<img src="${escapeText(nominee.image)}" alt="${escapeText(nominee.name)}">`;
    return escapeText(nominee.name.replace(/[^A-Za-zĄĆĘŁŃÓŚŹŻ0-9]/g, '').slice(0, 2).toUpperCase());
  }
  document.title = `${category.title} — pokaz filmów — Złota Boja`;
  document.querySelector('#category-title').textContent = category.title.toLocaleUpperCase('pl');
  document.querySelector('#category-number').textContent = `KATEGORIA ${String(index + 1).padStart(2, '0')}`;
  document.querySelector('#progress').textContent = `${String(index + 1).padStart(2, '0')} / ${String(categories.length).padStart(2, '0')}`;
  document.querySelector('#nominees').innerHTML = category.nominees.map(nominee => `<article class="nominee nominee-card"><div class="avatar" style="--card-color:${escapeText(nominee.color)}">${media(nominee)}</div><div class="nominee-pick"><span class="nominee-name">${escapeText(nominee.name)}</span></div></article>`).join('');
  const cards = document.querySelectorAll('#nominees .nominee-card');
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
  const back = document.querySelector('#back-link');
  if (index > 0) { back.href = `projector.html?category=${index - 1}`; back.textContent = '← POPRZEDNIA KATEGORIA'; }
  const next = document.querySelector('#next-link');
  if (index < categories.length - 1) next.href = `projector.html?category=${index + 1}`;
  else { next.href = 'projector.html?category=0'; next.textContent = 'OD POCZĄTKU ↺'; }
})();
