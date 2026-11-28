// Modal "See More" sertifikat dengan animasi smooth.

function initCertificates() {
    const btnCertMore = document.getElementById('btn-cert-more');
    const certModal = document.getElementById('cert-modal');
    const certModalClose = document.getElementById('cert-modal-close');

    if (!(btnCertMore && certModal && certModalClose)) return;

    btnCertMore.addEventListener('click', () => {
        certModal.classList.add('active');
        document.body.style.overflow = 'hidden';
    });

    certModalClose.addEventListener('click', () => {
        certModal.classList.remove('active');
        document.body.style.overflow = 'auto';
    });

    certModal.addEventListener('click', (e) => {
        if (e.target === certModal) {
            certModal.classList.remove('active');
            document.body.style.overflow = 'auto';
        }
    });
}
