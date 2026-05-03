// shared.js — injects nav + footer + scripts into every page

const NAV_HTML = `
<nav id="navbar" class="fixed w-full z-50 transition-all duration-300 py-4">
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <div class="flex justify-between items-center h-16 px-6 rounded-2xl glass shadow-lg transition-all duration-300" id="nav-container">
<div class="flex-shrink-0 flex items-center gap-2 cursor-pointer" onclick="location.href='index.html'">
  
<!-- Company Name -->
  <span class="font-display font-semibold text-xl tracking-tight">
    <span class="font-bold">GANA</span>
    <span class="text-blue-500">CORE</span>
  </span>

</div>
      <div class="hidden md:flex items-center space-x-8">
        <a href="about.html"     class="text-sm font-medium hover:text-brand-primary transition-colors">About</a>
        <a href="services.html"  class="text-sm font-medium hover:text-brand-primary transition-colors">Services</a>
        <a href="portfolio.html" class="text-sm font-medium hover:text-brand-primary transition-colors">Work</a>
        <a href="contact.html"   class="px-5 py-2.5 rounded-full bg-brand-dark dark:bg-white text-white dark:text-brand-dark text-sm font-semibold hover:opacity-90 transition-opacity shadow-lg shadow-brand-primary/20">Get Started</a>
        <button id="theme-toggle" class="p-2 rounded-full hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors">
          <i data-lucide="sun"  class="hidden dark:block w-5 h-5 text-yellow-400"></i>
          <i data-lucide="moon" class="block dark:hidden w-5 h-5 text-slate-600"></i>
        </button>
      </div>
      <div class="md:hidden flex items-center gap-4">
        <button id="theme-toggle-mobile" class="p-2 rounded-full hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors">
          <i data-lucide="sun"  class="hidden dark:block w-5 h-5 text-yellow-400"></i>
          <i data-lucide="moon" class="block dark:hidden w-5 h-5 text-slate-600"></i>
        </button>
        <button id="mobile-menu-btn" class="text-slate-600 dark:text-slate-300 hover:text-brand-primary">
          <i data-lucide="menu" class="w-6 h-6"></i>
        </button>
      </div>
    </div>
  </div>
  <div id="mobile-menu" class="hidden md:hidden absolute top-full left-0 w-full px-4 pt-2 pb-4">
    <div class="glass rounded-2xl p-4 flex flex-col space-y-4 shadow-xl">
      <a href="about.html"     class="block px-4 py-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800">About</a>
      <a href="services.html"  class="block px-4 py-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800">Services</a>
      <a href="portfolio.html" class="block px-4 py-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800">Work</a>
      <a href="contact.html"   class="block px-4 py-2 rounded-lg bg-brand-primary text-white text-center font-semibold">Get Started</a>
    </div>
  </div>
</nav>`;

const FOOTER_HTML = `
<footer class="bg-white text-slate-600 dark:bg-slate-900 dark:text-slate-400 py-12 border-t border-slate-200 dark:border-slate-800">
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <div class="grid md:grid-cols-4 gap-8 mb-8">
      <div>
        <div class="flex items-center gap-2 mb-4 text-white">
          <div class="w-6 h-6 bg-gradient-to-br from-brand-primary to-brand-accent rounded flex items-center justify-center font-bold text-xs">N</div>
          <span class="font-display font-bold text-lg">NexCore</span>
        </div>
        <p class="text-sm">Building secure digital solutions for the future. We code, we protect, we deliver.</p>
      </div>
      <div>
        <h4 class="text-white font-bold mb-4">Services</h4>
        <ul class="space-y-2 text-sm">
          <li><a href="services.html" class="hover:text-brand-primary transition-colors">Web Development</a></li>
          <li><a href="services.html" class="hover:text-brand-primary transition-colors">Cybersecurity</a></li>
          <li><a href="services.html" class="hover:text-brand-primary transition-colors">Cloud Hosting</a></li>
          <li><a href="services.html" class="hover:text-brand-primary transition-colors">Consulting</a></li>
        </ul>
      </div>
      <div>
        <h4 class="text-white font-bold mb-4">Company</h4>
        <ul class="space-y-2 text-sm">
          <li><a href="about.html"   class="hover:text-brand-primary transition-colors">About Us</a></li>
          <li><a href="#"            class="hover:text-brand-primary transition-colors">Careers</a></li>
          <li><a href="#"            class="hover:text-brand-primary transition-colors">Blog</a></li>
          <li><a href="contact.html" class="hover:text-brand-primary transition-colors">Contact</a></li>
        </ul>
      </div>
      <div>
        <h4 class="text-white font-bold mb-4">Connect</h4>
        <div class="flex gap-4">
          <a href="#" class="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-brand-primary hover:text-white transition-all"><i data-lucide="twitter"  class="w-5 h-5"></i></a>
          <a href="#" class="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-brand-primary hover:text-white transition-all"><i data-lucide="linkedin" class="w-5 h-5"></i></a>
          <a href="#" class="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-brand-primary hover:text-white transition-all"><i data-lucide="github"   class="w-5 h-5"></i></a>
        </div>
      </div>
    </div>
    <div class="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center text-sm">
      <p>&copy; 2025 NexCore Systems. All rights reserved.</p>
      <div class="flex gap-6 mt-4 md:mt-0">
        <a href="#" class="hover:text-white">Privacy Policy</a>
        <a href="#" class="hover:text-white">Terms of Service</a>
      </div>
    </div>
  </div>
</footer>`;

function injectShared() {
  document.getElementById('nav-placeholder').innerHTML   = NAV_HTML;
  document.getElementById('footer-placeholder').innerHTML = FOOTER_HTML;

  lucide.createIcons();

  // Dark mode
  const html = document.documentElement;
  // Persist across pages
  if (localStorage.getItem('theme') === 'dark') html.classList.add('dark');

  function toggleTheme() {
    html.classList.toggle('dark');
    localStorage.setItem('theme', html.classList.contains('dark') ? 'dark' : 'light');
  }
  document.getElementById('theme-toggle')?.addEventListener('click', toggleTheme);
  document.getElementById('theme-toggle-mobile')?.addEventListener('click', toggleTheme);

  // Mobile menu
  document.getElementById('mobile-menu-btn')?.addEventListener('click', () => {
    document.getElementById('mobile-menu')?.classList.toggle('hidden');
  });

  // Navbar scroll effect
  window.addEventListener('scroll', () => {
    const nc = document.getElementById('nav-container');
    if (!nc) return;
    if (window.scrollY > 50) {
      nc.classList.add('bg-white/90','dark:bg-slate-900/90');
      nc.classList.remove('glass');
    } else {
      nc.classList.remove('bg-white/90','dark:bg-slate-900/90');
      nc.classList.add('glass');
    }
  });

  // Scroll reveal
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('active'); });
  }, { threshold: 0.1 });
  document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));
}
