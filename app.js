/**
 * Estado, favoritos e navegação — persistido no navegador (localStorage + sessionStorage)
 */
const Cinefilo = {
    KEY_FAVORITOS: 'cinefilo_favoritos',
    KEY_RETURN: 'cinefilo_return',
    KEY_RESTORE: 'cinefilo_restore',
    PREFIX_STATE: 'cinefilo_state_',

    getFavoritos() {
        try {
            return JSON.parse(localStorage.getItem(this.KEY_FAVORITOS) || '[]');
        } catch {
            return [];
        }
    },

    salvarFavoritos(lista) {
        localStorage.setItem(this.KEY_FAVORITOS, JSON.stringify(lista));
    },

    chaveMidia(id, tipo) {
        return `${tipo}:${id}`;
    },

    isFavorito(id, tipo) {
        const k = this.chaveMidia(id, tipo);
        return this.getFavoritos().some(f => this.chaveMidia(f.id, f.tipo) === k);
    },

    toggleFavorito(item) {
        const lista = this.getFavoritos();
        const k = this.chaveMidia(item.id, item.tipo);
        const idx = lista.findIndex(f => this.chaveMidia(f.id, f.tipo) === k);
        if (idx >= 0) {
            lista.splice(idx, 1);
        } else {
            lista.unshift({ ...item, addedAt: Date.now() });
        }
        this.salvarFavoritos(lista);
        return idx < 0;
    },

    removerFavorito(id, tipo) {
        const lista = this.getFavoritos().filter(
            f => this.chaveMidia(f.id, f.tipo) !== this.chaveMidia(id, tipo)
        );
        this.salvarFavoritos(lista);
    },

    itemFromDetalhes(detalhes, tipo) {
        const titulo = detalhes.title || detalhes.name;
        const data = detalhes.release_date || detalhes.first_air_date || '';
        return {
            id: detalhes.id,
            tipo,
            title: titulo,
            poster_path: detalhes.poster_path || null,
            year: data ? data.split('-')[0] : '',
            vote_average: detalhes.vote_average ?? null
        };
    },

    savePageState(pageId, data) {
        sessionStorage.setItem(this.PREFIX_STATE + pageId, JSON.stringify(data));
    },

    getPageState(pageId) {
        try {
            const raw = sessionStorage.getItem(this.PREFIX_STATE + pageId);
            return raw ? JSON.parse(raw) : null;
        } catch {
            return null;
        }
    },

    setReturn(fromPage, url) {
        sessionStorage.setItem(this.KEY_RETURN, JSON.stringify({ from: fromPage, url }));
        sessionStorage.setItem(this.KEY_RESTORE, fromPage);
    },

    getReturn() {
        try {
            const raw = sessionStorage.getItem(this.KEY_RETURN);
            return raw ? JSON.parse(raw) : null;
        } catch {
            return null;
        }
    },

    shouldRestore(pageId) {
        return sessionStorage.getItem(this.KEY_RESTORE) === pageId;
    },

    clearRestore() {
        sessionStorage.removeItem(this.KEY_RESTORE);
    },

    irParaMidia(id, tipo, fromPage) {
        this.setReturn(fromPage, window.location.href);
        window.location.href = `index.html?id=${id}&tipo=${tipo}&from=${fromPage}`;
    },

    voltar() {
        const ret = this.getReturn();
        if (ret?.url) {
            window.location.href = ret.url;
        } else {
            window.location.href = 'index.html';
        }
    },

    marcarNavAtiva() {
        const path = window.location.pathname.split('/').pop() || 'index.html';
        document.querySelectorAll('.topbar .nav-btn').forEach(btn => {
            const href = btn.getAttribute('href');
            if (!href) return;
            const alvo = href.split('/').pop();
            btn.classList.toggle('active', alvo === path || (path === '' && alvo === 'index.html'));
        });
    },

    ligarNavPersistencia(getStateFn, pageId) {
        document.querySelectorAll('.topbar .nav-btn[href]').forEach(link => {
            link.addEventListener('click', () => {
                if (typeof getStateFn === 'function') {
                    this.savePageState(pageId, getStateFn());
                }
            });
        });
        window.addEventListener('beforeunload', () => {
            if (typeof getStateFn === 'function') {
                this.savePageState(pageId, getStateFn());
            }
        });
    },

    restaurarScroll(scrollY, delay = 80) {
        const y = scrollY || 0;
        setTimeout(() => window.scrollTo({ top: y, behavior: 'instant' in window ? 'instant' : 'auto' }), delay);
        setTimeout(() => window.scrollTo(0, y), delay + 200);
    }
};

document.addEventListener('DOMContentLoaded', () => Cinefilo.marcarNavAtiva());
