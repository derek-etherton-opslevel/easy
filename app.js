// Initialize i18next with translations
i18next.init({
    lng: 'en', // default language
    debug: false,
    resources: {
        en: {
            translation: {
                greeting: 'Hello World!',
                description: 'This is a simple internationalization example'
            }
        },
        fr: {
            translation: {
                greeting: 'Bonjour le Monde!',
                description: 'Ceci est un exemple simple d\'internationalisation'
            }
        }
    }
}, (err, t) => {
    if (err) {
        console.error('i18next initialization failed:', err);
        return;
    }
    // Update page translations after initialization
    updatePageTranslations();
});

// Function to update all elements with data-i18n attribute
function updatePageTranslations() {
    const elements = document.querySelectorAll('[data-i18n]');
    elements.forEach(element => {
        const key = element.getAttribute('data-i18n');
        element.textContent = i18next.t(key);
    });
}

// Function to change language
function changeLanguage(language) {
    i18next.changeLanguage(language, (err, t) => {
        if (err) {
            console.error('Language change failed:', err);
            return;
        }
        updatePageTranslations();
    });
}

// Set up event listeners when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    // Get buttons
    const btnEn = document.getElementById('btn-en');
    const btnFr = document.getElementById('btn-fr');

    // Add event listeners for language toggle
    btnEn.addEventListener('click', () => {
        changeLanguage('en');
        btnEn.classList.add('active');
        btnFr.classList.remove('active');
    });

    btnFr.addEventListener('click', () => {
        changeLanguage('fr');
        btnFr.classList.add('active');
        btnEn.classList.remove('active');
    });
});
