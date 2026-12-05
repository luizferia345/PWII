(function () {
    const btnMenu = document.getElementById('btn-menu');
    const nav = document.getElementById('nav');
    const backdrop = document.getElementById('nav-backdrop');
    const topbar = document.getElementById('topbar');
    const scrollProgress = document.getElementById('scroll-progress');
    const btnTopo = document.getElementById('btn-topo');

    function fecharMenu() {
        if (!nav || !btnMenu) return;
        nav.classList.remove('aberto');
        if (backdrop) backdrop.classList.remove('ativo');
        btnMenu.setAttribute('aria-expanded', 'false');
        btnMenu.setAttribute('aria-label', 'Abrir menu');
        btnMenu.innerHTML = '&#9776;';
    }

    if (btnMenu && nav) {
        btnMenu.addEventListener('click', () => {
            const estaAberto = nav.classList.toggle('aberto');
            if (backdrop) backdrop.classList.toggle('ativo', estaAberto);
            btnMenu.setAttribute('aria-expanded', String(estaAberto));
            btnMenu.setAttribute('aria-label', estaAberto ? 'Fechar menu' : 'Abrir menu');
            btnMenu.innerHTML = estaAberto ? '&times;' : '&#9776;';
        });

        nav.querySelectorAll('a').forEach((link) => {
            link.addEventListener('click', fecharMenu);
        });
    }

    if (backdrop) {
        backdrop.addEventListener('click', fecharMenu);
    }

    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape') {
            fecharMenu();
            document.querySelectorAll('.modal-overlay.aberto').forEach((modal) => {
                modal.classList.remove('aberto');
                modal.setAttribute('aria-hidden', 'true');
            });
        }
    });

    // Barra de progresso, sombra do header e botão voltar ao topo
    function atualizarScroll() {
        const scrollTop = window.scrollY || document.documentElement.scrollTop;
        const alturaTotal = document.documentElement.scrollHeight - window.innerHeight;

        if (topbar) {
            topbar.classList.toggle('scrolled', scrollTop > 20);
        }

        if (scrollProgress && alturaTotal > 0) {
            const percentual = Math.min(100, (scrollTop / alturaTotal) * 100);
            scrollProgress.style.width = `${percentual}%`;
        }

        if (btnTopo) {
            btnTopo.classList.toggle('visivel', scrollTop > 320);
        }
    }

    window.addEventListener('scroll', atualizarScroll, { passive: true });
    atualizarScroll();

    if (btnTopo) {
        btnTopo.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    // Animações fluidas ao rolar (Scroll Reveal)
    const revelarElementos = document.querySelectorAll('.reveal');
    if ('IntersectionObserver' in window && revelarElementos.length > 0) {
        const observer = new IntersectionObserver(
            (entries, obs) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('is-visible');
                        obs.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
        );

        revelarElementos.forEach((el) => observer.observe(el));
    } else {
        revelarElementos.forEach((el) => el.classList.add('is-visible'));
    }

    // Contadores numéricos animados
    const contadores = document.querySelectorAll('[data-count]');
    if ('IntersectionObserver' in window && contadores.length > 0) {
        const countObserver = new IntersectionObserver(
            (entries, obs) => {
                entries.forEach((entry) => {
                    if (!entry.isIntersecting) return;
                    const el = entry.target;
                    const alvo = Number(el.dataset.count) || 0;
                    const prefixo = el.dataset.prefix || '';
                    const sufixo = el.dataset.suffix || '';
                    const duracao = 1200;
                    const inicio = performance.now();

                    function animar(agora) {
                        const progresso = Math.min((agora - inicio) / duracao, 1);
                        const eased = 1 - Math.pow(1 - progresso, 3);
                        const valorAtual = Math.round(alvo * eased);
                        el.textContent = `${prefixo}${valorAtual.toLocaleString('pt-BR')}${sufixo}`;
                        if (progresso < 1) {
                            requestAnimationFrame(animar);
                        }
                    }

                    requestAnimationFrame(animar);
                    obs.unobserve(el);
                });
            },
            { threshold: 0.4 }
        );

        contadores.forEach((el) => countObserver.observe(el));
    }

    // Sistema global de notificações Toast
    window.mostrarToast = function (mensagem, tipo = 'info') {
        let container = document.getElementById('toast-container');
        if (!container) {
            container = document.createElement('div');
            container.id = 'toast-container';
            container.className = 'toast-container';
            container.setAttribute('aria-live', 'polite');
            document.body.appendChild(container);
        }

        const toast = document.createElement('div');
        toast.className = `toast toast--${tipo}`;
        toast.textContent = mensagem;
        container.appendChild(toast);

        setTimeout(() => {
            toast.style.opacity = '0';
            toast.style.transform = 'translateX(20px)';
            toast.style.transition = 'opacity 0.25s ease, transform 0.25s ease';
            setTimeout(() => toast.remove(), 260);
        }, 3400);
    };

    // Helper global para fechar modais
    document.addEventListener('click', (event) => {
        if (event.target.matches('[data-fechar-modal]') || event.target.classList.contains('modal-overlay')) {
            const modal = event.target.closest('.modal-overlay') || event.target;
            if (modal && modal.classList.contains('modal-overlay')) {
                modal.classList.remove('aberto');
                modal.setAttribute('aria-hidden', 'true');
            }
        }
    });
})();
