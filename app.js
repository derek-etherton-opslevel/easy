// Hardcoded translations (default English)
const translations = {
    greeting: 'Hello World!',
    description: 'This is a simple internationalization example'
};

// Function to update all elements with translation keys
function updatePageContent() {
    const greetingElement = document.getElementById('greeting');
    const descriptionElement = document.getElementById('description');
    
    if (greetingElement) {
        greetingElement.textContent = translations.greeting;
    }
    if (descriptionElement) {
        descriptionElement.textContent = translations.description;
    }
}

// Set up event listeners when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    // Initialize page content with default strings
    updatePageContent();
    
    // Get buttons
    const btnEn = document.getElementById('btn-en');
    const btnFr = document.getElementById('btn-fr');

    // Add event listeners for language toggle (now just visual feedback)
    btnEn.addEventListener('click', () => {
        btnEn.classList.add('active');
        btnFr.classList.remove('active');
        // Language is now fixed to English
    });

    btnFr.addEventListener('click', () => {
        btnFr.classList.add('active');
        btnEn.classList.remove('active');
        // Language is now fixed to English
    });
});
