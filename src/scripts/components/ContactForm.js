class AppContactForm extends HTMLElement {
  connectedCallback() {
    this.classList.add('py-24', 'bg-brand-white', 'dark:bg-brand-navy', 'block');
    this.innerHTML = `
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
    `;
  }
}

customElements.define('app-contact-form', AppContactForm);
