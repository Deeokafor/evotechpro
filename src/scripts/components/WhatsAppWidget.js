class WhatsAppWidget extends HTMLElement {
  connectedCallback() {
    const phoneNumber = this.getAttribute('phone') || '2348032471589';
    const message = this.getAttribute('message') || 'Hello, I need help with my device.';
    const label = this.getAttribute('label') || 'Chat with us on WhatsApp';
    const encodedMessage = encodeURIComponent(message);

    this.innerHTML = `
      <a href="https://wa.me/${phoneNumber}?text=${encodedMessage}" 
         target="_blank" 
         rel="noopener noreferrer"
         class="fixed bottom-8 right-8 z-50 bg-brand-primary hover:bg-brand-dark text-white p-4 rounded-full shadow-2xl shadow-brand-navy/30 hover:shadow-brand-navy/45 flex items-center justify-center transition-all duration-300 transform hover:scale-110 group"
         aria-label="${label}">
        <svg class="w-6 h-6 fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.713-1.457L0 24zm6.59-4.846c1.657.986 3.284 1.489 4.88 1.491 5.432.003 9.853-4.387 9.856-9.782.002-2.613-1.015-5.07-2.864-6.92C16.615 2.1 14.141.936 11.53.934 6.1.931 1.68 5.32 1.677 10.715c-.001 1.673.518 3.31 1.499 4.747l-.995 3.636 3.733-.949zM16.896 14.1c-.267-.134-1.585-.78-1.829-.875-.243-.096-.421-.143-.598.143-.177.286-.685.875-.84 1.054-.154.178-.309.201-.576.067-.267-.134-1.129-.416-2.151-1.327-.795-.71-1.332-1.588-1.488-1.854-.156-.267-.017-.411.116-.544.121-.119.267-.277.401-.416.134-.138.178-.237.267-.395.089-.158.045-.297-.022-.43-.067-.134-.598-1.442-.82-1.977-.216-.523-.453-.452-.622-.457-.16-.004-.343-.005-.526-.005-.184 0-.482.069-.733.395-.252.327-.96 1.042-.96 2.542 0 1.499 1.09 2.949 1.242 3.149.152.2 2.146 3.276 5.198 4.6c.726.313 1.291.5 1.731.64.73.23 1.392.198 1.916.12.584-.087 1.794-.734 2.05-1.41.256-.677.256-1.258.179-1.378-.076-.12-.276-.197-.543-.331z"/>
        </svg>
        <span class="absolute right-16 scale-0 bg-brand-navy text-white text-xs font-bold px-3 py-2 rounded-lg whitespace-nowrap shadow-xl transition-all duration-300 origin-right group-hover:scale-100">
          ${label}
        </span>
      </a>
    `;
  }
}

customElements.define('app-whatsapp', WhatsAppWidget);
