class AppFooter extends HTMLElement {
  connectedCallback() {
    const base = import.meta.env.BASE_URL || '/';
    this.innerHTML = `
      <!-- FOOTER SECTION (Takes up exactly 3/4 of your screen on desktop: lg:h-[75vh]) -->
  <footer class="bg-brand-navy text-brand-white h-auto lg:h-[75vh] relative flex flex-col justify-between overflow-hidden border-t-8 border-brand-primary">
    
    <!-- Main Footer Links and Information Grid -->
    <div class="max-w-7xl mx-auto w-full px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 pt-16 pb-12 lg:pt-20 lg:pb-0">
      
      <!-- COLUMN 1: About the Shop & Quick Contact -->
      <div class="flex flex-col justify-start">
        <span class="text-xs font-bold tracking-widest text-brand-accent uppercase mb-3 block">Our Repair Shop</span>
        <h3 class="text-lg font-black tracking-tight text-brand-white mb-6">Evotechpro</h3>
        <div class="space-y-4 text-sm">
          <div>
            <h4 class="text-brand-primary font-bold uppercase tracking-wider text-xs mb-1">Our Address</h4>
            <p class="text-brand-slate leading-relaxed">
              No. 16 Digital World Plaza, Main Market,<br>
              New Market Road, Onitsha,<br>
              Anambra State, Nigeria.
            </p>
          </div>
          <div>
            <h4 class="text-brand-primary font-bold uppercase tracking-wider text-xs mb-1">Call / WhatsApp Us</h4>
            <p class="text-brand-white font-bold tracking-tight">+234 803 247 1589</p>
            <p class="text-xs text-brand-accent font-medium">evolutionregister@gmail.com</p>
          </div>
        </div>
      </div>

      <!-- COLUMN 2: Store Hours -->
      <div class="flex flex-col justify-start">
        <h3 class="text-sm font-bold uppercase tracking-wider text-brand-primary mb-6">Our Hours</h3>
        <div class="space-y-3 text-sm text-brand-slate">
          <div>
            <p class="text-brand-white font-semibold text-xs uppercase tracking-wide">Monday – Friday</p>
            <p class="mt-0.5">08:00 AM – 07:00 PM</p>
          </div>
          <div>
            <p class="text-brand-white font-semibold text-xs uppercase tracking-wide">Saturday</p>
            <p class="mt-0.5">09:00 AM – 04:00 PM</p>
          </div>
          <div>
            <p class="text-brand-white font-semibold text-xs uppercase tracking-wide">Sunday</p>
            <p class="mt-0.5">Closed (Emergency Only)</p>
          </div>
        </div>
      </div>

      <!-- COLUMN 3: Simple Website Navigation -->
      <div class="flex flex-col justify-start">
        <h3 class="text-sm font-bold uppercase tracking-wider text-brand-primary mb-6">Browse Our Site</h3>
        <ul class="space-y-3 text-sm">
          <li>
            <a href="${base}" class="text-brand-slate hover:text-brand-primary transition-colors duration-200 flex items-center">
              <span class="text-brand-primary mr-2 text-xs">→</span> Home
            </a>
          </li>
          <li>
            <a href="${base}about/" class="text-brand-slate hover:text-brand-primary transition-colors duration-200 flex items-center">
              <span class="text-brand-primary mr-2 text-xs">→</span> About Us
            </a>
          </li>
          <li>
            <a href="${base}services/" class="text-brand-slate hover:text-brand-primary transition-colors duration-200 flex items-center">
              <span class="text-brand-primary mr-2 text-xs">→</span> Services
            </a>
          </li>
          <li>
            <a href="${base}contact/" class="text-brand-slate hover:text-brand-primary transition-colors duration-200 flex items-center">
              <span class="text-brand-primary mr-2 text-xs">→</span> Contact Us
            </a>
          </li>
        </ul>
      </div>

      <!-- COLUMN 4: Social Media Links -->
      <div class="flex flex-col justify-start">
        <h3 class="text-sm font-bold uppercase tracking-wider text-brand-primary mb-6">Follow Us On</h3>
        <p class="text-xs text-brand-slate leading-relaxed mb-4">Check out our latest screen fixes, repair videos, and daily tech tips on social media!</p>
        <div class="flex flex-wrap gap-3">
          <!-- Facebook Icon Button -->
          <a href="#" class="bg-black/20 hover:bg-brand-primary text-brand-slate hover:text-white p-3 rounded-xl transition-all duration-300" aria-label="Visit our Facebook page">
            <svg class="w-5 h-5 fill-current" viewBox="0 0 24 24"><path d="M22 12c0-5.523-4.477-10-10-10s-10 4.477-10 10c0 4.991 3.657 9.128 8.438 9.878v-6.987h-3.543v-2.891h3.543v-2.2c0-3.5 2.076-5.434 5.242-5.434 1.517 0 3.107.27 3.107.27v3.417h-1.751c-1.734 0-2.271 1.076-2.271 2.179v2.364h3.852l-.616 2.891h-3.236v6.987c4.78-.75 8.438-4.887 8.438-9.878z"/></svg>
          </a>
          <!-- Instagram Icon Button -->
          <a href="#" class="bg-black/20 hover:bg-brand-primary text-brand-slate hover:text-white p-3 rounded-xl transition-all duration-300" aria-label="Visit our Instagram profile">
            <svg class="w-5 h-5 fill-current" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204 .013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
          </a>
        </div>
      </div>

    </div>

    <!-- Bottom Copyright & Privacy Bar -->
    <div class="border-t border-brand-light/10 bg-black/20 py-6 px-6">
      <div class="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between text-xs font-medium text-brand-slate/60 text-center sm:text-left">
        <div class="text-center sm:text-left">&copy; 2026 Evotechpro. All rights reserved. Your devices are safe with us.</div>
        <div class="flex space-x-6 mt-3 sm:mt-0">
          <a class="hover:text-brand-primary transition-colors cursor-pointer">Terms of Service</a>
          <a class="hover:text-brand-primary transition-colors cursor-pointer">Privacy Policy</a>
        </div>
      </div>
    </div>
  </footer>
    `;
  }
}

customElements.define('app-footer', AppFooter);
