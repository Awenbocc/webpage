document.addEventListener('DOMContentLoaded', function() {
    // Theme toggle functionality
    const themeToggle = document.getElementById('theme-toggle');
    const body = document.body;
    
    // Load saved theme or default to light
    const savedTheme = localStorage.getItem('theme') || 'light';
    if (savedTheme === 'dark') {
        body.setAttribute('data-theme', 'dark');
        themeToggle.textContent = '☀️';
    }
    
    themeToggle.addEventListener('click', function() {
        const currentTheme = body.getAttribute('data-theme');
        if (currentTheme === 'dark') {
            body.removeAttribute('data-theme');
            themeToggle.textContent = '🌙';
            localStorage.setItem('theme', 'light');
        } else {
            body.setAttribute('data-theme', 'dark');
            themeToggle.textContent = '☀️';
            localStorage.setItem('theme', 'dark');
        }
    });
    
    // Mapping of sections to markdown files
    const sectionMap = {
        'home': { file: 'home.md', target: 'home-text' },
        'about': { file: 'about.md', target: 'about-text' },
        'news': { file: 'news.md', target: 'news-text' },
        'publications': { file: 'publications.md', target: 'publications-text' },
        'honors': { file: 'honors.md', target: 'honors-text' }
    };
    
    // Function to load markdown content
    async function loadMarkdown(filename, targetId) {
        try {
            const response = await fetch(filename);
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            const markdown = await response.text();
            const html = marked.parse(markdown);
            document.getElementById(targetId).innerHTML = html;
        } catch (error) {
            console.error('Error loading markdown:', error);
            document.getElementById(targetId).innerHTML = `<p>Error loading content. Please check if ${filename} exists.</p>`;
        }
    }
    
    // Load all markdown content on page load
    async function loadAllContent() {
        for (const [sectionKey, { file, target }] of Object.entries(sectionMap)) {
            await loadMarkdown(file, target);
        }
    }
    
    // Smooth scroll navigation
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const href = this.getAttribute('href');
            const sectionId = href.substring(1); // Remove the '#'
            const targetSection = document.getElementById(sectionId);
            
            if (targetSection) {
                targetSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
                
                // Update active nav link
                navLinks.forEach(navLink => navLink.classList.remove('active'));
                this.classList.add('active');
                
                // Update URL without page refresh
                history.pushState(null, '', href);
            }
        });
    });
    
    // Intersection Observer for updating active nav link on scroll
    const observerOptions = {
        root: null,
        rootMargin: '-100px 0px -50% 0px',
        threshold: 0
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const sectionId = entry.target.id;
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }, observerOptions);
    
    // Observe all content sections
    document.querySelectorAll('.content-section').forEach(section => {
        observer.observe(section);
    });
    
    // Handle browser back/forward buttons
    window.addEventListener('popstate', function(e) {
        const hash = window.location.hash;
        if (hash) {
            const targetSection = document.querySelector(hash);
            if (targetSection) {
                targetSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        } else {
            // Scroll to top if no hash
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }
    });
    
    // Load all content when page loads
    loadAllContent();
    
    // Set initial active nav link based on URL hash or default to home
    const initialHash = window.location.hash || '#home';
    const initialActiveLink = document.querySelector(`[href="${initialHash}"]`);
    if (initialActiveLink) {
        navLinks.forEach(link => link.classList.remove('active'));
        initialActiveLink.classList.add('active');
    }
});