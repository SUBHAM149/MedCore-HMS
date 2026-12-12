
import { useEffect } from 'react';

export function useHomeAnimations() {

    useEffect(() => {

        const page = document.querySelector('.home-page');

        if (!page) return;

        const reducedMotion = window.matchMedia(
            '(prefers-reduced-motion: reduce)'
        ).matches;

        page.classList.add('home-page-loaded');

        // ==========================================
        // 1. SCROLL REVEAL ANIMATIONS
        // ==========================================

        const revealSelectors = [
            '.hero-content',
            '.hero-dashboard',
            '.floating-card',
            '.section-heading',
            '.feature-card',
            '.about-card',
            '.home-about .col-lg-6',
            '.home-cta .container',
            '.home-footer .container'
        ];

        const revealElements = page.querySelectorAll(
            revealSelectors.join(',')
        );

        revealElements.forEach((element, index) => {

            element.classList.add('home-reveal');

            element.style.setProperty(
                '--reveal-delay',
                `${(index % 6) * 100}ms`
            );

        });

        if (reducedMotion) {

            revealElements.forEach(element => {
                element.classList.add('home-visible');
            });

            return;

        }

        // ==========================================
        // 2. INTERSECTION OBSERVER
        // ==========================================

        const observer = new IntersectionObserver(

            entries => {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {

                        entry.target.classList.add('home-visible');

                        observer.unobserve(entry.target);

                    }

                });

            },

            {
                threshold: 0.12,
                rootMargin: '0px 0px -45px 0px'
            }

        );

        revealElements.forEach(element => {
            observer.observe(element);
        });

        // ==========================================
        // 3. 3D DASHBOARD TILT EFFECT
        // ==========================================

        const dashboard = page.querySelector(
            '.hero-dashboard'
        );

        const handleDashboardMove = (event) => {

            if (!dashboard) return;

            const rect = dashboard.getBoundingClientRect();

            const x = event.clientX - rect.left;
            const y = event.clientY - rect.top;

            const rotateX =
                ((y / rect.height) - 0.5) * -8;

            const rotateY =
                ((x / rect.width) - 0.5) * 8;

            dashboard.style.transform = `
                perspective(1000px)
                rotateX(${rotateX}deg)
                rotateY(${rotateY}deg)
                translateY(-5px)
            `;

        };

        const resetDashboard = () => {

            if (!dashboard) return;

            dashboard.style.transform = '';

        };

        if (dashboard) {

            dashboard.addEventListener(
                'mousemove',
                handleDashboardMove
            );

            dashboard.addEventListener(
                'mouseleave',
                resetDashboard
            );

        }

        // ==========================================
        // 4. FEATURE CARD 3D HOVER EFFECT
        // ==========================================

        const featureCards = page.querySelectorAll(
            '.feature-card'
        );

        const featureCleanups = [];

        featureCards.forEach(card => {

            const handleMove = (event) => {

                const rect = card.getBoundingClientRect();

                const x = event.clientX - rect.left;
                const y = event.clientY - rect.top;

                const rotateX =
                    ((y / rect.height) - 0.5) * -6;

                const rotateY =
                    ((x / rect.width) - 0.5) * 6;

                card.style.transform = `
                    perspective(900px)
                    rotateX(${rotateX}deg)
                    rotateY(${rotateY}deg)
                    translateY(-8px)
                `;

            };

            const handleLeave = () => {

                card.style.transform = '';

            };

            card.addEventListener('mousemove', handleMove);

            card.addEventListener('mouseleave', handleLeave);

            featureCleanups.push(() => {

                card.removeEventListener('mousemove', handleMove);

                card.removeEventListener('mouseleave', handleLeave);

                card.style.transform = '';

            });

        });

        // ==========================================
        // 5. MOUSE PARALLAX FLOATING CARDS
        // ==========================================

        const heroVisual = page.querySelector(
            '.hero-visual'
        );

        const floatingOne = page.querySelector(
            '.floating-card-one'
        );

        const floatingTwo = page.querySelector(
            '.floating-card-two'
        );

        const handleParallax = (event) => {

            if (!heroVisual) return;

            const rect = heroVisual.getBoundingClientRect();

            const x =
                (event.clientX - rect.left) / rect.width - 0.5;

            const y =
                (event.clientY - rect.top) / rect.height - 0.5;

            if (floatingOne) {

                floatingOne.style.marginLeft = `${x * 15}px`;

                floatingOne.style.marginTop = `${y * 15}px`;

            }

            if (floatingTwo) {

                floatingTwo.style.marginLeft = `${x * -18}px`;

                floatingTwo.style.marginTop = `${y * -18}px`;

            }

        };

        const resetParallax = () => {

            if (floatingOne) {

                floatingOne.style.marginLeft = '';

                floatingOne.style.marginTop = '';

            }

            if (floatingTwo) {

                floatingTwo.style.marginLeft = '';

                floatingTwo.style.marginTop = '';

            }

        };

        if (heroVisual) {

            heroVisual.addEventListener(
                'mousemove',
                handleParallax
            );

            heroVisual.addEventListener(
                'mouseleave',
                resetParallax
            );

        }

        // ==========================================
        // 6. SCROLL PROGRESS EFFECT
        // ==========================================

        const handleScroll = () => {

            const scrollTop = window.scrollY;

            const documentHeight =
                document.documentElement.scrollHeight -
                window.innerHeight;

            const progress = documentHeight > 0
                ? scrollTop / documentHeight
                : 0;

            page.style.setProperty(
                '--home-scroll-progress',
                `${progress * 100}%`
            );

            page.classList.toggle(
                'home-is-scrolled',
                scrollTop > 50
            );

        };

        window.addEventListener(
            'scroll',
            handleScroll,
            { passive: true }
        );

        handleScroll();

        // ==========================================
        // 7. CLEANUP
        // ==========================================

        return () => {

            observer.disconnect();

            window.removeEventListener(
                'scroll',
                handleScroll
            );

            if (dashboard) {

                dashboard.removeEventListener(
                    'mousemove',
                    handleDashboardMove
                );

                dashboard.removeEventListener(
                    'mouseleave',
                    resetDashboard
                );

                dashboard.style.transform = '';

            }

            if (heroVisual) {

                heroVisual.removeEventListener(
                    'mousemove',
                    handleParallax
                );

                heroVisual.removeEventListener(
                    'mouseleave',
                    resetParallax
                );

            }

            featureCleanups.forEach(cleanup => cleanup());

            page.classList.remove('home-is-scrolled');

        };

    }, []);

}
