// 1. Menú Hamburguesa
const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');

menuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    // Cambiar icono
    const icon = menuToggle.querySelector('i');
    if (navLinks.classList.contains('active')) {
        icon.classList.remove('fa-bars');
        icon.classList.add('fa-times');
    } else {
        icon.classList.remove('fa-times');
        icon.classList.add('fa-bars');
    }
});

// 2. Scroll Suave y Cerrar menú al hacer clic
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
        if(navLinks.classList.contains('active')){
            navLinks.classList.remove('active');
            menuToggle.querySelector('i').classList.remove('fa-times');
            menuToggle.querySelector('i').classList.add('fa-bars');
        }
    });
});

// 3. Filtro de Galería
const filterButtons = document.querySelectorAll('.btn-filter');
const galleryItems = document.querySelectorAll('.gallery-item');

filterButtons.forEach(button => {
    button.addEventListener('click', () => {
        filterButtons.forEach(btn => btn.classList.remove('active'));
        button.classList.add('active');

        const filterValue = button.getAttribute('data-filter');

        galleryItems.forEach(item => {
            if (filterValue === 'all' || item.getAttribute('data-category') === filterValue) {
                item.classList.remove('hide');
                item.classList.add('show');
            } else {
                item.classList.add('hide');
                item.classList.remove('show');
            }
        });
    });
});

// 4. Modal de Promoción (Pop-up)
const modal = document.getElementById('promoModal');
const closeBtn = document.querySelector('.close-btn');
const modalActionBtn = document.getElementById('btn-modal-action');

// Mostrar modal automáticamente después de 4 segundos
setTimeout(() => {
    modal.style.display = 'flex';
}, 4000);

closeBtn.addEventListener('click', () => {
    modal.style.display = 'none';
});

modalActionBtn.addEventListener('click', () => {
    modal.style.display = 'none';
});

// Cerrar si clic fuera del contenido
window.addEventListener('click', (e) => {
    if (e.target == modal) {
        modal.style.display = 'none';
    }
});

// 5. Scroll Reveal (Animación al bajar)
const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = 1;
            entry.target.style.transform = 'translateY(0)';
        }
    });
});

const hiddenElements = document.querySelectorAll('.sede-card, .card-info, .section-title');
hiddenElements.forEach((el) => {
    el.style.opacity = 0;
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'all 0.8s ease-out';
    observer.observe(el);
});