const names = ['Website design and development', 'Growth marketing', 'Organic and growth marketing'];
const buttons = document.querySelectorAll('.asks button');
const cards = document.querySelectorAll('article');
buttons.forEach(btn => btn.onclick = () => {
  const i = Number(btn.dataset.s);
  buttons.forEach(b => b.classList.toggle('on', b === btn));
  cards.forEach((c, n) => c.classList.toggle('on', n === i));
  document.getElementById('answer').textContent = 'Start with ' + names[i] + '.';
});
