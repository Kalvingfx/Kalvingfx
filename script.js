// Portfolio Website JavaScript
document.addEventListener('DOMContentLoaded', function() {
    // Navigation functionality
    const navToggle = document.querySelector('.nav-toggle');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    // Mobile navigation toggle
    navToggle.addEventListener('click', function() {
        navMenu.classList.toggle('active');
        navToggle.classList.toggle('active');
    });

    // Close mobile menu when clicking on a link
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            navMenu.classList.remove('active');
            navToggle.classList.remove('active');
        });
    });

    // Smooth scrolling for navigation links
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            // Only prevent default for anchor links (same-page navigation)
            if (targetId.startsWith('#')) {
                e.preventDefault();
                const targetSection = document.querySelector(targetId);
                if (targetSection) {
                    const headerHeight = document.querySelector('.header').offsetHeight;
                    const targetPosition = targetSection.offsetTop - headerHeight;
                    
                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });

    // Active navigation link based on scroll position
    function updateActiveNavLink() {
        const sections = document.querySelectorAll('section[id]');
        const scrollPosition = window.scrollY + window.innerHeight / 2;

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');

            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }

    // Scroll animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    // Add animation classes to elements
    function addAnimationClasses() {
        // Hero animations
        const heroContent = document.querySelector('.hero-content');
        if (heroContent) {
            heroContent.classList.add('fade-in');
        }

        const heroImage = document.querySelector('.hero-image-wrapper');
        if (heroImage) {
            heroImage.classList.add('slide-in-left');
        }

        const heroText = document.querySelector('.hero-text');
        if (heroText) {
            heroText.classList.add('slide-in-right');
        }

        // Section animations
        const sectionHeaders = document.querySelectorAll('.section-header');
        sectionHeaders.forEach((header, index) => {
            header.classList.add('fade-in');
            header.style.animationDelay = `${index * 0.2}s`;
        });

        const glassCards = document.querySelectorAll('.glass-card');
        glassCards.forEach((card, index) => {
            card.classList.add('fade-in');
            card.style.animationDelay = `${index * 0.1}s`;
        });

        const projectCards = document.querySelectorAll('.project-card');
        projectCards.forEach((card, index) => {
            card.classList.add('fade-in');
            card.style.animationDelay = `${index * 0.15}s`;
        });

        const skillItems = document.querySelectorAll('.skill-item');
        skillItems.forEach((item, index) => {
            item.classList.add('slide-in-left');
            item.style.animationDelay = `${index * 0.1}s`;
        });

        const stats = document.querySelectorAll('.stat');
        stats.forEach((stat, index) => {
            stat.classList.add('fade-in');
            stat.style.animationDelay = `${index * 0.1}s`;
        });

        // Observe all animated elements
        const animatedElements = document.querySelectorAll('.fade-in, .slide-in-left, .slide-in-right');
        animatedElements.forEach(element => {
            observer.observe(element);
        });
    }

    // Animate skill bars when they come into view
    const skillObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const skillBars = entry.target.querySelectorAll('.skill-progress');
                skillBars.forEach(bar => {
                    const width = bar.style.width;
                    bar.style.width = '0%';
                    setTimeout(() => {
                        bar.style.width = width;
                    }, 200);
                });
                skillObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    const skillsSection = document.querySelector('.skills-content');
    if (skillsSection) {
        skillObserver.observe(skillsSection);
    }

    // Parallax effect for floating shapes
    function updateParallax() {
        const scrolled = window.pageYOffset;
        const shapes = document.querySelector('.floating-shapes');
        if (shapes) {
            const speed = 0.5;
            shapes.style.transform = `translateY(${scrolled * speed}px)`;
        }
    }

    // Header background on scroll
    function updateHeaderBackground() {
        const header = document.querySelector('.header');
        if (window.scrollY > 50) {
            header.style.background = 'rgba(255, 255, 255, 0.15)';
            header.style.backdropFilter = 'blur(20px)';
        } else {
            header.style.background = 'var(--glass-bg)';
            header.style.backdropFilter = 'blur(var(--blur-lg))';
        }
    }

    // Counter animation for statistics
    function animateCounters() {
        const counters = document.querySelectorAll('.stat-number');
        const speed = 200;

        counters.forEach(counter => {
            const target = counter.innerText;
            const isPercentage = target.includes('%');
            const hasPlus = target.includes('+');
            const numericValue = parseInt(target.replace(/[^0-9]/g, ''));
            
            let current = 0;
            const increment = numericValue / speed;

            const updateCounter = () => {
                current += increment;
                if (current < numericValue) {
                    let displayValue = Math.ceil(current);
                    if (hasPlus) displayValue += '+';
                    if (isPercentage) displayValue += '%';
                    counter.innerText = displayValue;
                    requestAnimationFrame(updateCounter);
                } else {
                    counter.innerText = target;
                }
            };

            // Start animation when element is visible
            const counterObserver = new IntersectionObserver(function(entries) {
                if (entries[0].isIntersecting) {
                    updateCounter();
                    counterObserver.unobserve(counter);
                }
            }, { threshold: 0.5 });

            counterObserver.observe(counter);
        });
    }

    // Typing effect for hero title
    function typeWriter() {
        const heroTitle = document.querySelector('.gradient-text');
        if (!heroTitle) return;
        
        const text = heroTitle.innerText;
        heroTitle.innerText = '';
        let index = 0;

        function type() {
            if (index < text.length) {
                heroTitle.innerText += text.charAt(index);
                index++;
                setTimeout(type, 100);
            }
        }

        // Start typing after page load
        setTimeout(type, 500);
    }

    // Initialize all functionality
    function init() {
        addAnimationClasses();
        animateCounters();
        typeWriter();
        updateActiveNavLink();
        updateHeaderBackground();
    }

    // Event listeners
    window.addEventListener('scroll', function() {
        updateActiveNavLink();
        updateHeaderBackground();
        updateParallax();
    });

    window.addEventListener('resize', function() {
        // Close mobile menu on resize
        if (window.innerWidth > 768) {
            navMenu.classList.remove('active');
            navToggle.classList.remove('active');
        }
    });

    // Initialize on load
    init();

    // Add hover effect to project cards
    const projectCards = document.querySelectorAll('.project-card');
    projectCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.02)';
        });

        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });

    // Add click feedback to buttons
    const buttons = document.querySelectorAll('.btn');
    buttons.forEach(button => {
        button.addEventListener('click', function(e) {
            // Create ripple effect
            const ripple = document.createElement('span');
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;

            ripple.style.width = ripple.style.height = size + 'px';
            ripple.style.left = x + 'px';
            ripple.style.top = y + 'px';
            ripple.classList.add('ripple');

            this.appendChild(ripple);

            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
    });

    // Add CSS for ripple effect
    const style = document.createElement('style');
    style.textContent = `
        .btn {
            position: relative;
            overflow: hidden;
        }
        
        .ripple {
            position: absolute;
            border-radius: 50%;
            background: rgba(255, 255, 255, 0.5);
            transform: scale(0);
            animation: ripple-animation 0.6s ease-out;
            pointer-events: none;
        }
        
        @keyframes ripple-animation {
            to {
                transform: scale(4);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);

    // Add smooth reveal for contact methods
    const contactMethods = document.querySelectorAll('.contact-method');
    contactMethods.forEach((method, index) => {
        method.style.opacity = '0';
        method.style.transform = 'translateY(20px)';
        method.style.transition = 'all 0.5s ease';
        method.style.transitionDelay = `${index * 0.1}s`;

        const contactObserver = new IntersectionObserver(function(entries) {
            if (entries[0].isIntersecting) {
                method.style.opacity = '1';
                method.style.transform = 'translateY(0)';
                contactObserver.unobserve(method);
            }
        }, { threshold: 0.5 });

        contactObserver.observe(method);
    });

    // Project filtering functionality
    initProjectFiltering();

    console.log('Portfolio website initialized successfully!');
});

// Project filtering system
function initProjectFiltering() {
    // Sample additional projects data
    const additionalProjects = {
        'digital-art': [
            {
                title: 'Fantasy Landscape',
                category: 'Digital Art',
                description: 'A breathtaking fantasy landscape featuring mystical mountains and ethereal lighting.',
                image: 'asset/asset pics/hamelen 2.png',
                tags: ['Digital Art', 'Landscape', 'Fantasy'],
                tools: 'Photoshop, Procreate'
            },
            {
                title: 'Abstract Composition',
                category: 'Digital Art',
                description: 'An abstract digital composition exploring color theory and geometric forms.',
                image: 'asset/asset pics/hamelen 2.png',
                tags: ['Digital Art', 'Abstract', 'Experimental'],
                tools: 'Illustrator, Photoshop'
            },
            {
                title: 'Character Concept Art',
                category: 'Character Design',
                description: 'Original character concept design for a fantasy RPG game.',
                image: 'asset/asset pics/solomon_tigab.jpg',
                tags: ['Character Design', 'Concept Art', 'Game Design'],
                tools: 'Procreate, Photoshop'
            }
        ],
        'character-design': [
            {
                title: 'Fantasy Character Series',
                category: 'Character Design',
                description: 'A series of fantasy characters for an upcoming animated series.',
                image: 'asset/asset pics/solomon_tigab.jpg',
                tags: ['Character Design', 'Fantasy', 'Animation'],
                tools: 'Procreate, Photoshop'
            },
            {
                title: 'Superhero Concepts',
                category: 'Character Design',
                description: 'Original superhero character designs with detailed backstories.',
                image: 'asset/asset pics/hamelen 2.png',
                tags: ['Character Design', 'Superhero', 'Concept Art'],
                tools: 'Photoshop, Clip Studio Paint'
            },
            {
                title: 'Animal Characters',
                category: 'Character Design',
                description: 'Anthropomorphic animal characters for children\'s book illustration.',
                image: 'asset/asset pics/solomon_tigab.jpg',
                tags: ['Character Design', 'Illustration', 'Children\'s Art'],
                tools: 'Procreate, Illustrator'
            }
        ],
        'branding': [
            {
                title: 'Tech Startup Identity',
                category: 'Branding',
                description: 'Complete brand identity for a new technology startup company.',
                image: 'asset/asset pics/sefato.jpg',
                tags: ['Branding', 'Logo Design', 'Tech'],
                tools: 'Illustrator, Figma'
            },
            {
                title: 'Restaurant Branding',
                category: 'Branding',
                description: 'Full branding package for a modern restaurant chain.',
                image: 'asset/asset pics/sefato.jpg',
                tags: ['Branding', 'Hospitality', 'Menu Design'],
                tools: 'Illustrator, InDesign'
            },
            {
                title: 'Fashion Brand Logo',
                category: 'Branding',
                description: 'Elegant logo design for a sustainable fashion brand.',
                image: 'asset/asset pics/sefato.jpg',
                tags: ['Branding', 'Fashion', 'Logo Design'],
                tools: 'Illustrator, Photoshop'
            }
        ],
        'pixel-art': [
            {
                title: 'Retro Game Sprites',
                category: 'Pixel Art',
                description: 'Complete sprite set for a retro-style indie game.',
                image: 'asset/asset pics/pixel.jpg',
                tags: ['Pixel Art', 'Game Design', 'Sprites'],
                tools: 'Aseprite, Photoshop'
            },
            {
                title: 'Pixel Character Animations',
                category: 'Pixel Art',
                description: 'Animated pixel art characters with smooth 8-frame cycles.',
                image: 'asset/asset pics/pixel.jpg',
                tags: ['Pixel Art', 'Animation', 'Game Assets'],
                tools: 'Aseprite, GraphicsGale'
            },
            {
                title: 'Isometric Pixel Scenes',
                category: 'Pixel Art',
                description: 'Detailed isometric pixel art scenes for game environments.',
                image: 'asset/asset pics/pixel.jpg',
                tags: ['Pixel Art', 'Isometric', 'Environment Art'],
                tools: 'Aseprite, Photoshop'
            }
        ]
    };

    // Filter buttons functionality
    const filterButtons = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');
    const additionalProjectsSection = document.getElementById('additional-projects');
    const categoryTitle = document.getElementById('category-title');
    const categorySubtitle = document.getElementById('category-subtitle');
    const categoryProjectsGrid = document.getElementById('category-projects-grid');

    // Add click handlers to filter buttons
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            const category = this.getAttribute('data-category');
            filterProjects(category);
        });
    });

    // Add click handlers to project tags
    const projectTags = document.querySelectorAll('.project-tag');
    projectTags.forEach(tag => {
        tag.addEventListener('click', function(e) {
            e.stopPropagation();
            const tagCategory = this.getAttribute('data-tag');
            filterProjects(tagCategory);
        });
    });

    // Main filter function
    window.filterProjects = function(category) {
        // Update active filter button
        filterButtons.forEach(btn => {
            btn.classList.remove('active');
            btn.style.background = 'rgba(255,255,255,0.1)';
            btn.style.border = '1px solid rgba(255,255,255,0.2)';
        });
        
        const activeBtn = document.querySelector(`[data-category="${category}"]`);
        if (activeBtn) {
            activeBtn.classList.add('active');
            activeBtn.style.background = 'var(--primary-color)';
            activeBtn.style.border = 'none';
        }

        // Filter project cards
        projectCards.forEach(card => {
            const cardCategories = card.getAttribute('data-category');
            if (category === 'all' || cardCategories.includes(category)) {
                card.style.display = 'block';
                card.style.animation = 'fadeIn 0.5s ease';
            } else {
                card.style.display = 'none';
            }
        });

        // Show/hide additional projects section
        if (category !== 'all' && additionalProjects[category]) {
            showAdditionalProjects(category, additionalProjects[category]);
        } else {
            additionalProjectsSection.style.display = 'none';
        }

        // Smooth scroll to top of projects section
        document.querySelector('.projects').scrollIntoView({ behavior: 'smooth', block: 'start' });
    };

    // Show additional projects for selected category
    function showAdditionalProjects(category, projects) {
        // Update section title and subtitle
        const categoryNames = {
            'digital-art': 'Digital Art Works',
            'character-design': 'Character Design Portfolio',
            'branding': 'Branding Projects',
            'pixel-art': 'Pixel Art Collection'
        };

        const categoryDescriptions = {
            'digital-art': 'More digital artwork and illustrations',
            'character-design': 'Additional character designs and concepts',
            'branding': 'More branding and identity projects',
            'pixel-art': 'Additional pixel art and game assets'
        };

        categoryTitle.textContent = categoryNames[category] || 'Similar Works';
        categorySubtitle.textContent = categoryDescriptions[category] || 'More projects in this category';

        // Clear and populate projects grid
        categoryProjectsGrid.innerHTML = '';

        projects.forEach((project, index) => {
            const projectCard = createProjectCard(project, index);
            categoryProjectsGrid.appendChild(projectCard);
        });

        // Show the section with animation
        additionalProjectsSection.style.display = 'block';
        additionalProjectsSection.style.animation = 'fadeIn 0.5s ease';
    }

    // Create project card element
    function createProjectCard(project, index) {
        const card = document.createElement('div');
        card.className = 'project-card glass-card';
        card.style.animationDelay = `${index * 0.1}s`;
        card.style.animation = 'fadeIn 0.5s ease forwards';

        const tagsHTML = project.tags.map(tag => 
            `<span class="project-tag" data-tag="${project.category}" style="padding: 0.25rem 0.75rem; background: rgba(8,145,178,0.2); border-radius: 20px; font-size: 0.8rem; cursor: pointer; transition: all 0.3s ease;">${tag}</span>`
        ).join('');

        card.innerHTML = `
            <div class="project-image-wrapper" onclick="filterProjects('${project.category}')">
                <img src="${project.image}" alt="${project.title}" class="project-image" style="cursor: pointer;">
                <div class="project-overlay">
                    <h3 class="project-title">${project.title}</h3>
                    <p class="project-category">${project.category}</p>
                    <div style="margin-top: 0.5rem; font-size: 0.8rem; opacity: 0.9;">Click for similar works →</div>
                </div>
            </div>
            <div style="padding: 1.5rem;">
                <h4 style="margin-bottom: 0.5rem; color: #8b5cf6;">${project.title}</h4>
                <p style="color: rgba(255,255,255,0.8); font-size: 0.9rem; margin-bottom: 1rem;">
                    ${project.description}
                </p>
                <div style="display: flex; flex-wrap: wrap; gap: 0.5rem; margin-bottom: 1rem;">
                    ${tagsHTML}
                </div>
                <p style="font-size: 0.85rem; opacity: 0.7;">Created with ${project.tools}</p>
            </div>
        `;

        // Add click handlers to tags in the new card
        const newTags = card.querySelectorAll('.project-tag');
        newTags.forEach(tag => {
            tag.addEventListener('click', function(e) {
                e.stopPropagation();
                const tagCategory = this.getAttribute('data-tag');
                filterProjects(tagCategory);
            });
        });

        return card;
    }

    // Add hover effects for filter buttons
    filterButtons.forEach(button => {
        button.addEventListener('mouseenter', function() {
            if (!this.classList.contains('active')) {
                this.style.background = 'rgba(255,255,255,0.2)';
                this.style.transform = 'translateY(-2px)';
            }
        });

        button.addEventListener('mouseleave', function() {
            if (!this.classList.contains('active')) {
                this.style.background = 'rgba(255,255,255,0.1)';
                this.style.transform = 'translateY(0)';
            }
        });
    });

    // Add hover effects for project tags
    document.addEventListener('mouseover', function(e) {
        if (e.target.classList.contains('project-tag')) {
            e.target.style.background = 'rgba(8,145,178,0.4)';
            e.target.style.transform = 'scale(1.05)';
        }
    });

    document.addEventListener('mouseout', function(e) {
        if (e.target.classList.contains('project-tag')) {
            e.target.style.background = 'rgba(8,145,178,0.2)';
            e.target.style.transform = 'scale(1)';
        }
    });
}
