// Submit form kontak via Formspree (AJAX).

function initContactForm() {
    const contactForm = document.getElementById('contact-form');

    if (!contactForm) return;

    contactForm.addEventListener('submit', async function(e) {
        e.preventDefault();

        const submitBtn = contactForm.querySelector('button[type="submit"]');
        const originalBtnText = submitBtn.innerHTML;

        // 1. Ubah teks tombol menjadi "Loading" saat sedang memproses
        submitBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i>';
        submitBtn.disabled = true;

        const formData = new FormData(contactForm);

        try {
            // 2. Kirim data secara diam-diam (background)
            const response = await fetch(contactForm.action, {
                method: 'POST',
                body: formData,
                headers: {
                    'Accept': 'application/json'
                }
            });

            if (response.ok) {
                // 3. JIKA BERHASIL: BERSIHKAN FORM (RESET)
                contactForm.reset();

                // Ubah tombol jadi warna hijau jika sukses
                submitBtn.innerHTML = '<i class="fa-solid fa-check"></i>';
                submitBtn.style.backgroundColor = '#4CAF50';
                submitBtn.style.color = '#fff';

                // Tombol kembali ke semula
                setTimeout(() => {
                    submitBtn.innerHTML = originalBtnText;
                    submitBtn.style.backgroundColor = '';
                    submitBtn.style.color = '';
                    submitBtn.disabled = false;
                }, 3000);

            } else {
                alert("Oops! Ada masalah saat mengirim pesan.");
                submitBtn.innerHTML = originalBtnText;
                submitBtn.disabled = false;
            }
        } catch (error) {
            alert("Oops! Gagal mengirim. Cek koneksi internetmu.");
            submitBtn.innerHTML = originalBtnText;
            submitBtn.disabled = false;
        }
    });
}
