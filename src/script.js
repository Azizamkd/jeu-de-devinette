/**
 * 🎯 JEU DE DEVINETTE - JavaScript
 * Fichier principal - Coordination des modules
 * Auteur: Débutant en JavaScript
 */

// Initialisation du jeu lorsque la page est chargée
document.addEventListener('DOMContentLoaded', function() {
    console.log('🎮 Jeu de devinette initialisé');
    
    // Initialisation des modules
    Game.init();
    UI.init();
    
    // Affichage des scores sauvegardés
    UI.updateStats();
    
    // Message de bienvenue
    UI.showMessage('💡 Bienvenue ! Devine le nombre entre 1 et 100', 'info');
});

// Gestionnaire d'événements pour le bouton de devinette
document.getElementById('guess-btn').addEventListener('click', function() {
    const input = document.getElementById('guess-input');
    const guess = parseInt(input.value);
    
    if (isNaN(guess) || guess < 1 || guess > 100) {
        UI.showMessage('❌ Veuillez entrer un nombre entre 1 et 100', 'error');
        input.focus();
        return;
    }
    
    // Traitement de la tentative
    Game.processGuess(guess);
    input.value = '';
    input.focus();
});

// Gestionnaire pour la touche Entrée
document.getElementById('guess-input').addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        document.getElementById('guess-btn').click();
    }
});

// Gestionnaire pour le bouton d'indice
document.getElementById('hint-btn').addEventListener('click', function() {
    Game.giveHint();
});

// Gestionnaire pour le bouton recommencer
document.getElementById('restart-btn').addEventListener('click', function() {
    Game.restart();
    UI.showMessage('🔄 Nouvelle partie ! Devine le nombre entre 1 et 100', 'info');
});

// Gestionnaire pour le bouton reset score
document.getElementById('reset-btn').addEventListener('click', function() {
    if (confirm('Êtes-vous sûr de vouloir réinitialiser tous les scores ?')) {
        Game.resetScores();
        UI.showMessage('🗑️ Scores réinitialisés !', 'info');
    }
});

// Gestionnaire pour rejouer dans le modal
document.getElementById('play-again-btn').addEventListener('click', function() {
    document.getElementById('win-modal').style.display = 'none';
    Game.restart();
});

// Gestionnaire pour fermer le modal
document.querySelector('.close').addEventListener('click', function() {
    document.getElementById('win-modal').style.display = 'none';
});

// Gestionnaire pour partager le score
document.getElementById('share-btn').addEventListener('click', function() {
    Game.shareScore();
});