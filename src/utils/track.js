const TRACKER_CONFIG = {
    apiUrl: 'https://trakecrsites-production.up.railway.app/api/track',
    siteName: 'Portafolio Iwinser Sánchez',
    minIntervalMs: 30000
};

// Envía una visita al tracker. React Router se encarga de invocarla al cambiar de ruta.
function trackPageView() {
    const now = Date.now();
    const lastTracked = Number(sessionStorage.getItem('last-page-view') || 0);

    if (now - lastTracked < TRACKER_CONFIG.minIntervalMs) {
        return Promise.resolve();
    }

    sessionStorage.setItem('last-page-view', String(now));

    const data = {
        siteName: TRACKER_CONFIG.siteName,
        url: `${window.location.origin}${window.location.pathname}`,
        additionalData: {
            pageTitle: document.title,
            screenSize: `${window.screen.width}x${window.screen.height}`,
            timestamp: new Date().toISOString()
        }
    };

    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 5000);

    return fetch(TRACKER_CONFIG.apiUrl, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(data),
        signal: controller.signal,
        keepalive: true
    }).catch(err => {
        console.error('Error tracking page view:', err);
    }).finally(() => {
        window.clearTimeout(timeout);
    });
}

export { trackPageView };