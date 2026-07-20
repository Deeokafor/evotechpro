(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),e.crossOrigin===`use-credentials`?t.credentials=`include`:e.crossOrigin===`anonymous`?t.credentials=`omit`:t.credentials=`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e=class extends HTMLElement{connectedCallback(){let e=`/evotechpro/`;this.innerHTML=`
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
            <a href="${e}" class="text-brand-slate hover:text-brand-primary transition-colors duration-200 flex items-center">
              <span class="text-brand-primary mr-2 text-xs">→</span> Home
            </a>
          </li>
          <li>
            <a href="${e}about/" class="text-brand-slate hover:text-brand-primary transition-colors duration-200 flex items-center">
              <span class="text-brand-primary mr-2 text-xs">→</span> About Us
            </a>
          </li>
          <li>
            <a href="${e}services/" class="text-brand-slate hover:text-brand-primary transition-colors duration-200 flex items-center">
              <span class="text-brand-primary mr-2 text-xs">→</span> Services
            </a>
          </li>
          <li>
            <a href="${e}contact/" class="text-brand-slate hover:text-brand-primary transition-colors duration-200 flex items-center">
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
    `}};customElements.define(`app-footer`,e);var t=class extends HTMLElement{connectedCallback(){this.classList.add(`sticky`,`top-0`,`z-50`,`bg-brand-white/90`,`dark:bg-brand-navy/90`,`backdrop-blur-md`,`border-b`,`border-brand-light`,`dark:border-slate-800`,`block`);let e=`/evotechpro/`;this.innerHTML=`
      <nav class="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <a href="${e}" class="text-2xl font-bold tracking-tight text-brand-navy dark:text-white">
          Evotech<span class="text-brand-primary">Pro</span>
        </a>
        
        <!-- Native Multi-Page File Routes -->
        <ul class="hidden md:flex items-center space-x-8 text-sm font-semibold tracking-wide">
          <li><a href="${e}" id="nav-home" class="text-brand-navy/70 dark:text-brand-light/70 hover:text-brand-primary dark:hover:text-brand-primary transition-colors">Home</a></li>
          <li><a href="${e}about/" id="nav-about" class="text-brand-navy/70 dark:text-brand-light/70 hover:text-brand-primary dark:hover:text-brand-primary transition-colors">About Us</a></li>
          <li><a href="${e}services/" id="nav-services" class="text-brand-navy/70 dark:text-brand-light/70 hover:text-brand-primary dark:hover:text-brand-primary transition-colors">Services</a></li>
          <li><a href="${e}contact/" id="nav-contact" class="text-brand-navy/70 dark:text-brand-light/70 hover:text-brand-primary dark:hover:text-brand-primary transition-colors">Contact Us</a></li>
        </ul>

        <!-- Mobile Menu Navigation Toggle Trigger Button -->
        <button class="md:hidden text-brand-navy dark:text-white focus:outline-none" id="mobile-menu-toggle">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
      </nav>
      
      <!-- Mobile Navigation Layer Overlay Drawer -->
      <div id="mobile-menu" class="hidden md:hidden bg-brand-white dark:bg-brand-navy border-b border-brand-light dark:border-slate-800 absolute w-full left-0 px-6 py-4 space-y-3 shadow-lg">
        <a href="${e}" id="mobile-nav-home" class="block font-semibold text-brand-navy/70 dark:text-brand-light/70 py-2">Home</a>
        <a href="${e}about/" id="mobile-nav-about" class="block font-semibold text-brand-navy/70 dark:text-brand-light/70 py-2">About Us</a>
        <a href="${e}services/" id="mobile-nav-services" class="block font-semibold text-brand-navy/70 dark:text-brand-light/70 py-2">Services</a>
        <a href="${e}contact/" id="mobile-nav-contact" class="block font-semibold text-brand-navy/70 dark:text-brand-light/70 py-2">Contact Us</a>
      </div>
    `;let t=window.location.pathname,n=`home`;t.includes(`/about/`)?n=`about`:t.includes(`/services/`)?n=`services`:t.includes(`/contact/`)&&(n=`contact`);let r=this.querySelector(`#nav-${n}`);r&&(r.classList.remove(`text-brand-navy/70`,`dark:text-brand-light/70`,`hover:text-brand-primary`,`dark:hover:text-brand-primary`,`transition-colors`),r.classList.add(`text-brand-primary`));let i=this.querySelector(`#mobile-nav-${n}`);i&&(i.classList.remove(`text-brand-navy/70`,`dark:text-brand-light/70`),i.classList.add(`text-brand-primary`));let a=this.querySelector(`#mobile-menu-toggle`),o=this.querySelector(`#mobile-menu`);a&&o&&a.addEventListener(`click`,()=>{o.classList.toggle(`hidden`)})}};customElements.define(`app-header`,t);var n=class extends HTMLElement{connectedCallback(){this.classList.add(`py-24`,`bg-brand-white`,`dark:bg-brand-navy`,`block`);let e=this.hasAttribute(`hide-button`);this.innerHTML=`
      <div class="max-w-7xl mx-auto px-6">
        
        <!-- Section Title Area -->
        <div class="text-center mb-16">
          <span class="text-xs font-bold uppercase tracking-widest text-brand-primary bg-brand-light dark:text-brand-accent dark:bg-slate-800 px-3 py-1 rounded-full mb-3 inline-block">What We Do</span>
          <h2 class="text-3xl sm:text-4xl font-black tracking-tight text-brand-navy dark:text-white mb-4">Expert Apple Device Repairs & Maintenance</h2>
          <p class="text-base text-brand-navy/60 dark:text-brand-light/60 max-w-xl mx-auto">We specialize in premium care for your iPhone, iPad, Apple Watch, Mac, and AirPods to give you the perfect tech experience.</p>
        </div>

        <!-- The 3x3 Card Matrix Container -->
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 ${e?``:`mb-16`}">
          
          <!-- Card 1: Motherboard & Chip Repairs -->
          <div class="p-8 rounded-2xl bg-brand-white dark:bg-slate-900 border border-brand-light dark:border-slate-800/80 shadow-xs hover:shadow-xl hover:border-brand-primary/20 dark:hover:border-brand-primary/40 transition-all duration-300 flex flex-col justify-between">
            <div>
              <div class="text-3xl mb-4">🔬</div>
              <h3 class="text-lg font-bold tracking-tight text-brand-navy dark:text-white mb-2">Motherboard & Chip Repairs</h3>
              <p class="text-sm text-brand-navy/60 dark:text-brand-light/70 leading-relaxed mb-6">Expert motherboard repairs, including precise CPU transfers and complex micro-component replacements.</p>
            </div>
            <span class="text-xs font-bold tracking-wider text-brand-primary dark:text-brand-accent uppercase">Board Repair</span>
          </div>

          <!-- Card 2: Data Recovery -->
          <div class="p-8 rounded-2xl bg-brand-white dark:bg-slate-900 border border-brand-light dark:border-slate-800/80 shadow-xs hover:shadow-xl hover:border-brand-primary/20 dark:hover:border-brand-primary/40 transition-all duration-300 flex flex-col justify-between">
            <div>
              <div class="text-3xl mb-4">💾</div>
              <h3 class="text-lg font-bold tracking-tight text-brand-navy dark:text-white mb-2">Data Recovery</h3>
              <p class="text-sm text-brand-navy/60 dark:text-brand-light/70 leading-relaxed mb-6">Safely recovering your important photos, files, and personal data from completely dead or broken devices.</p>
            </div>
            <span class="text-xs font-bold tracking-wider text-brand-primary dark:text-brand-accent uppercase">Data Security</span>
          </div>

          <!-- Card 3: System Diagnostics -->
          <div class="p-8 rounded-2xl bg-brand-white dark:bg-slate-900 border border-brand-light dark:border-slate-800/80 shadow-xs hover:shadow-xl hover:border-brand-primary/20 dark:hover:border-brand-primary/40 transition-all duration-300 flex flex-col justify-between">
            <div>
              <div class="text-3xl mb-4">🔍</div>
              <h3 class="text-lg font-bold tracking-tight text-brand-navy dark:text-white mb-2">System Diagnostics</h3>
              <p class="text-sm text-brand-navy/60 dark:text-brand-light/70 leading-relaxed mb-6">Running complete checks to quickly identify software errors and hidden hardware issues.</p>
            </div>
            <span class="text-xs font-bold tracking-wider text-brand-primary dark:text-brand-accent uppercase">Troubleshooting</span>
          </div>

          <!-- Card 4: Signal & WiFi Fixes -->
          <div class="p-8 rounded-2xl bg-brand-white dark:bg-slate-900 border border-brand-light dark:border-slate-800/80 shadow-xs hover:shadow-xl hover:border-brand-primary/20 dark:hover:border-brand-primary/40 transition-all duration-300 flex flex-col justify-between">
            <div>
              <div class="text-3xl mb-4">📡</div>
              <h3 class="text-lg font-bold tracking-tight text-brand-navy dark:text-white mb-2">Signal & WiFi Repair</h3>
              <p class="text-sm text-brand-navy/60 dark:text-brand-light/70 leading-relaxed mb-6">Fixing antenna drops, cell signal loss, baseband issues, and weak or greyed-out Wi-Fi connections.</p>
            </div>
            <span class="text-xs font-bold tracking-wider text-brand-primary dark:text-brand-accent uppercase">Connectivity</span>
          </div>

          <!-- Card 5: Face ID Issues -->
          <div class="p-8 rounded-2xl bg-brand-white dark:bg-slate-900 border border-brand-light dark:border-slate-800/80 shadow-xs hover:shadow-xl hover:border-brand-primary/20 dark:hover:border-brand-primary/40 transition-all duration-300 flex flex-col justify-between">
            <div>
              <div class="text-3xl mb-4">👁️</div>
              <h3 class="text-lg font-bold tracking-tight text-brand-navy dark:text-white mb-2">Face ID Repair</h3>
              <p class="text-sm text-brand-navy/60 dark:text-brand-light/70 leading-relaxed mb-6">Repairing biometric sensors to fix broken, disabled, or failing Face ID modules.</p>
            </div>
            <span class="text-xs font-bold tracking-wider text-brand-primary dark:text-brand-accent uppercase">Biometrics</span>
          </div>

          <!-- Card 6: Panic Restarts -->
          <div class="p-8 rounded-2xl bg-brand-white dark:bg-slate-900 border border-brand-light dark:border-slate-800/80 shadow-xs hover:shadow-xl hover:border-brand-primary/20 dark:hover:border-brand-primary/40 transition-all duration-300 flex flex-col justify-between">
            <div>
              <div class="text-3xl mb-4">🔄</div>
              <h3 class="text-lg font-bold tracking-tight text-brand-navy dark:text-white mb-2">Boot Loop & Restart Fixes</h3>
              <p class="text-sm text-brand-navy/60 dark:text-brand-light/70 leading-relaxed mb-6">Finding and fixing internal sensor issues to stop your phone from randomly restarting or freezing.</p>
            </div>
            <span class="text-xs font-bold tracking-wider text-brand-primary dark:text-brand-accent uppercase">Stability</span>
          </div>

          <!-- Card 7: Battery Upgrades & Health -->
          <div class="p-8 rounded-2xl bg-brand-white dark:bg-slate-900 border border-brand-light dark:border-slate-800/80 shadow-xs hover:shadow-xl hover:border-brand-primary/20 dark:hover:border-brand-primary/40 transition-all duration-300 flex flex-col justify-between">
            <div>
              <div class="text-3xl mb-4">🔋</div>
              <h3 class="text-lg font-bold tracking-tight text-brand-navy dark:text-white mb-2">Battery Replacement</h3>
              <p class="text-sm text-brand-navy/60 dark:text-brand-light/70 leading-relaxed mb-6">Replacing degraded batteries with high-quality cells to restore original battery life.</p>
            </div>
            <span class="text-xs font-bold tracking-wider text-brand-primary dark:text-brand-accent uppercase">Power Systems</span>
          </div>

          <!-- Card 8: Charging Faults -->
          <div class="p-8 rounded-2xl bg-brand-white dark:bg-slate-900 border border-brand-light dark:border-slate-800/80 shadow-xs hover:shadow-xl hover:border-brand-primary/20 dark:hover:border-brand-primary/40 transition-all duration-300 flex flex-col justify-between">
            <div>
              <div class="text-3xl mb-4">🔌</div>
              <h3 class="text-lg font-bold tracking-tight text-brand-navy dark:text-white mb-2">Charging Port Repair</h3>
              <p class="text-sm text-brand-navy/60 dark:text-brand-light/70 leading-relaxed mb-6">Replacing worn charging ports and fixing mainboard chips responsible for charging issues.</p>
            </div>
            <span class="text-xs font-bold tracking-wider text-brand-primary dark:text-brand-accent uppercase">Power Intake</span>
          </div>

          <!-- Card 9: Operating System Fixes -->
          <div class="p-8 rounded-2xl bg-brand-white dark:bg-slate-900 border border-brand-light dark:border-slate-800/80 shadow-xs hover:shadow-xl hover:border-brand-primary/20 dark:hover:border-brand-primary/40 transition-all duration-300 flex flex-col justify-between">
            <div>
              <div class="text-3xl mb-4">🛠️</div>
              <h3 class="text-lg font-bold tracking-tight text-brand-navy dark:text-white mb-2">Operating System Fixes</h3>
              <p class="text-sm text-brand-navy/60 dark:text-brand-light/70 leading-relaxed mb-6">Resolving system connection errors, iTunes restore errors, and failed software updates.</p>
            </div>
            <span class="text-xs font-bold tracking-wider text-brand-primary dark:text-brand-accent uppercase">OS Maintenance</span>
          </div>

        </div>

        <!-- View All Services Button Link -->
        ${e?``:`
        <div class="text-center">
          <a href="/evotechpro/services/" class="inline-block bg-brand-primary hover:bg-brand-dark text-white font-bold text-sm tracking-wide px-10 py-4 rounded-xl shadow-lg shadow-brand-primary/20 transition-all transform hover:-translate-y-0.5 cursor-pointer">
            View All Services
          </a>
        </div>
        `}

      </div>
    `}};customElements.define(`app-services`,n);var r=class extends HTMLElement{connectedCallback(){this.classList.add(`py-24`,`bg-brand-white`,`dark:bg-brand-navy`,`block`),this.innerHTML=`
      <div class="max-w-xl mx-auto px-6">
        <div class="text-center mb-12">
          <span class="text-xs font-bold uppercase tracking-widest text-brand-primary bg-brand-light dark:text-brand-accent dark:bg-slate-800 px-3 py-1 rounded-full mb-3 inline-block">Request a Repair</span>
          <h2 class="text-3xl font-black tracking-tight text-brand-navy dark:text-white mb-3">Start Your Repair</h2>
          <p class="text-sm text-brand-navy/60 dark:text-brand-light/60">Please enter your device details below. Our technical team will review your request and get back to you shortly.</p>
        </div>

        <form class="space-y-6" id="intake-form">
          <!-- Full Name Field Component -->
          <div>
            <label for="client-name" class="block text-xs font-bold uppercase tracking-wider text-brand-navy/60 dark:text-brand-light/65 mb-2">Your Full Name</label>
            <input 
              type="text" 
              id="client-name" 
              required
              placeholder="e.g., Sarah Jenkins" 
              class="w-full bg-brand-offwhite dark:bg-slate-900/60 border border-brand-slate/40 dark:border-slate-800/80 rounded-xl px-4 py-3 text-sm text-brand-navy dark:text-white placeholder:text-brand-navy/30 dark:placeholder:text-brand-slate/30 focus:outline-none focus:border-brand-primary focus:bg-brand-white dark:focus:bg-slate-900 transition-all"
            />
          </div>

          <!-- Email Field Component -->
          <div>
            <label for="client-email" class="block text-xs font-bold uppercase tracking-wider text-brand-navy/60 dark:text-brand-light/65 mb-2">Your Email Address</label>
            <input 
              type="email" 
              id="client-email" 
              required
              placeholder="s.jenkins@domain.com" 
              class="w-full bg-brand-offwhite dark:bg-slate-900/60 border border-brand-slate/40 dark:border-slate-800/80 rounded-xl px-4 py-3 text-sm text-brand-navy dark:text-white placeholder:text-brand-navy/30 dark:placeholder:text-brand-slate/30 focus:outline-none focus:border-brand-primary focus:bg-brand-white dark:focus:bg-slate-900 transition-all"
            />
          </div>

          <!-- Device Model Selection Grid -->
          <div>
            <label for="device-model" class="block text-xs font-bold uppercase tracking-wider text-brand-navy/60 dark:text-brand-light/65 mb-2">Device Model (e.g., iPhone 15 Pro)</label>
            <input 
              type="text" 
              id="device-model" 
              required
              placeholder="e.g., iPhone 15 Pro Max" 
              class="w-full bg-brand-offwhite dark:bg-slate-900/60 border border-brand-slate/40 dark:border-slate-800/80 rounded-xl px-4 py-3 text-sm text-brand-navy dark:text-white placeholder:text-brand-navy/30 dark:placeholder:text-brand-slate/30 focus:outline-none focus:border-brand-primary focus:bg-brand-white dark:focus:bg-slate-900 transition-all"
            />
          </div>

          <!-- Diagnostic Description Memo Element -->
          <div>
            <label for="failure-log" class="block text-xs font-bold uppercase tracking-wider text-brand-navy/60 dark:text-brand-light/65 mb-2">Describe the Issue</label>
            <textarea 
              id="failure-log" 
              rows="4"
              required
              placeholder="Please describe what is wrong with your device..." 
              class="w-full bg-brand-offwhite dark:bg-slate-900/60 border border-brand-slate/40 dark:border-slate-800/80 rounded-xl px-4 py-3 text-sm text-brand-navy dark:text-white placeholder:text-brand-navy/30 dark:placeholder:text-brand-slate/30 focus:outline-none focus:border-brand-primary focus:bg-brand-white dark:focus:bg-slate-900 transition-all resize-none"
            ></textarea>
          </div>

          <!-- Primary Call to Action Button following hierarchy design matrices -->
          <button 
            type="submit" 
            class="w-full bg-brand-primary hover:bg-brand-dark text-white font-bold text-sm tracking-wide py-4 rounded-xl shadow-lg shadow-brand-primary/20 transition-all transform hover:-translate-y-0.5 cursor-pointer"
          >
            Submit Request
          </button>
        </form>
      </div>
    `}};customElements.define(`app-contact-form`,r);var i=class extends HTMLElement{connectedCallback(){let e=this.getAttribute(`phone`)||`2348032471589`,t=this.getAttribute(`message`)||`Hello, I need help with my device.`,n=this.getAttribute(`label`)||`Chat with us on WhatsApp`,r=encodeURIComponent(t);this.innerHTML=`
      <a href="https://wa.me/${e}?text=${r}" 
         target="_blank" 
         rel="noopener noreferrer"
         class="fixed bottom-8 right-8 z-50 bg-brand-primary hover:bg-brand-dark text-white p-4 rounded-full shadow-2xl shadow-brand-navy/30 hover:shadow-brand-navy/45 flex items-center justify-center transition-all duration-300 transform hover:scale-110 group"
         aria-label="${n}">
        <svg class="w-6 h-6 fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.713-1.457L0 24zm6.59-4.846c1.657.986 3.284 1.489 4.88 1.491 5.432.003 9.853-4.387 9.856-9.782.002-2.613-1.015-5.07-2.864-6.92C16.615 2.1 14.141.936 11.53.934 6.1.931 1.68 5.32 1.677 10.715c-.001 1.673.518 3.31 1.499 4.747l-.995 3.636 3.733-.949zM16.896 14.1c-.267-.134-1.585-.78-1.829-.875-.243-.096-.421-.143-.598.143-.177.286-.685.875-.84 1.054-.154.178-.309.201-.576.067-.267-.134-1.129-.416-2.151-1.327-.795-.71-1.332-1.588-1.488-1.854-.156-.267-.017-.411.116-.544.121-.119.267-.277.401-.416.134-.138.178-.237.267-.395.089-.158.045-.297-.022-.43-.067-.134-.598-1.442-.82-1.977-.216-.523-.453-.452-.622-.457-.16-.004-.343-.005-.526-.005-.184 0-.482.069-.733.395-.252.327-.96 1.042-.96 2.542 0 1.499 1.09 2.949 1.242 3.149.152.2 2.146 3.276 5.198 4.6c.726.313 1.291.5 1.731.64.73.23 1.392.198 1.916.12.584-.087 1.794-.734 2.05-1.41.256-.677.256-1.258.179-1.378-.076-.12-.276-.197-.543-.331z"/>
        </svg>
        <span class="absolute right-16 scale-0 bg-brand-navy text-white text-xs font-bold px-3 py-2 rounded-lg whitespace-nowrap shadow-xl transition-all duration-300 origin-right group-hover:scale-100">
          ${n}
        </span>
      </a>
    `}};customElements.define(`app-whatsapp`,i);