// Zora Agent chatbot: drag, buka/tutup, dan balasan bot.
// Bergantung pada global: translations (data/translations.js), currentLang (modules/language.js).

function initZora() {
    const zoraWrapper = document.getElementById('zora-wrapper');
    const zoraTrigger = document.getElementById('zora-trigger');
    const zoraChatbot = document.getElementById('zora-chatbot');
    const zoraClose = document.getElementById('zora-close');
    const zoraInput = document.getElementById('zora-input');
    const zoraSend = document.getElementById('zora-send');
    const zoraBody = document.getElementById('zora-body');
    const zoraHeader = document.getElementById('zora-header');

    // Elemen Baru Untuk Fitur Tambahan
    const zoraSuggestions = document.getElementById('zora-suggestions');
    const zoraLoading = document.getElementById('zora-loading');

    let isDragging = false;
    let hasMoved = false;
    let startX, startY, initialLeft, initialTop;

    function getEventCoords(e) {
        if (e.touches && e.touches.length > 0) {
            return { x: e.touches[0].clientX, y: e.touches[0].clientY };
        }
        return { x: e.clientX, y: e.clientY };
    }

    function startDrag(e) {
        if (e.type === 'mousedown' && e.button !== 0) return;
        if (e.target.closest('#zora-close') || e.target.closest('#zora-input') || e.target.closest('#zora-send') || e.target.closest('.zora-suggestions')) return;
        if (e.type === 'mousedown') e.preventDefault();

        isDragging = true;
        hasMoved = false;

        const coords = getEventCoords(e);
        const rect = zoraWrapper.getBoundingClientRect();
        zoraWrapper.style.bottom = 'auto';
        zoraWrapper.style.right = 'auto';
        zoraWrapper.style.left = rect.left + 'px';
        zoraWrapper.style.top = rect.top + 'px';

        startX = coords.x;
        startY = coords.y;
        initialLeft = rect.left;
        initialTop = rect.top;
    }

    function onDragMove(e) {
        if (!isDragging) return;

        // Cegah scroll halaman hanya saat benar-benar sedang drag
        if (hasMoved && e.cancelable) e.preventDefault();

        const coords = getEventCoords(e);
        const deltaX = coords.x - startX;
        const deltaY = coords.y - startY;

        if (Math.abs(deltaX) > 8 || Math.abs(deltaY) > 8) {
            hasMoved = true;
        }

        if (!hasMoved) return;

        let newLeft = initialLeft + deltaX;
        let newTop = initialTop + deltaY;

        const wRect = zoraWrapper.getBoundingClientRect();
        const cRect = zoraChatbot.classList.contains('active') ? zoraChatbot.getBoundingClientRect() : wRect;

        const bounds = {
            left: Math.min(wRect.left, cRect.left),
            right: Math.max(wRect.right, cRect.right),
            top: Math.min(wRect.top, cRect.top),
            bottom: Math.max(wRect.bottom, cRect.bottom)
        };

        const screenW = window.innerWidth;
        const screenH = window.innerHeight;

        if (bounds.left < 0) newLeft += Math.abs(bounds.left);
        else if (bounds.right > screenW) newLeft -= (bounds.right - screenW);

        if (bounds.top < 0) newTop += Math.abs(bounds.top);
        else if (bounds.bottom > screenH) newTop -= (bounds.bottom - screenH);

        zoraWrapper.style.left = newLeft + 'px';
        zoraWrapper.style.top = newTop + 'px';
    }

    function onDragEnd(e) {
        if (!isDragging) return;
        isDragging = false;

        // Kalau touch dan tidak gerak = tap â†’ buka/tutup chat
        if (e.type === 'touchend' && !hasMoved) {
            const isTrigger = e.target.closest('#zora-trigger');
            const isClose  = e.target.closest('#zora-close');

            if (isClose) {
                zoraChatbot.classList.remove('active');
                zoraTrigger.style.visibility = 'visible';
                zoraTrigger.style.pointerEvents = 'auto';
            } else if (isTrigger && !zoraChatbot.classList.contains('active')) {
                openZoraChat();
            }
        }
    }

    function openZoraChat() {
        const wrapperRect = zoraWrapper.getBoundingClientRect();
        const chatW = 350;
        const chatH = 430;
        const screenW = window.innerWidth;
        const screenH = window.innerHeight;

        let safeTop = wrapperRect.top;
        let safeLeft = wrapperRect.left;

        const expectedTop = wrapperRect.bottom - 70 - chatH;
        if (expectedTop < 15) safeTop += Math.abs(expectedTop) + 20;

        const expectedBottom = wrapperRect.bottom;
        if (expectedBottom > screenH - 15) safeTop -= (expectedBottom - screenH) + 20;

        const iconCenter = wrapperRect.left + (wrapperRect.width / 2);
        const expectedLeft = iconCenter - (chatW / 2);
        const expectedRight = iconCenter + (chatW / 2);

        if (expectedLeft < 15) safeLeft += Math.abs(expectedLeft) + 20;
        else if (expectedRight > screenW - 15) safeLeft -= (expectedRight - screenW) + 20;

        zoraWrapper.style.top = safeTop + 'px';
        zoraWrapper.style.left = safeLeft + 'px';

        zoraChatbot.classList.add('active');
        zoraTrigger.style.visibility = 'hidden';
        zoraTrigger.style.pointerEvents = 'none';
    }

    // Mouse events
    zoraTrigger.addEventListener('mousedown', startDrag);
    zoraHeader.addEventListener('mousedown', startDrag);
    document.addEventListener('mousemove', onDragMove);
    document.addEventListener('mouseup', onDragEnd);

    // Touch events untuk mobile (passive: true agar tidak blokir scroll/click)
    zoraTrigger.addEventListener('touchstart', startDrag, { passive: true });
    zoraHeader.addEventListener('touchstart', startDrag, { passive: true });
    document.addEventListener('touchmove', onDragMove, { passive: false });
    document.addEventListener('touchend', onDragEnd);

    // Click handler untuk desktop (mouse). Di mobile ditangani oleh touchend di onDragEnd
    zoraTrigger.addEventListener('click', () => {
        if (hasMoved) return;
        openZoraChat();
    });

    zoraClose.addEventListener('click', (e) => {
        e.stopPropagation();
        zoraChatbot.classList.remove('active');
        zoraTrigger.style.visibility = 'visible';
        zoraTrigger.style.pointerEvents = 'auto';
    });

    function addMessage(sender, text) {
        const msgDiv = document.createElement('div');
        msgDiv.classList.add('chat-msg');
        msgDiv.classList.add(sender);
        msgDiv.textContent = text;

        zoraBody.insertBefore(msgDiv, zoraLoading);
        zoraBody.scrollTop = zoraBody.scrollHeight;
    }

    function botResponse(input) {
        const text = input.toLowerCase();
        let replyKey = "zora_reply_default";

        // Keyword bahasa Inggris dan Indonesia agar Zora paham keduanya
        if (text.includes("halo") || text.includes("hai") || text.includes("hello") || text.includes("hi") || text.includes("proyek") || text.includes("project") || text.includes("terbaik") || text.includes("best")) {
            replyKey = "zora_reply_projects";
        } else if (text.includes("skill") || text.includes("kemampuan") || text.includes("utama") || text.includes("core")) {
            replyKey = "zora_reply_skills";
        } else if (text.includes("cv") || text.includes("resume") || text.includes("ats") || text.includes("download")) {
            replyKey = "zora_reply_cv";
        } else if (text.includes("kontak") || text.includes("hubungi") || text.includes("cara") || text.includes("contact") || text.includes("how to")) {
            replyKey = "zora_reply_contact";
        } else if (text.includes("hobi") || text.includes("hobby") || text.includes("hobbies")) {
            replyKey = "zora_reply_hobbies";
        }

        zoraLoading.classList.remove('hidden');
        zoraBody.scrollTop = zoraBody.scrollHeight;

        setTimeout(() => {
            zoraLoading.classList.add('hidden');
            addMessage('bot', translations[currentLang][replyKey]);
        }, 1500);
    }

    function handleSend() {
        const message = zoraInput.value.trim();
        if (message !== "") {
            addMessage('user', message);
            zoraInput.value = "";
            botResponse(message);
        }
    }

    zoraSend.addEventListener('click', handleSend);
    zoraInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') handleSend();
    });

    const chips = document.querySelectorAll('.suggestion-chip');
    chips.forEach(chip => {
        chip.addEventListener('click', () => {
            zoraInput.value = chip.textContent;
            handleSend();
        });
    });
}
