if (!localStorage.getItem('neon-awards-username')) location.replace('index.html');
const themeStyles = document.createElement('link'); themeStyles.rel = 'stylesheet'; themeStyles.href = 'theme.css'; document.head.append(themeStyles);
document.querySelectorAll('a[href="index.html"]').forEach(link => link.href = 'home.html'); const categories = NeonData.getCategories();
const picks = JSON.parse(localStorage.getItem('neon-awards-votes') || '{}');
const list = document.querySelector('#summary-list'); const submit = document.querySelector('#submit-votes');
list.innerHTML = categories.map((category, i) => `<div class="summary-choice"><span class="mono">${String(i + 1).padStart(2,'0')}</span><strong>${category.title}</strong><span>${picks[i] === undefined || !category.nominees[picks[i]] ? 'NIE WYBRANO' : category.nominees[picks[i]].name}</span></div>`).join('');
const complete = categories.length > 0 && categories.every((category, i) => picks[i] !== undefined && category.nominees[picks[i]]);
submit.disabled = !complete; if (!complete) submit.textContent = 'UZUPEŁNIJ GŁOSY';
submit.addEventListener('click', () => { location.href = 'login.html?submit=1'; });
