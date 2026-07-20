class AppServices extends HTMLElement {
  connectedCallback() {
    const base = import.meta.env.BASE_URL || '/';
    this.classList.add('py-24', 'bg-brand-white', 'dark:bg-brand-navy', 'block');
    
    // Check if the "View All Services" button should be hidden
    const hideButton = this.hasAttribute('hide-button');
    
    this.innerHTML = `
      <div class="max-w-7xl mx-auto px-6">
        
        <!-- Section Title Area -->
        <div class="text-center mb-16">
          <span class="text-xs font-bold uppercase tracking-widest text-brand-primary bg-brand-light dark:text-brand-accent dark:bg-slate-800 px-3 py-1 rounded-full mb-3 inline-block">What We Do</span>
          <h2 class="text-3xl sm:text-4xl font-black tracking-tight text-brand-navy dark:text-white mb-4">Expert Apple Device Repairs & Maintenance</h2>
          <p class="text-base text-brand-navy/60 dark:text-brand-light/60 max-w-xl mx-auto">We specialize in premium care for your iPhone, iPad, Apple Watch, Mac, and AirPods to give you the perfect tech experience.</p>
        </div>

        <!-- The 3x3 Card Matrix Container -->
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 ${hideButton ? '' : 'mb-16'}">
          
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
        ${hideButton ? '' : `
        <div class="text-center">
          <a href="${base}services/" class="inline-block bg-brand-primary hover:bg-brand-dark text-white font-bold text-sm tracking-wide px-10 py-4 rounded-xl shadow-lg shadow-brand-primary/20 transition-all transform hover:-translate-y-0.5 cursor-pointer">
            View All Services
          </a>
        </div>
        `}

      </div>
    `;
  }
}

customElements.define('app-services', AppServices);
