const projectsData = [
    {
        name: "Tim Hortons Panama",
        subtitle: "Cloud Architecture",
        description: "High-availability cloud architecture for Panama's largest coffee chain.",
        technologies: "Angular AWS Docker",
        website: "https://timhortons.com.pa"
    },
    {
        name: "Kuentro",
        subtitle: "Fintech",
        description: "Fintech platform with payment gateway integration and real-time transaction management.",
        technologies: "Laravel Vue.js MySQL",
        website: "https://kuestra.com"
    },
    {
        name: "FlexPark",
        subtitle: "Parking Management",
        description: "Parking management platform with real-time analytics and space optimization.",
        technologies: "Vue.js Node.js PostgreSQL",
        website: "https://flexpark.es"
    },
    {
        name: "AZA",
        subtitle: "Legal Portal",
        description: "Legal portal built with Vue.js, HubSpot CRM integration and Zapier automation.",
        technologies: "Vue.js PHP HubSpot",
        website: "https://aza.lawyer/"
    },
    {
        name: "Digerso Group",
        subtitle: "Financial Services",
        description: "Financial services platform for loans and credit repair.",
        technologies: "WordPress PHP MySQL",
        website: "https://digersogroup.com"
    },
    {
        name: "FitClubStore",
        subtitle: "E-commerce",
        description: "E-commerce with WhatsApp payment gateway and custom WordPress/WooCommerce plugins.",
        technologies: "WordPress WooCommerce PHP",
        website: "https://fitclubstore.com/"
    },
    {
        name: "TuHebreo",
        subtitle: "E-Learning",
        description: "Online learning platform for Hebrew courses with interactive content.",
        technologies: "WordPress PHP JavaScript",
        website: "http://tuhebreo.com"
    },
    {
        name: "Carrent Cartagena",
        subtitle: "Rent a Car",
        description: "Vehicle rental website in Cartagena, Colombia with SEO optimization.",
        technologies: "WordPress PHP MySQL",
        website: "https://carrentcartagena.com/"
    },
    {
        name: "Brands Solution",
        subtitle: "Corporate",
        description: "Corporate business website built with WordPress and Elementor.",
        technologies: "WordPress Elementor",
        website: "https://brands-solutions.com"
    },
    {
        name: "Diesel Total",
        subtitle: "Corporate & Branding",
        description: "Corporate branding design and informational landing page with brand identity manual.",
        technologies: "WordPress PHP HTML5 CSS3",
        website: "http://solucionesdieseltotal.com/"
    },
    {
        name: "Carrent del Caribe",
        subtitle: "Rent a Car",
        description: "Vehicle rental platform throughout Colombian territory.",
        technologies: "PHP HTML5 CSS3 MySQL",
        website: "http://carrent.com.co/"
    },
    {
        name: "App Invenciones",
        subtitle: "Web App",
        description: "Logo development and refreshment for App Invenciones.",
        technologies: "PHP HTML5 CSS3 JavaScript",
        website: "http://appinvenciones.com.ve"
    },
    {
        name: "Somos Luz Chile",
        subtitle: "Landing Page",
        description: "Informational landing page for service company in Chile.",
        technologies: "WordPress HTML5 CSS3",
        website: "http://somosluz.cl/"
    },
    {
        name: "Lynx Consulting",
        subtitle: "Corporate",
        description: "Landing page development for consulting firm.",
        technologies: "WordPress PHP HTML5 CSS3",
        website: "http://lynxconsulting.net/"
    },
    {
        name: "CMT Noticias",
        subtitle: "News Portal",
        description: "News portal and digital portfolio for architecture and construction.",
        technologies: "WordPress PHP HTML5 CSS3",
        website: "https://cmtnoticias.com/"
    },
    {
        name: "SCS Colombia",
        subtitle: "Corporate",
        description: "Website for multi-service company in Colombia.",
        technologies: "PHP HTML5 CSS3 JavaScript",
        website: "http://scsdecolombia.com/"
    }
];

function renderProject(project) {
    const techs = project.technologies.split(' ');
    
    return `
        <article class="pf-project-card">
            <div class="pf-project-header">
                <h3>${project.name}</h3>
                <a href="${project.website}" target="_blank" rel="noopener" class="pf-project-link">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6"/>
                        <polyline points="15 3 21 3 21 9"/>
                        <line x1="10" y1="14" x2="21" y2="3"/>
                    </svg>
                </a>
            </div>
            ${project.subtitle ? `<div class="pf-project-subtitle">${project.subtitle}</div>` : ''}
            <p class="pf-project-description">${project.description}</p>
            <div class="pf-project-techs">
                ${techs.map(t => `<span class="pf-project-tech">${t}</span>`).join('')}
            </div>
        </article>
    `;
}

function getUniqueTechnologies() {
    const allTechs = projectsData.flatMap(p => p.technologies.split(' '));
    const unique = [...new Set(allTechs)].sort();
    return unique.filter(t => t.length > 2).slice(0, 10);
}

function renderFilters() {
    const techs = getUniqueTechnologies();
    const filters = ['all', 'WordPress', 'Vue', 'Angular', 'Laravel', 'Fintech', 'E-commerce'];
    const container = document.getElementById('filterTags');
    
    const labels = {
        'all': 'All',
        'WordPress': 'WordPress',
        'Vue': 'Vue.js',
        'Angular': 'Angular',
        'Laravel': 'Laravel',
        'Fintech': 'Fintech',
        'E-commerce': 'E-commerce'
    };

    container.innerHTML = filters.map(f => `
        <button class="pf-filter-tag ${f === 'all' ? 'active' : ''}" 
                data-filter="${f}" 
                onclick="setFilter('${f}')">
            ${labels[f] || f}
        </button>
    `).join('');
}

let currentFilter = 'all';

function filterProjects() {
    const search = document.getElementById('search').value.toLowerCase();
    const cards = document.querySelectorAll('.pf-project-card');
    let visible = 0;

    cards.forEach(card => {
        const title = card.querySelector('h3').textContent.toLowerCase();
        const subtitle = card.querySelector('.pf-project-subtitle')?.textContent.toLowerCase() || '';
        const desc = card.querySelector('.pf-project-description').textContent.toLowerCase();
        const techs = card.querySelector('.pf-project-techs').textContent.toLowerCase();

        const matchesSearch = !search || 
            title.includes(search) || 
            subtitle.includes(search) || 
            desc.includes(search) || 
            techs.includes(search);
        
        const matchesFilter = currentFilter === 'all' || 
            techs.includes(currentFilter.toLowerCase());

        if (matchesSearch && matchesFilter) {
            card.classList.remove('hidden');
            visible++;
        } else {
            card.classList.add('hidden');
        }
    });

    const noResults = document.getElementById('noResults');
    if (noResults) {
        noResults.style.display = visible === 0 ? 'block' : 'none';
    }
    const countEl = document.getElementById('projectsCount');
    if (countEl) {
        countEl.textContent = `${visible} project${visible !== 1 ? 's' : ''}`;
    }
}

function setFilter(filter) {
    currentFilter = filter;
    document.querySelectorAll('.pf-filter-tag').forEach(tag => {
        const isActive = tag.dataset.filter === filter;
        tag.classList.toggle('active', isActive);
        tag.setAttribute('aria-pressed', isActive);
    });
    filterProjects();
}

function loadMoreProjects() {
    const hiddenCards = document.querySelectorAll('.pf-project-card.hidden');
    hiddenCards.forEach(card => {
        card.classList.remove('hidden');
    });
    const loadMoreBtn = document.getElementById('loadMoreBtn');
    if (loadMoreBtn) {
        loadMoreBtn.classList.add('hidden');
    }
}

function initProjects() {
    const allCards = projectsData.map((project, index) => {
        const card = renderProject(project);
        return index >= 6 ? card.replace('class="pf-project-card"', 'class="pf-project-card hidden"') : card;
    });
    const grid = document.getElementById('projectsGrid');
    if (grid) {
        grid.innerHTML = allCards.join('');
    }
    
    const visibleCount = Math.min(6, projectsData.length);
    const countEl = document.getElementById('projectsCount');
    if (countEl) {
        countEl.textContent = `${visibleCount} of ${projectsData.length} projects`;
    }
    
    const loadMoreBtn = document.getElementById('loadMoreBtn');
    if (loadMoreBtn && projectsData.length <= 6) {
        loadMoreBtn.classList.add('hidden');
    }
}

document.addEventListener('DOMContentLoaded', () => {
    const grid = document.getElementById('projectsGrid');
    if (!grid) return;
    
    initProjects();
    renderFilters();

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    
    if (prefersReducedMotion) {
        console.log('Reduced motion enabled, skipping animations');
    } else {
        const lenis = new Lenis({
            duration: 1.4,
            easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
            smooth: true,
        });

        function raf(time) {
            lenis.raf(time);
            requestAnimationFrame(raf);
        }
        requestAnimationFrame(raf);

        gsap.registerPlugin(ScrollTrigger);
        lenis.on('scroll', ScrollTrigger.update);
        gsap.ticker.add((time) => lenis.raf(time * 1000));
        gsap.ticker.lagSmoothing(0);

        gsap.from('.pf-profile', {
            opacity: 0, y: 30, duration: 1, ease: 'power3.out'
        });

        gsap.from('.pf-tech-badge', {
            scrollTrigger: { trigger: '.pf-tech', start: 'top 70%' },
            opacity: 0, scale: 0.8, stagger: 0.05, duration: 0.6, ease: 'back.out(1.7)'
        });

        gsap.from('.pf-project-card', {
            scrollTrigger: { trigger: '.pf-projects-grid', start: 'top 70%' },
            opacity: 0, y: 40, stagger: 0.1, duration: 0.7, ease: 'power3.out'
        });

        gsap.from('.pf-contact', {
            scrollTrigger: { trigger: '.pf-contact', start: 'top 70%' },
            opacity: 0, y: 40, duration: 0.8, ease: 'power3.out'
        });

        console.log('Portfolio animations configured!');
    }
});