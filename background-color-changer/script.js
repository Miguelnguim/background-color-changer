// script.js
// Background Color Changer - Avec Historique des Couleurs

let currentColor = '#f1f5f9';
let autoInterval = null;
let colorHistory = [];

// Generate a random HEX color
function getRandomHex() {
    const letters = '0123456789ABCDEF';
    let color = '#';
    
    for (let i = 0; i < 6; i++) {
        color += letters[Math.floor(Math.random() * 16)];
    }
    
    return color;
}

// Met à jour l'interface (fond, swatch, code couleur)
function updateUI(color) {
    document.body.style.backgroundColor = color;
    
    const swatch = document.getElementById('color-swatch');
    const colorCodeEl = document.getElementById('color-code');
    
    swatch.style.backgroundColor = color;
    colorCodeEl.textContent = color;
}

// Sauvegarde dans localStorage
function saveColor(color) {
    try {
        localStorage.setItem('lastColor', color);
    } catch (e) {
        console.warn('localStorage non disponible');
    }
}

// Ajoute une couleur à l'historique (maximum 8)
function addToHistory(color) {
    // Évite les doublons consécutifs
    if (colorHistory.length > 0 && colorHistory[colorHistory.length - 1] === color) {
        return;
    }

    colorHistory.push(color);
    
    // Limite à 8 couleurs
    if (colorHistory.length > 8) {
        colorHistory.shift();
    }

    renderHistory();
}

// Affiche l'historique des couleurs
function renderHistory() {
    const historyContainer = document.getElementById('history-colors');
    if (!historyContainer) return;

    historyContainer.innerHTML = '';

    colorHistory.forEach((color) => {
        const colorDiv = document.createElement('div');
        colorDiv.className = 'history-color';
        colorDiv.style.backgroundColor = color;
        colorDiv.title = `Utiliser la couleur ${color}`;
        
        // Clique pour réappliquer cette couleur
        colorDiv.addEventListener('click', () => {
            applyColor(color);
        });

        historyContainer.appendChild(colorDiv);
    });
}

// Applique une couleur (UI + sauvegarde + historique)
function applyColor(color) {
    currentColor = color;
    updateUI(color);
    saveColor(color);
    addToHistory(color);
}

// Main function to change color
function changeColor() {
    const newColor = getRandomHex();
    applyColor(newColor);
}

// Copy HEX code to clipboard with visual feedback
async function copyToClipboard() {
    const copyBtn = document.getElementById('copy-btn');
    const originalText = copyBtn.innerHTML;
    
    try {
        await navigator.clipboard.writeText(currentColor);
        
        copyBtn.innerHTML = '✅ Copied!';
        copyBtn.style.backgroundColor = '#10b981';
        copyBtn.style.color = 'white';
        
        setTimeout(() => {
            copyBtn.innerHTML = originalText;
            copyBtn.style.backgroundColor = '';
            copyBtn.style.color = '';
        }, 2000);
    } catch (err) {
        // Fallback pour anciens navigateurs
        const textArea = document.createElement('textarea');
        textArea.value = currentColor;
        document.body.appendChild(textArea);
        textArea.select();
        document.execCommand('copy');
        document.body.removeChild(textArea);
        
        copyBtn.innerHTML = '✅ Copied!';
        setTimeout(() => {
            copyBtn.innerHTML = originalText;
        }, 2000);
    }
}

// Toggle auto mode (changes color every 2 seconds)
function toggleAutoMode() {
    const toggle = document.getElementById('auto-toggle');
    
    if (toggle.checked) {
        if (!autoInterval) {
            autoInterval = setInterval(() => {
                changeColor();
            }, 2000);
        }
    } else {
        if (autoInterval) {
            clearInterval(autoInterval);
            autoInterval = null;
        }
    }
}

// Initialize the app
function init() {
    // Get DOM elements
    const changeBtn = document.getElementById('change-btn');
    const copyBtn = document.getElementById('copy-btn');
    const autoToggle = document.getElementById('auto-toggle');
    
    // Load last saved color from localStorage
    const savedColor = localStorage.getItem('lastColor');
    if (savedColor) {
        currentColor = savedColor;
        applyColor(savedColor);
    } else {
        // Apply default color on first visit
        applyColor('#f1f5f9');
    }
    
    // Event listeners
    changeBtn.addEventListener('click', changeColor);
    copyBtn.addEventListener('click', copyToClipboard);
    autoToggle.addEventListener('change', toggleAutoMode);
    
    // Raccourci clavier : touche "C"
    document.addEventListener('keydown', (e) => {
        if (e.key.toLowerCase() === 'c') {
            changeColor();
        }
    });
    
    console.log('%c✅ Background Color Changer avec historique prêt !\nAppuie sur "C" pour changer rapidement.', 
                'color: #3b82f6; font-weight: bold;');
}

// Start the application
document.addEventListener('DOMContentLoaded', init);