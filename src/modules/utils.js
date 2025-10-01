/**
 * 🔧 Module d'utilitaires
 * Fonctions helper réutilisables
 */

const Utils = {
    /**
     * Formate un nombre avec des séparateurs de milliers
     */
    formatNumber: function(num) {
        return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ");
    },
    
    /**
     * Génère un ID unique
     */
    generateId: function() {
        return 'id_' + Math.random().toString(36).substr(2, 9);
    },
    
    /**
     * Débounce une fonction
     */
    debounce: function(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    },
    
    /**
     * Vérifie si c'est la première visite
     */
    isFirstVisit: function() {
        const hasVisited = localStorage.getItem('hasVisited');
        if (!hasVisited) {
            localStorage.setItem('hasVisited', 'true');
            return true;
        }
        return false;
    },
    
    /**
     * Obtient la date/heure actuelle formatée
     */
    getCurrentDateTime: function() {
        const now = new Date();
        return now.toLocaleString('fr-FR', {
            year: 'numeric',
            month: '2-digit',
            day: '2-digit',
            hour: '2-digit',
            minute: '2-digit'
        });
    },
    
    /**
     * Sauvegarde une partie
     */
    saveGame: function(gameState) {
        const saveData = {
            state: gameState,
            timestamp: this.getCurrentDateTime()
        };
        localStorage.setItem('guessGameSave', JSON.stringify(saveData));
    },
    
    /**
     * Charge une partie sauvegardée
     */
    loadGame: function() {
        const saveData = localStorage.getItem('guessGameSave');
        return saveData ? JSON.parse(saveData) : null;
    },
    
    /**
     * Efface une sauvegarde
     */
    clearSave: function() {
        localStorage.removeItem('guessGameSave');
    },
    
    /**
     * Vérifie la compatibilité du navigateur
     */
    checkCompatibility: function() {
        const features = {
            localStorage: !!window.localStorage,
            querySelector: !!document.querySelector,
            addEventListener: !!window.addEventListener,
            JSON: !!window.JSON
        };
        
        const missingFeatures = Object.keys(features).filter(feature => !features[feature]);
        
        if (missingFeatures.length > 0) {
            console.warn('Fonctionnalités manquantes:', missingFeatures);
            return false;
        }
        
        return true;
    },
    
    /**
     * Journalisation améliorée
     */
    log: function(message, type = 'info') {
        const timestamp = new Date().toISOString();
        const styles = {
            info: 'color: blue;',
            warn: 'color: orange;',
            error: 'color: red;',
            success: 'color: green;'
        };
        
        console.log(`%c[${timestamp}] ${message}`, styles[type] || '');
    }
};

// Vérification de compatibilité au chargement
if (!Utils.checkCompatibility()) {
    alert('⚠️ Votre navigateur ne supporte pas toutes les fonctionnalités nécessaires. Le jeu peut ne pas fonctionner correctement.');
}