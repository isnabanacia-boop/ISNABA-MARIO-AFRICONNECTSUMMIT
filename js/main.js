// Fonctionnalités JavaScript - AfriConnect Summit 2026
/**
 * ============================================
 * MAIN.JS - AfriConnect Summit 2026
 * Toutes les fonctionnalités JavaScript
 * ============================================
 */

// ============================================
// 1. DARK MODE / LIGHT MODE
// ============================================
document.addEventListener('DOMContentLoaded', function() {
    // Éléments
    const themeToggle = document.getElementById('themeToggle');
    const themeIcon = document.getElementById('themeIcon');
    const htmlElement = document.documentElement;
    
    // Vérifier le thème sauvegardé dans localStorage
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) {
        htmlElement.setAttribute('data-theme', savedTheme);
        updateThemeIcon(savedTheme);
    } else {
        // Si pas de thème sauvegardé, utiliser le thème clair par défaut
        htmlElement.setAttribute('data-theme', 'light');
        localStorage.setItem('theme', 'light');
        updateThemeIcon('light');
    }
    
    // Toggle du thème
    if (themeToggle) {
        themeToggle.addEventListener('click', function() {
            const currentTheme = htmlElement.getAttribute('data-theme');
            const newTheme = currentTheme === 'light' ? 'dark' : 'light';
            
            htmlElement.setAttribute('data-theme', newTheme);
            localStorage.setItem('theme', newTheme);
            updateThemeIcon(newTheme);
        });
    }
    
    // Mettre à jour l'icône du thème
    function updateThemeIcon(theme) {
        if (themeIcon) {
            if (theme === 'dark') {
                themeIcon.className = 'bi bi-sun-fill';
            } else {
                themeIcon.className = 'bi bi-moon-fill';
            }
        }
    }
});

// ============================================
// 2. NAVBAR DYNAMIQUE & MENU HAMBURGER
// ============================================
document.addEventListener('DOMContentLoaded', function() {
    const navbar = document.getElementById('navbar');
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.getElementById('navLinks');
    
    // Changement de fond après 80px de défilement
    window.addEventListener('scroll', function() {
        if (window.scrollY > 80) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
    
    // Menu hamburger
    if (hamburger && navLinks) {
        hamburger.addEventListener('click', function() {
            hamburger.classList.toggle('active');
            navLinks.classList.toggle('open');
        });
        
        // Fermer le menu quand on clique sur un lien
        const links = navLinks.querySelectorAll('a');
        links.forEach(function(link) {
            link.addEventListener('click', function() {
                hamburger.classList.remove('active');
                navLinks.classList.remove('open');
            });
        });
    }
});

// ============================================
// 3. ANIMATIONS AU SCROLL (IntersectionObserver)
// ============================================
document.addEventListener('DOMContentLoaded', function() {
    const fadeElements = document.querySelectorAll('.fade-in');
    
    if (fadeElements.length > 0) {
        const observer = new IntersectionObserver(function(entries) {
            entries.forEach(function(entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                }
            });
        }, {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        });
        
        fadeElements.forEach(function(element) {
            observer.observe(element);
        });
    }
});

// ============================================
// 4. COMPTE À REBOURS
// ============================================
document.addEventListener('DOMContentLoaded', function() {
    // Date fictive de la conférence : 15 Décembre 2026
    const conferenceDate = new Date('December 15, 2026 09:00:00').getTime();
    
    function updateCountdown() {
        const now = new Date().getTime();
        const distance = conferenceDate - now;
        
        if (distance < 0) {
            // La conférence est passée
            document.getElementById('days').textContent = '00';
            document.getElementById('hours').textContent = '00';
            document.getElementById('minutes').textContent = '00';
            document.getElementById('seconds').textContent = '00';
            return;
        }
        
        // Calculs
        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);
        
        // Mise à jour avec format à 2 chiffres
        document.getElementById('days').textContent = String(days).padStart(2, '0');
        document.getElementById('hours').textContent = String(hours).padStart(2, '0');
        document.getElementById('minutes').textContent = String(minutes).padStart(2, '0');
        document.getElementById('seconds').textContent = String(seconds).padStart(2, '0');
    }
    
    // Mettre à jour toutes les secondes
    updateCountdown();
    setInterval(updateCountdown, 1000);
});

// ============================================
// 5. COMPTEURS STATISTIQUES ANIMÉS
// ============================================
document.addEventListener('DOMContentLoaded', function() {
    const statNumbers = document.querySelectorAll('.stat-number');
    
    if (statNumbers.length > 0) {
        const observer = new IntersectionObserver(function(entries) {
            entries.forEach(function(entry) {
                if (entry.isIntersecting) {
                    const target = entry.target;
                    const targetValue = parseInt(target.getAttribute('data-target'));
                    animateCounter(target, targetValue);
                    observer.unobserve(target);
                }
            });
        }, {
            threshold: 0.5
        });
        
        statNumbers.forEach(function(stat) {
            observer.observe(stat);
        });
    }
    
    function animateCounter(element, target) {
        let current = 0;
        const duration = 2000; // 2 secondes
        const stepTime = 16; // ~60fps
        const steps = duration / stepTime;
        const increment = target / steps;
        
        const timer = setInterval(function() {
            current += increment;
            if (current >= target) {
                element.textContent = target;
                clearInterval(timer);
            } else {
                element.textContent = Math.floor(current);
            }
        }, stepTime);
    }
});

// ============================================
// 6. ONGLETS DU PROGRAMME
// ============================================
document.addEventListener('DOMContentLoaded', function() {
    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');
    
    if (tabBtns.length > 0) {
        tabBtns.forEach(function(btn) {
            btn.addEventListener('click', function() {
                // Supprimer la classe active de tous les boutons
                tabBtns.forEach(function(b) {
                    b.classList.remove('active');
                });
                
                // Ajouter la classe active au bouton cliqué
                btn.classList.add('active');
                
                // Récupérer le jour correspondant
                const day = btn.getAttribute('data-day');
                
                // Cacher tous les contenus
                tabContents.forEach(function(content) {
                    content.classList.remove('active');
                });
                
                // Afficher le contenu correspondant
                const targetContent = document.getElementById('day' + day);
                if (targetContent) {
                    targetContent.classList.add('active');
                }
            });
        });
    }
});

// ============================================
// 7. FILTRAGE DYNAMIQUE DES INTERVENANTS
// ============================================
document.addEventListener('DOMContentLoaded', function() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    const speakerCards = document.querySelectorAll('.speaker-card');
    
    if (filterBtns.length > 0 && speakerCards.length > 0) {
        filterBtns.forEach(function(btn) {
            btn.addEventListener('click', function() {
                // Supprimer la classe active de tous les filtres
                filterBtns.forEach(function(b) {
                    b.classList.remove('active');
                });
                
                // Ajouter la classe active au filtre cliqué
                btn.classList.add('active');
                
                // Récupérer la catégorie
                const filter = btn.getAttribute('data-filter');
                
                // Filtrer les cartes
                speakerCards.forEach(function(card) {
                    const category = card.getAttribute('data-category');
                    
                    if (filter === 'all' || category === filter) {
                        card.style.display = 'block';
                        // Animation d'apparition
                        card.style.animation = 'fadeIn 0.5s ease';
                    } else {
                        card.style.display = 'none';
                    }
                });
            });
        });
    }
});

// ============================================
// 8. VALIDATION DE FORMULAIRE
// ============================================
document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('contactForm');
    
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            let isValid = true;
            
            // 1. Nom complet
            const name = document.getElementById('name');
            const nameError = document.getElementById('nameError');
            if (name.value.trim().length < 3) {
                name.classList.add('error');
                name.classList.remove('success');
                nameError.classList.add('show');
                isValid = false;
            } else {
                name.classList.remove('error');
                name.classList.add('success');
                nameError.classList.remove('show');
            }
            
            // 2. Email (regex)
            const email = document.getElementById('email');
            const emailError = document.getElementById('emailError');
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email.value.trim())) {
                email.classList.add('error');
                email.classList.remove('success');
                emailError.classList.add('show');
                isValid = false;
            } else {
                email.classList.remove('error');
                email.classList.add('success');
                emailError.classList.remove('show');
            }
            
            // 3. Téléphone (minimum 8 chiffres)
            const phone = document.getElementById('phone');
            const phoneError = document.getElementById('phoneError');
            const phoneDigits = phone.value.replace(/\D/g, '');
            if (phoneDigits.length < 8) {
                phone.classList.add('error');
                phone.classList.remove('success');
                phoneError.classList.add('show');
                isValid = false;
            } else {
                phone.classList.remove('error');
                phone.classList.add('success');
                phoneError.classList.remove('show');
            }
            
            // 4. Type de participation
            const type = document.getElementById('participantType');
            const typeError = document.getElementById('typeError');
            if (type.value === '') {
                type.classList.add('error');
                type.classList.remove('success');
                typeError.classList.add('show');
                isValid = false;
            } else {
                type.classList.remove('error');
                type.classList.add('success');
                typeError.classList.remove('show');
            }
            
            // 5. Pays
            const country = document.getElementById('country');
            const countryError = document.getElementById('countryError');
            if (country.value === '') {
                country.classList.add('error');
                country.classList.remove('success');
                countryError.classList.add('show');
                isValid = false;
            } else {
                country.classList.remove('error');
                country.classList.add('success');
                countryError.classList.remove('show');
            }
            
            // 6. Message (minimum 20 caractères)
            const message = document.getElementById('message');
            const messageError = document.getElementById('messageError');
            if (message.value.trim().length < 20) {
                message.classList.add('error');
                message.classList.remove('success');
                messageError.classList.add('show');
                isValid = false;
            } else {
                message.classList.remove('error');
                message.classList.add('success');
                messageError.classList.remove('show');
            }
            
            // Si le formulaire est valide
            if (isValid) {
                const successMessage = document.getElementById('successMessage');
                successMessage.style.display = 'block';
                
                // Réinitialiser le formulaire après succès
                setTimeout(function() {
                    form.reset();
                    // Supprimer les classes de validation
                    document.querySelectorAll('.form-group input, .form-group select, .form-group textarea')
                        .forEach(function(field) {
                            field.classList.remove('success', 'error');
                        });
                    // Cacher le message de succès
                    successMessage.style.display = 'none';
                }, 4000);
            }
        });
        
        // Validation en temps réel (au changement)
        const fields = form.querySelectorAll('input, select, textarea');
        fields.forEach(function(field) {
            field.addEventListener('input', function() {
                if (this.value.trim() !== '') {
                    this.classList.remove('error');
                }
            });
        });
    }
});

// ============================================
// 9. BOUTON RETOUR EN HAUT
// ============================================
document.addEventListener('DOMContentLoaded', function() {
    const backToTopBtn = document.getElementById('backToTop');
    
    if (backToTopBtn) {
        // Afficher après 300px de défilement
        window.addEventListener('scroll', function() {
            if (window.scrollY > 300) {
                backToTopBtn.classList.add('visible');
            } else {
                backToTopBtn.classList.remove('visible');
            }
        });
        
        // Remonter en douceur
        backToTopBtn.addEventListener('click', function() {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
});

// ============================================
// 10. ANNÉE DYNAMIQUE DANS LE FOOTER
// ============================================
document.addEventListener('DOMContentLoaded', function() {
    const yearElements = document.querySelectorAll('#currentYear');
    const currentYear = new Date().getFullYear();
    
    yearElements.forEach(function(element) {
        element.textContent = currentYear;
    });
});

// ============================================
// 11. NAVBAR - RETOUR EN HAUT (défilement fluide)
// ============================================
document.addEventListener('DOMContentLoaded', function() {
    // Navigation douce pour tous les liens internes
    const internalLinks = document.querySelectorAll('a[href^="#"]');
    internalLinks.forEach(function(link) {
        link.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            if (targetId !== '#') {
                const targetElement = document.querySelector(targetId);
                if (targetElement) {
                    e.preventDefault();
                    targetElement.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
        });
    });
});

// ============================================
// 12. GESTION DES ERREURS DE CHARGEMENT DES IMAGES
// ============================================
document.addEventListener('DOMContentLoaded', function() {
    const images = document.querySelectorAll('img');
    images.forEach(function(img) {
        img.addEventListener('error', function() {
            // Remplacer par une image de remplacement si chargement échoue
            if (!this.dataset.fallback) {
                this.src = 'https://via.placeholder.com/400x400/6C3CE1/FFFFFF?text=Photo';
                this.dataset.fallback = 'true';
            }
        });
    });
});

console.log('✅ AfriConnect Summit 2026 - Toutes les fonctionnalités sont chargées !');