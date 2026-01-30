 document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                    
                    // Close mobile menu if open
                    const navbarCollapse = document.querySelector('.navbar-collapse');
                    if (navbarCollapse.classList.contains('show')) {
                        navbarCollapse.classList.remove('show');
                    }
                }
            });
        });

        // Navbar Background on Scroll
        window.addEventListener('scroll', function() {
            const navbar = document.querySelector('.navbar');
            if (window.scrollY > 50) {
                navbar.style.background = 'rgba(255, 255, 255, 0.98)';
                navbar.style.boxShadow = '0 4px 20px rgba(0,0,0,0.1)';
            } else {
                navbar.style.background = 'rgba(255, 255, 255, 0.95)';
                navbar.style.boxShadow = '0 2px 10px rgba(0,0,0,0.08)';
            }
        });

        // Active Navigation Link on Scroll
        const sections = document.querySelectorAll('section[id]');
        const navLinks = document.querySelectorAll('.nav-link');

        window.addEventListener('scroll', () => {
            let current = '';
            
            sections.forEach(section => {
                const sectionTop = section.offsetTop;
                const sectionHeight = section.clientHeight;
                if (pageYOffset >= (sectionTop - 200)) {
                    current = section.getAttribute('id');
                }
            });
            
            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${current}`) {
                    link.classList.add('active');
                }
            });
        });

        // Fruit Card Hover Effect - Image Change
        const fruitCards = document.querySelectorAll('.fruit-card');

        fruitCards.forEach(card => {
            const img = card.querySelector('.fruit-img');
            const originalSrc = img.src;
            const hoverSrc = card.getAttribute('data-hover-img');
            
            card.addEventListener('mouseenter', function() {
                if (hoverSrc) {
                    img.style.transform = 'scale(1.15) rotate(3deg)';
                    setTimeout(() => {
                        img.src = hoverSrc;
                    }, 200);
                }
            });
            
            card.addEventListener('mouseleave', function() {
                img.style.transform = 'scale(1)';
                setTimeout(() => {
                    img.src = originalSrc;
                }, 200);
            });
        });

        // Add to Cart Button Animation
        const addToCartButtons = document.querySelectorAll('.btn-add-cart');

        addToCartButtons.forEach(button => {
            button.addEventListener('click', function(e) {
                e.stopPropagation();
                
                // Create a ripple effect
                const ripple = document.createElement('span');
                ripple.style.position = 'absolute';
                ripple.style.borderRadius = '50%';
                ripple.style.background = 'rgba(255, 255, 255, 0.6)';
                ripple.style.width = '20px';
                ripple.style.height = '20px';
                ripple.style.animation = 'ripple 0.6s ease-out';
                
                const rect = this.getBoundingClientRect();
                ripple.style.left = (e.clientX - rect.left - 10) + 'px';
                ripple.style.top = (e.clientY - rect.top - 10) + 'px';
                
                this.style.position = 'relative';
                this.appendChild(ripple);
                
                // Change button text temporarily
                const originalText = this.textContent;
                this.textContent = '✓ Added!';
                this.style.background = 'var(--primary)';
                this.style.color = 'var(--white)';
                
                setTimeout(() => {
                    this.textContent = originalText;
                    this.style.background = 'var(--white)';
                    this.style.color = 'var(--primary)';
                    ripple.remove();
                }, 1500);
            });
        });

        // Contact Form Submission
        const contactForm = document.querySelector('.contact-form');

        if (contactForm) {
            contactForm.addEventListener('submit', function(e) {
                e.preventDefault();
                
                const button = this.querySelector('button[type="submit"]');
                const originalText = button.textContent;
                
                // Show loading state
                button.textContent = 'Sending...';
                button.disabled = true;
                
                // Simulate form submission
                setTimeout(() => {
                    button.textContent = '✓ Message Sent!';
                    button.style.background = 'linear-gradient(135deg, #27ae60, #2ecc71)';
                    
                    // Reset form
                    this.reset();
                    
                    // Reset button after 3 seconds
                    setTimeout(() => {
                        button.textContent = originalText;
                        button.disabled = false;
                        button.style.background = '';
                    }, 3000);
                }, 1500);
            });
        }

        // Login Form Submission
        const loginForm = document.querySelector('.login-form');

        if (loginForm) {
            loginForm.addEventListener('submit', function(e) {
                e.preventDefault();
                
                const button = this.querySelector('button[type="submit"]');
                const originalText = button.textContent;
                
                // Show loading state
                button.textContent = 'Signing In...';
                button.disabled = true;
                
                // Simulate login
                setTimeout(() => {
                    button.textContent = '✓ Welcome Back!';
                    button.style.background = 'linear-gradient(135deg, #27ae60, #2ecc71)';
                    
                    setTimeout(() => {
                        button.textContent = originalText;
                        button.disabled = false;
                        button.style.background = '';
                        // In a real app, redirect to dashboard
                        alert('Login functionality would redirect to your dashboard!');
                    }, 2000);
                }, 1500);
            });
        }

        // Newsletter Form Submission
        const newsletterForm = document.querySelector('.newsletter-form');

        if (newsletterForm) {
            newsletterForm.addEventListener('submit', function(e) {
                e.preventDefault();
                
                const button = this.querySelector('button');
                const input = this.querySelector('input');
                const email = input.value;
                
                // Show success animation
                button.innerHTML = '<i class="fas fa-check"></i>';
                button.style.background = '#27ae60';
                
                input.value = 'Subscribed!';
                input.disabled = true;
                
                setTimeout(() => {
                    button.innerHTML = '<i class="fas fa-paper-plane"></i>';
                    button.style.background = '';
                    input.value = '';
                    input.disabled = false;
                }, 3000);
            });
        }

        // Scroll Animations
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -100px 0px'
        };

        const observer = new IntersectionObserver(function(entries) {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }
            });
        }, observerOptions);

        // Observe elements for scroll animations
        document.querySelectorAll('.fruit-card, .contact-item, .about-img-1, .about-img-2').forEach(el => {
            el.style.opacity = '0';
            el.style.transform = 'translateY(30px)';
            el.style.transition = 'all 0.6s ease';
            observer.observe(el);
        });

        // Counter Animation for Stats
        const stats = document.querySelectorAll('.stat-item h3');
        const statsSection = document.querySelector('.about-stats');

        if (statsSection) {
            const statsObserver = new IntersectionObserver(function(entries) {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        stats.forEach(stat => {
                            const target = parseInt(stat.textContent);
                            const increment = target / 50;
                            let current = 0;
                            
                            const updateCounter = () => {
                                current += increment;
                                if (current < target) {
                                    stat.textContent = Math.ceil(current) + (stat.textContent.includes('+') ? '+' : stat.textContent.includes('%') ? '%' : '');
                                    requestAnimationFrame(updateCounter);
                                } else {
                                    stat.textContent = target + (stat.textContent.includes('+') ? '+' : stat.textContent.includes('%') ? '%' : '');
                                }
                            };
                            
                            updateCounter();
                        });
                        statsObserver.unobserve(entry.target);
                    }
                });
            }, { threshold: 0.5 });
            
            statsObserver.observe(statsSection);
        }

        // Parallax Effect on Hero Image
        window.addEventListener('scroll', function() {
            const heroImage = document.querySelector('.hero-image');
            if (heroImage) {
                const scrolled = window.pageYOffset;
                const rate = scrolled * 0.3;
                heroImage.style.transform = `translateY(${rate}px)`;
            }
        });

        // Fruit Card Click Effect
        fruitCards.forEach(card => {
            card.addEventListener('click', function(e) {
                if (!e.target.classList.contains('btn-add-cart')) {
                    // Add a pulse animation
                    this.style.animation = 'pulse 0.5s ease';
                    
                    setTimeout(() => {
                        this.style.animation = '';
                    }, 500);
                }
            });
        });

        // Social Login Buttons
        const socialButtons = document.querySelectorAll('.btn-social');

        socialButtons.forEach(button => {
            button.addEventListener('click', function() {
                const platform = this.textContent.includes('Google') ? 'Google' : 'Facebook';
                alert(`${platform} login would be integrated here with OAuth!`);
            });
        });

        // Add loading animation on page load
        window.addEventListener('load', function() {
            document.body.style.opacity = '0';
            document.body.style.transition = 'opacity 0.5s ease';
            
            setTimeout(() => {
                document.body.style.opacity = '1';
            }, 100);
        });

        // Hide scroll indicator after first scroll
        let scrolled = false;
        window.addEventListener('scroll', function() {
            if (!scrolled && window.scrollY > 100) {
                const scrollIndicator = document.querySelector('.scroll-indicator');
                if (scrollIndicator) {
                    scrollIndicator.style.opacity = '0';
                    scrollIndicator.style.pointerEvents = 'none';
                }
                scrolled = true;
            }
        });

        console.log('🍎 FreshHarvest Website Loaded Successfully!');
        console.log('✨ Features: Smooth scrolling, hover effects, animations, and more!');
 