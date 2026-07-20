class AppHeader extends HTMLElement {
  connectedCallback() {
    this.classList.add('sticky', 'top-0', 'z-50', 'bg-brand-white/90', 'dark:bg-brand-navy/90', 'backdrop-blur-md', 'border-b', 'border-brand-light', 'dark:border-slate-800', 'block');
    const base = import.meta.env.BASE_URL || '/';
    this.innerHTML = `
      <nav class="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <a href="${base}" class="text-2xl font-bold tracking-tight text-brand-navy dark:text-white">
          Evotech<span class="text-brand-primary">Pro</span>
        </a>
        
        <!-- Native Multi-Page File Routes -->
        <ul class="hidden md:flex items-center space-x-8 text-sm font-semibold tracking-wide">
          <li><a href="${base}" id="nav-home" class="text-brand-navy/70 dark:text-brand-light/70 hover:text-brand-primary dark:hover:text-brand-primary transition-colors">Home</a></li>
          <li><a href="${base}about/" id="nav-about" class="text-brand-navy/70 dark:text-brand-light/70 hover:text-brand-primary dark:hover:text-brand-primary transition-colors">About Us</a></li>
          <li><a href="${base}services/" id="nav-services" class="text-brand-navy/70 dark:text-brand-light/70 hover:text-brand-primary dark:hover:text-brand-primary transition-colors">Services</a></li>
          <li><a href="${base}contact/" id="nav-contact" class="text-brand-navy/70 dark:text-brand-light/70 hover:text-brand-primary dark:hover:text-brand-primary transition-colors">Contact Us</a></li>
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
        <a href="${base}" id="mobile-nav-home" class="block font-semibold text-brand-navy/70 dark:text-brand-light/70 py-2">Home</a>
        <a href="${base}about/" id="mobile-nav-about" class="block font-semibold text-brand-navy/70 dark:text-brand-light/70 py-2">About Us</a>
        <a href="${base}services/" id="mobile-nav-services" class="block font-semibold text-brand-navy/70 dark:text-brand-light/70 py-2">Services</a>
        <a href="${base}contact/" id="mobile-nav-contact" class="block font-semibold text-brand-navy/70 dark:text-brand-light/70 py-2">Contact Us</a>
      </div>
    `;

    // Highlight the active navigation link based on current path
    const path = window.location.pathname;
    let activeId = 'home';
    if (path.includes('/about/')) {
      activeId = 'about';
    } else if (path.includes('/services/')) {
      activeId = 'services';
    } else if (path.includes('/contact/')) {
      activeId = 'contact';
    }

    // Highlight desktop link
    const activeDesktop = this.querySelector(`#nav-${activeId}`);
    if (activeDesktop) {
      activeDesktop.classList.remove('text-brand-navy/70', 'dark:text-brand-light/70', 'hover:text-brand-primary', 'dark:hover:text-brand-primary', 'transition-colors');
      activeDesktop.classList.add('text-brand-primary');
    }

    // Highlight mobile link
    const activeMobile = this.querySelector(`#mobile-nav-${activeId}`);
    if (activeMobile) {
      activeMobile.classList.remove('text-brand-navy/70', 'dark:text-brand-light/70');
      activeMobile.classList.add('text-brand-primary');
    }

    // Setup mobile dropdown interactivity
    const toggleButton = this.querySelector('#mobile-menu-toggle');
    const mobileMenu = this.querySelector('#mobile-menu');
    if (toggleButton && mobileMenu) {
      toggleButton.addEventListener('click', () => {
        mobileMenu.classList.toggle('hidden');
      });
    }
  }
}

customElements.define('app-header', AppHeader);
