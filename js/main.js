document.addEventListener('DOMContentLoaded', () => {
    initMobileMenu();
    renderContactSection();
    renderFAQs();
    initScrollReveal();
});

// 1. Kontrol Menu Mobile
function initMobileMenu() {
    const mobileBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');

    if (!mobileBtn || !mobileMenu) return;

    mobileBtn.addEventListener('click', () => {
        mobileMenu.classList.toggle('hidden');
    });

    mobileMenu.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            mobileMenu.classList.add('hidden');
        });
    });
}

// 2. Render Teks Kontak pada Bagian Hubungi Kami
function renderContactSection() {
    const waDisplayEl = document.getElementById('contact-wa-display');
    const igDisplayEl = document.getElementById('contact-ig-display');
    const igLinkEl = document.getElementById('contact-ig-link');
    const emailDisplayEl = document.getElementById('contact-email-display');

    if (waDisplayEl) waDisplayEl.textContent = KLIKIN_CONFIG.whatsappDisplay;
    if (igDisplayEl) igDisplayEl.textContent = KLIKIN_CONFIG.instagramHandle;
    if (igLinkEl) igLinkEl.href = KLIKIN_CONFIG.instagramUrl;
    if (emailDisplayEl) emailDisplayEl.textContent = KLIKIN_CONFIG.email;
}

// 3. Render & Interaksi Accordion FAQ
function renderFAQs() {
    const container = document.getElementById('faq-container');
    if (!container || !KLIKIN_CONFIG.faqs) return;

    container.innerHTML = KLIKIN_CONFIG.faqs.map((item, index) => `
        <div class="faq-item reveal bg-white rounded-2xl border border-slate-200/80 overflow-hidden shadow-xs">
            <button onclick="toggleFAQ(${index})" class="w-full px-6 py-4 text-left flex items-center justify-between gap-4 font-bold text-sm sm:text-base text-slate-800 hover:text-brand-blue transition cursor-pointer">
                <span>${item.question}</span>
                <svg class="faq-icon w-5 h-5 text-slate-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path>
                </svg>
            </button>
            <div id="faq-answer-${index}" class="hidden px-6 pb-5 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-100 pt-3">
                ${item.answer}
            </div>
        </div>
    `).join('');
}

function toggleFAQ(index) {
    const answer = document.getElementById(`faq-answer-${index}`);
    const parent = answer.parentElement;

    answer.classList.toggle('hidden');
    parent.classList.toggle('active');
}

// 4. Animasi Scroll Reveal
function initScrollReveal() {
    const elements = document.querySelectorAll('.reveal');
    if (!elements.length) return;

    if (!('IntersectionObserver' in window)) {
        elements.forEach(el => el.classList.add('is-visible'));
        return;
    }

    const observer = new IntersectionObserver((entries, obs) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                obs.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12 });

    elements.forEach(el => observer.observe(el));
}

// 5. Fungsi Redirect ke WhatsApp & Email
function pilihPaket(namaPaket, hargaPaket) {
    const pesan = `Halo tim Klikin.id! 👋\n\nSaya tertarik dengan *${namaPaket}* (${hargaPaket}). Boleh info detail langkah selanjutnya untuk mulai kerja sama?`;
    bukaWhatsApp(pesan);
}

function chatWhatsApp(pesan) {
    bukaWhatsApp(pesan);
}

function bukaWhatsApp(pesan) {
    const nomor = KLIKIN_CONFIG.whatsappNumber;
    const url = `https://wa.me/${nomor}?text=${encodeURIComponent(pesan)}`;
    window.open(url, '_blank');
}

function kirimEmail() {
    const subject = encodeURIComponent("Konsultasi Layanan Digital Marketing - Klikin.id");
    const body = encodeURIComponent("Halo tim Klikin.id,\n\nSaya ingin bertanya lebih lanjut mengenai layanan digital marketing untuk UMKM/brand saya.\n\nNama Bisnis:\nPaket yang diminati:\n");
    window.location.href = `mailto:${KLIKIN_CONFIG.email}?subject=${subject}&body=${body}`;
}