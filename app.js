document.addEventListener('DOMContentLoaded', () => {
    // --- LÓGICA GLOBAL (se ejecuta en todas las páginas) ---
    // 1. Menú Hamburguesa
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.querySelector('nav.menu');
    if (hamburger && navMenu) {
        hamburger.addEventListener('click', () => {
            navMenu.classList.toggle('open');
            document.body.classList.toggle('menu-open');
        });
    }

    // --- LÓGICA ESPECÍFICA POR PÁGINA ---

    // 2. Lógica para la página de INICIO (hero slider)
    if (document.querySelector('.hero-slider')) {
        const slides = document.querySelectorAll('.hero-slider .slide');
        let currentSlide = 0;
        if (slides.length > 0) {
            slides[currentSlide].classList.add('active');
            setInterval(() => {
                slides[currentSlide].classList.remove('active');
                currentSlide = (currentSlide + 1) % slides.length;
                slides[currentSlide].classList.add('active');
            }, 5000);
        }
    }

    // 3. Lógica para la página de INVENTARIO (buscador/filtros)
    if (document.querySelector('.buscador-container')) {
        ["buscador", "marca", "transmision", "precioMin", "precioMax"].forEach(id => {
            const el = document.getElementById(id);
            if(el) el.addEventListener("input", filterCars);
        });
        filterCars();
    }

    // 4. Lógica para la página de DETALLE DE AUTO (carga dinámica)
    if (document.querySelector('.detalle-visual') && typeof carDatabase !== 'undefined') {
        const urlParams = new URLSearchParams(window.location.search);
        const carId = urlParams.get('id');
        if (carId) {
            const carData = carDatabase.find(car => car.id === carId);
            if (carData) {
                loadAutoData(carData);
            } else {
                document.querySelector('.detalle-visual').innerHTML = `<div style="text-align: center; padding: 4rem 1rem;"><a href="inventario.html" class="btn-volver">← Volver al inventario</a><h1 style="color: #ffd600; margin-top: 1.5rem;">Vehículo no encontrado</h1><p>El vehículo que buscas no existe o ha sido removido.</p></div>`;
            }
        }
    }
    
    // 5. Lógica para la página de CONTACTO (EmailJS)
    if (document.getElementById('form-contacto')) {
        (function(){
            emailjs.init("XVjMjK70xGJS66aAh"); // Tu Public Key de EmailJS
        })();
        const form = document.getElementById('form-contacto');
        form.addEventListener('submit', function(event) {
            event.preventDefault();
            const btnEnviar = document.getElementById('btn-enviar');
            btnEnviar.disabled = true;
            btnEnviar.textContent = "Enviando...";
            emailjs.sendForm('service_1ybiqqo', 'template_6rme3w9', this)
                .then(() => {
                    document.getElementById('mensaje-exito').style.display = 'block';
                    setTimeout(() => document.getElementById('mensaje-exito').style.display = 'none', 5000);
                    form.reset();
                }, (error) => {
                    document.getElementById('mensaje-error').style.display = 'block';
                    setTimeout(() => document.getElementById('mensaje-error').style.display = 'none', 5000);
                })
                .finally(() => {
                    btnEnviar.disabled = false;
                    btnEnviar.textContent = "Enviar Mensaje";
                });
        });
    }

    // 6. Lógica para la página SOBRE NOSOTROS (sliders y animaciones)
    if (document.querySelector('.about-section')) {
        // Inicializar AOS (animaciones al hacer scroll)
        if (window.AOS) {
            AOS.init({ duration: 700, once: true });
        }
        // Slider de Galería
        const galleryImages = document.querySelectorAll('.about-gallery-slider img');
        let galleryIndex = 0;
        if (galleryImages.length > 0) {
            const showImage = (index) => {
                galleryImages.forEach(img => img.classList.remove('active'));
                galleryImages[index].classList.add('active');
            };
            showImage(galleryIndex);
            setInterval(() => {
                galleryIndex = (galleryIndex + 1) % galleryImages.length;
                showImage(galleryIndex);
            }, 4000);
        }
        // Slider de Testimonios
        const testimonialSlides = document.querySelectorAll('.testimonial-slide');
        let testimonialIndex = 0;
        if(testimonialSlides.length > 0) {
            const showTestimonial = (idx) => {
                testimonialSlides.forEach((slide, i) => slide.classList.toggle('active', i === idx));
            };
            showTestimonial(testimonialIndex);
            document.querySelector('.testimonial-next')?.addEventListener('click', () => {
                testimonialIndex = (testimonialIndex + 1) % testimonialSlides.length;
                showTestimonial(testimonialIndex);
            });
            document.querySelector('.testimonial-prev')?.addEventListener('click', () => {
                testimonialIndex = (testimonialIndex - 1 + testimonialSlides.length) % testimonialSlides.length;
                showTestimonial(testimonialIndex);
            });
        }
    }
});

// --- FUNCIONES AUXILIARES (usadas por las lógicas de arriba) ---

function filterCars() {
    const query = (document.getElementById("buscador").value || '').toLowerCase();
    const marca = (document.getElementById("marca").value || '').toLowerCase();
    const transmision = (document.getElementById("transmision").value || '').toLowerCase();
    const precioMin = parseInt(document.getElementById("precioMin").value.replace(/[^\d]/g, '')) || 0;
    const precioMax = parseInt(document.getElementById("precioMax").value.replace(/[^\d]/g, '')) || Infinity;

    const cards = document.querySelectorAll(".auto-card");
    let visibleCount = 0;

    cards.forEach(card => {
        const cardModel = (card.dataset.modelo || '').toLowerCase();
        const cardMarca = (card.dataset.marca || '').toLowerCase();
        const cardTransmision = (card.dataset.transmision || '').toLowerCase();
        const cardPrecio = parseInt(card.dataset.precio) || 0;

        const matchesQuery = cardModel.includes(query);
        const matchesMarca = !marca || cardMarca === marca;
        const matchesTransmision = !transmision || cardTransmision.startsWith(transmision);
        const matchesPrecio = cardPrecio >= precioMin && cardPrecio <= precioMax;

        if (matchesQuery && matchesMarca && matchesTransmision && matchesPrecio) {
            card.style.display = "block";
            visibleCount++;
        } else {
            card.style.display = "none";
        }
    });

    const noResults = document.getElementById("no-results");
    if (noResults) {
        noResults.classList.toggle('hide', visibleCount === 0);
    }
}

function resetBuscador() {
    document.getElementById("buscador").value = "";
    document.getElementById("marca").value = "";
    document.getElementById("transmision").value = "";
    document.getElementById("precioMin").value = "";
    document.getElementById("precioMax").value = "";
    filterCars();
}

function loadAutoData(autoData) {
    document.title = `${autoData.nombre} ${autoData.ano} | AutoVentas M3`;
    document.querySelector('meta[name="description"]').content = autoData.descripcion.substring(0, 155);
    document.getElementById('auto-name').innerHTML = `${autoData.nombre} <span class="auto-year">${autoData.ano}</span>`;
    document.getElementById('auto-description').innerHTML = autoData.descripcion;

    const fichaTecnicaContainer = document.getElementById('ficha-tecnica');
    fichaTecnicaContainer.innerHTML = '';
    autoData.fichaTecnica.forEach(item => {
        const div = document.createElement('div');
        div.className = 'ficha-item';
        div.innerHTML = `<i class="${item.icono}"></i> ${item.texto}`;
        fichaTecnicaContainer.appendChild(div);
    });
    initializeGallery(autoData);
}

function initializeGallery(autoData) {
    const swiperWrapper = document.getElementById('swiper-images');
    const thumbsGallery = document.getElementById('thumbs-gallery');
    if (!swiperWrapper || !thumbsGallery) return;

    swiperWrapper.innerHTML = '';
    thumbsGallery.innerHTML = '';

    autoData.imagenes.forEach((img, index) => {
        const slide = document.createElement('div');
        slide.className = 'swiper-slide';
        slide.innerHTML = `<a href="${img.src}" class="glightbox" data-gallery="auto"><img src="${img.src}" alt="${img.alt}" loading="lazy"></a>`;
        swiperWrapper.appendChild(slide);

        const thumb = document.createElement('img');
        thumb.src = img.thumb;
        thumb.alt = img.alt;
        thumb.setAttribute('data-slide', index);
        if (index === 0) thumb.classList.add('active');
        thumbsGallery.appendChild(thumb);
    });

    const swiper = new Swiper('.swiper', {
        loop: true,
        pagination: { el: '.swiper-pagination', clickable: true },
        navigation: { nextEl: '.swiper-button-next', prevEl: '.swiper-button-prev' },
        on: {
            slideChange: function () {
                const activeIndex = this.realIndex;
                document.querySelectorAll('#thumbs-gallery img').forEach(t => t.classList.remove('active'));
                const activeThumb = document.querySelector(`#thumbs-gallery img[data-slide='${activeIndex}']`);
                if (activeThumb) activeThumb.classList.add('active');
            }
        }
    });

    document.querySelectorAll('#thumbs-gallery img').forEach((thumb) => {
        thumb.addEventListener('click', () => {
            swiper.slideToLoop(parseInt(thumb.dataset.slide));
        });
    });

    GLightbox({ selector: '.glightbox' });
}