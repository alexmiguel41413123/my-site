// Variáveis do 3D e Modais
const modalCloseTimers = new WeakMap();
function openModal(id) {
    const modal = document.getElementById(id);
    if(!modal) return;
    clearTimeout(modalCloseTimers.get(modal));
    modalCloseTimers.delete(modal);
    modal.classList.remove('hidden');
    setTimeout(() => {
        modal.classList.remove('opacity-0');
        modal.classList.add('opacity-100');
    }, 10);
}

function closeModal(id) {
    const modal = document.getElementById(id);
    if(!modal) return;
    modal.classList.remove('opacity-100');
    modal.classList.add('opacity-0');
    clearTimeout(modalCloseTimers.get(modal));
    const closeTimer = setTimeout(() => {
        modal.classList.add('hidden');
        modalCloseTimers.delete(modal);
    }, 300);
    modalCloseTimers.set(modal, closeTimer);
}

// Efeito 3D nos Cards e Parallax
document.addEventListener('mousemove', (e) => {
    const x = (window.innerWidth / 2 - e.clientX) / 50;
    const y = (window.innerHeight / 2 - e.clientY) / 50;
    document.querySelectorAll('.valo-agent').forEach(el => {
        const speed = el.dataset.speed || 0.05;
        el.style.transform = `perspective(1000px) translate3d(${x * speed * 50}px, ${y * speed * 50}px, 0) rotateX(${y * speed * 5}deg) rotateY(${x * speed * 5}deg)`;
    });
});

const cards = document.querySelectorAll('.card-3d');
cards.forEach(card => {
    card.addEventListener('mousemove', e => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        card.style.transform = `perspective(1000px) rotateX(${((y - centerY) / centerY) * -15}deg) rotateY(${((x - centerX) / centerX) * 15}deg) scale3d(1.05, 1.05, 1.05)`;
        card.style.setProperty('--mouse-x', `${(x / rect.width) * 100}%`);
        card.style.setProperty('--mouse-y', `${(y / rect.height) * 100}%`);
    });
    card.addEventListener('mouseleave', () => {
        card.style.transform = `perspective(1000px) rotateX(0) rotateY(0) scale3d(1, 1, 1)`;
    });
});

