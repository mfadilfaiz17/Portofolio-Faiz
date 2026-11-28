// Filter portofolio, modal detail proyek, dan slider gambar.
// Bergantung pada global: projectsData (data/projects.js), translations (data/translations.js), currentLang (modules/language.js).

function initPortfolioFilter() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    const portCards = document.querySelectorAll('.port-card');

    if (filterBtns.length === 0) return;

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            const filterValue = btn.getAttribute('data-filter');

            let visibleCount = 0;

            portCards.forEach(card => {
                const cardCategory = card.getAttribute('data-category');
                const isMatch = (filterValue === 'all' || cardCategory === filterValue);

                if (isMatch) {
                    if (filterValue === 'all' && visibleCount >= 6) {
                        card.style.display = 'none';
                        card.style.pointerEvents = 'none';
                        card.removeAttribute('data-aos');
                    } else {
                        card.style.display = 'flex';
                        card.style.pointerEvents = 'auto';
                        card.setAttribute('data-aos', 'fade-up');
                        card.style.opacity = '';
                        card.style.transform = '';
                        visibleCount++;
                    }
                } else {
                    card.style.display = 'none';
                    card.style.pointerEvents = 'none';
                    card.removeAttribute('data-aos');
                }
            });

            setTimeout(() => {
                if (typeof AOS !== 'undefined') {
                    AOS.refresh();
                }
            }, 50);
        });
    });

    const btnAll = document.querySelector('.filter-btn[data-filter="all"]');
    if (btnAll) {
        btnAll.click();
    }
}

function initProjectModal() {
    const projectModal = document.getElementById('project-modal');

    if (!projectModal) return;

    const modalTitle = document.getElementById('modal-title');
    const modalDesc = document.getElementById('modal-desc');
    const modalImg = document.getElementById('modal-image');
    const slideNext = document.getElementById('slider-next');
    const slidePrev = document.getElementById('slider-prev');
    const sliderCounter = document.getElementById('modal-slider-counter');
    const modalCloseBtn = document.getElementById('modal-close-btn');
    const modalGithub = document.getElementById('modal-github');
    const clickableCards = document.querySelectorAll('.clickable-card');

    let currentImages = [];
    let currentImageIndex = 0;

    function updateModalImage() {
        if (currentImages && currentImages.length > 0 && modalImg) {
            modalImg.src = currentImages[currentImageIndex];

            if (sliderCounter) {
                sliderCounter.textContent = `${currentImageIndex + 1} / ${currentImages.length}`;
            }

            if (currentImages.length <= 1) {
                if (slideNext) slideNext.style.display = 'none';
                if (slidePrev) slidePrev.style.display = 'none';
            } else {
                if (slidePrev) {
                    slidePrev.style.display = (currentImageIndex === 0) ? 'none' : 'flex';
                }
                if (slideNext) {
                    slideNext.style.display = (currentImageIndex === currentImages.length - 1) ? 'none' : 'flex';
                }
            }
        }
    }

    clickableCards.forEach(card => {
        card.addEventListener('click', () => {
            const projectId = card.getAttribute('data-project-id');
            const data = projectsData[projectId];

            if (data) {
                if (modalTitle) {
                    const titleKey = `modal_${projectId.replace(/-/g, '_')}_title`;
                    modalTitle.setAttribute('data-i18n', titleKey);
                    modalTitle.innerHTML = translations[currentLang][titleKey] || data.title;
                }
                if (modalDesc) {
                    const descKey = `modal_${projectId.replace(/-/g, '_')}_desc`;
                    modalDesc.setAttribute('data-i18n', descKey);
                    modalDesc.innerHTML = translations[currentLang][descKey] || data.desc;
                }

                currentImages = data.images || [];

                if (modalGithub) {
                    if (data.github && data.github !== "#") {
                        modalGithub.style.display = "inline-flex";
                        modalGithub.href = data.github;
                    } else {
                        modalGithub.style.display = "none";
                    }
                }
            } else {
                if (modalTitle) {
                    modalTitle.removeAttribute('data-i18n');
                    modalTitle.textContent = card.querySelector('h3').textContent;
                }
                if (modalDesc) {
                    modalDesc.removeAttribute('data-i18n');
                    modalDesc.textContent = card.querySelector('p').textContent;
                }
                currentImages = [card.querySelector('img').src];
                if (modalGithub) modalGithub.style.display = "none";
            }

            currentImageIndex = 0;
            updateModalImage();
            projectModal.classList.remove('hidden');
        });
    });

    // Tombol Slider Kanan (Next)
    if (slideNext) {
        slideNext.addEventListener('click', () => {
            if (currentImageIndex < currentImages.length - 1) {
                currentImageIndex++;
                updateModalImage();
            }
        });
    }

    // Tombol Slider Kiri (Prev)
    if (slidePrev) {
        slidePrev.addEventListener('click', () => {
            if (currentImageIndex > 0) {
                currentImageIndex--;
                updateModalImage();
            }
        });
    }

    if (modalCloseBtn) {
        modalCloseBtn.addEventListener('click', () => {
            projectModal.classList.add('hidden');
        });
    }

    projectModal.addEventListener('click', (e) => {
        if (e.target === projectModal) {
            projectModal.classList.add('hidden');
        }
    });
}
