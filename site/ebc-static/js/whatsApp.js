(()=>{
function createWhatsAppLink() {
    if (document.querySelector('.whatsApp')) return;
    const link = document.createElement('a');
    link.href = 'https://wa.me/447784888088';
    link.className = 'whatsApp';
    link.target = '_blank';
    link.rel = 'noopener nofollow';
    const img = document.createElement('img');
    img.src = '/ebc-static/image/whatsApp.png';
    img.alt = 'WhatsApp';
    img.decoding = 'async';
    img.width = 56;
    img.height = 56;
    link.appendChild(img);
    document.body.appendChild(link);
}

window.addEventListener('load', function() {
    if ('requestIdleCallback' in window) {
        window.requestIdleCallback(createWhatsAppLink, { timeout: 3000 });
    } else {
        window.setTimeout(createWhatsAppLink, 1500);
    }
}, { once: true });
})();