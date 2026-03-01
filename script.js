document.addEventListener('DOMContentLoaded', () => {

  const myModal = document.getElementById('nutrition-modal');
  const closeBtn = document.getElementById('close-modal');

  const cards = document.querySelectorAll('.menu-card');

  cards.forEach((card) => {
    card.addEventListener('click', () => {
      myModal.classList.remove('hidden');
    });

    card.querySelectorAll('a').forEach((a) => {
      a.addEventListener('click', (e) => e.stopPropagation());
    });
  });

  closeBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    myModal.classList.add('hidden');
  });

  myModal.addEventListener('click', (e) => {
    if (e.target === myModal) {
      myModal.classList.add('hidden');
    }
  });

  const orderLink = myCard.querySelector('a');
  if (orderLink) {
    orderLink.addEventListener('click', (e) => e.stopPropagation());
  }
});