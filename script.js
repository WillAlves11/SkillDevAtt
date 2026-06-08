// Carrossel de Cima (Hero)
const swiperHero = new Swiper('.mySwiper', {
    loop: true,
    speed: 1000,
    autoplay: {
        delay: 5000,
        disableOnInteraction: false,
    },
    pagination: {
        el: '.hero-pagination',
        clickable: true,
    },
});

// Carrossel da Equipe
const swiperTeam = new Swiper('.teamSwiper', {
    effect: 'coverflow',
    grabCursor: true,
    centeredSlides: true,
    loop: true,
    slidesPerView: 'auto',
    speed: 800,
    coverflowEffect: {
        rotate: 0,
        stretch: 0,
        depth: 150,
        modifier: 2.5,
        slideShadows: false,
    },
    autoplay: {
        delay: 3000,
        disableOnInteraction: false,
    },
    navigation: {
        nextEl: '.team-swiper-button-next',
        prevEl: '.team-swiper-button-prev',
    },
    pagination: {
        el: '.team-swiper-pagination',
        clickable: true,
    },
    breakpoints: {
        320: { slidesPerView: 1.2 },
        768: { slidesPerView: 2.5 },
        1024: { slidesPerView: 3 }
    }
});

// Permitir cliques nos links das redes sociais
document.querySelectorAll('.team-social a').forEach(link => {
    link.addEventListener('click', function(e) {
        e.stopPropagation();
    });
});

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener("click", function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute("href"));
        if (target) {
            target.scrollIntoView({ behavior: "smooth" });
        }
    });
});


AOS.init({
    duration: 1000,
    once: true,
    easing: 'ease-out-quad',
    offset: 120,
});


window.addEventListener('load', function() {
    const logado = localStorage.getItem('estaLogado');
    const nome = localStorage.getItem('usuarioTCC');

    const visitanteBox = document.getElementById('visitante-box');
    const usuarioBox = document.getElementById('usuario-box');
    const nomeUsuario = document.getElementById('nome-usuario');

   
    if (visitanteBox && usuarioBox) {
        if (logado === 'true' && nome) {
            
            visitanteBox.style.display = 'none';
            
           
            usuarioBox.style.display = 'flex'; 
            nomeUsuario.innerText = "Olá, " + nome;
        } else {
           
            visitanteBox.style.display = 'flex';
            usuarioBox.style.display = 'none';
        }
    }
});


function deslogar() {
    localStorage.removeItem('estaLogado'); 
    window.location.reload(); 
}

// Localizacao
function abrirRota(modo = null, elemento = null) {

    if (modo) {
        modoSelecionado = modo;

        document.querySelectorAll(".transport-options button")
            .forEach(btn => btn.classList.remove("active"));

        if (elemento) {
            elemento.classList.add("active");
        }
    }

    const destino = "-23.5916207,-46.6879954";

    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
            function(position) {

                const lat = position.coords.latitude;
                const lng = position.coords.longitude;

                const url = `https://www.google.com/maps/dir/?api=1&origin=${lat},${lng}&destination=${destino}&travelmode=${modoSelecionado}`;

                window.open(url, "_blank");
            },
            function() {
                const fallback = `https://www.google.com/maps/dir/?api=1&destination=${destino}&travelmode=${modoSelecionado}`;
                window.open(fallback, "_blank");
            }
        );
    } else {
        const fallback = `https://www.google.com/maps/dir/?api=1&destination=${destino}&travelmode=${modoSelecionado}`;
        window.open(fallback, "_blank");
    }
}

// Efeito no navbar
const header = document.getElementById('header');

window.addEventListener('scroll', function() {
    if (window.scrollY > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});

document.addEventListener("DOMContentLoaded", () => {

    const menuToggle = document.getElementById("menu-toggle");
    const navMenu = document.getElementById("nav-menu");

    menuToggle.addEventListener("click", () => {

        menuToggle.classList.toggle("active");
        navMenu.classList.toggle("active");

    });

});
