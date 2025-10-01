/**
 * 🎮 Module de logique du jeu
 * Gère la logique métier du jeu de devinette
 */

const Game = {
    // Configuration du jeu
    config: {
        minNumber: 1,
        maxNumber: 100,
        maxAttempts: 10
    },
    
    // État actuel du jeu
    state: {
        secretNumber: 0,
        attempts: 0,
        gameOver: false,
        attemptsHistory: []
    },
    
    // Statistiques
    stats: {
        gamesPlayed: 0,
        bestScore: null,
        totalAttempts: 0
    },
    
    /**
     * Initialise le jeu
     */
    init: function() {
        this.loadStats();
        this.startNewGame();
        console.log('🎮 Module jeu initialisé');
    },
    
    /**
     * Démarre une nouvelle partie
     */
    startNewGame: function() {
        this.state.secretNumber = this.generateSecretNumber();
        this.state.attempts = 0;
        this.state.gameOver = false;
        this.state.attemptsHistory = [];
        
        console.log(`🔢 Nombre secret généré: ${this.state.secretNumber}`);
        UI.clearAttemptsHistory();
        UI.updateRangeProgress(100);
    },
    
    /**
     * Génère un nombre aléatoire
     */
    generateSecretNumber: function() {
        return Math.floor(Math.random() * 
            (this.config.maxNumber - this.config.minNumber + 1)) + this.config.minNumber;
    },
    
    /**
     * Traite une tentative du joueur
     */
    processGuess: function(guess) {
        if (this.state.gameOver) return;
        
        this.state.attempts++;
        this.state.attemptsHistory.push(guess);
        
        // Vérifier la tentative
        if (guess === this.state.secretNumber) {
            this.handleWin();
        } else if (guess < this.state.secretNumber) {
            this.handleTooLow(guess);
        } else {
            this.handleTooHigh(guess);
        }
        
        // Vérifier la limite de tentatives
        if (this.state.attempts >= this.config.maxAttempts && !this.state.gameOver) {
            this.handleGameOver();
        }
        
        // Mettre à jour l'interface
        UI.updateStats();
    },
    
    /**
     * Gagne la victoire
     */
    handleWin: function() {
        this.state.gameOver = true;
        
        // Mettre à jour les statistiques
        this.stats.gamesPlayed++;
        this.stats.totalAttempts += this.state.attempts;
        
        if (this.stats.bestScore === null || this.state.attempts < this.stats.bestScore) {
            this.stats.bestScore = this.state.attempts;
        }
        
        this.saveStats();
        
        // Afficher le modal de victoire
        UI.showWinModal(this.state.attempts, this.state.secretNumber);
        
        console.log(`🎉 Victoire en ${this.state.attempts} tentatives !`);
    },
    
    /**
     * Gère un nombre trop bas
     */
    handleTooLow: function(guess) {
        UI.showMessage(`📈 Trop bas ! Essayez plus haut.`, 'warning');
        UI.addAttemptToHistory(guess, 'too-low');
        UI.updateRangeProgress(this.calculateRangeProgress(guess, 'low'));
    },
    
    /**
     * Gère un nombre trop haut
     */
    handleTooHigh: function(guess) {
        UI.showMessage(`📉 Trop haut ! Essayez plus bas.`, 'warning');
        UI.addAttemptToHistory(guess, 'too-high');
        UI.updateRangeProgress(this.calculateRangeProgress(guess, 'high'));
    },
    
    /**
     * Gère la fin du jeu (échec)
     */
    handleGameOver: function() {
        this.state.gameOver = true;
        this.stats.gamesPlayed++;
        this.saveStats();
        
        UI.showMessage(
            `💥 Game Over ! Le nombre était ${this.state.secretNumber}.`, 
            'error'
        );
        
        setTimeout(() => {
            if (confirm('💥 Partie terminée ! Voulez-vous recommencer ?')) {
                this.restart();
            }
        }, 500);
    },
    
    /**
     * Calcule la progression de la plage
     */
    calculateRangeProgress: function(guess, direction) {
        let progress;
        
        if (direction === 'low') {
            // Si trop bas, on réduit la plage inférieure
            const newMin = Math.max(this.config.minNumber, guess + 1);
            const rangeSize = this.config.maxNumber - newMin + 1;
            progress = (rangeSize / (this.config.maxNumber - this.config.minNumber + 1)) * 100;
        } else {
            // Si trop haut, on réduit la plage supérieure
            const newMax = Math.min(this.config.maxNumber, guess - 1);
            const rangeSize = newMax - this.config.minNumber + 1;
            progress = (rangeSize / (this.config.maxNumber - this.config.minNumber + 1)) * 100;
        }
        
        return Math.max(10, progress); // Minimum 10% pour la visibilité
    },
    
    /**
     * Donne un indice au joueur
     */
    giveHint: function() {
        if (this.state.gameOver) return;
        
        const hints = [
            `💡 Le nombre est ${this.state.secretNumber % 2 === 0 ? 'pair' : 'impair'}`,
            `💡 Le nombre est ${this.state.secretNumber > 50 ? 'supérieur' : 'inférieur'} à 50`,
            `💡 Le nombre contient le chiffre ${this.state.secretNumber % 10}`,
            `💡 Il reste ${this.config.maxAttempts - this.state.attempts} tentatives`
        ];
        
        const randomHint = hints[Math.floor(Math.random() * hints.length)];
        UI.showMessage(randomHint, 'info');
    },
    
    /**
     * Redémarre le jeu
     */
    restart: function() {
        this.startNewGame();
        UI.showMessage('🔄 Nouvelle partie ! Devine le nombre entre 1 et 100', 'info');
    },
    
    /**
     * Réinitialise les scores
     */
    resetScores: function() {
        this.stats.gamesPlayed = 0;
        this.stats.bestScore = null;
        this.stats.totalAttempts = 0;
        this.saveStats();
        this.restart();
    },
    
    /**
     * Partage le score
     */
    shareScore: function() {
        const shareText = `🎯 J'ai trouvé le nombre ${this.state.secretNumber} en ${this.state.attempts} tentatives !`;
        
        if (navigator.share) {
            navigator.share({
                title: 'Jeu de Devinette',
                text: shareText
            });
        } else {
            // Fallback pour copier dans le presse-papier
            navigator.clipboard.writeText(shareText).then(() => {
                alert('📋 Score copié dans le presse-papier !');
            });
        }
    },
    
    /**
     * Sauvegarde les statistiques
     */
    saveStats: function() {
        localStorage.setItem('guessGameStats', JSON.stringify(this.stats));
    },
    
    /**
     * Charge les statistiques
     */
    loadStats: function() {
        const savedStats = localStorage.getItem('guessGameStats');
        if (savedStats) {
            this.stats = JSON.parse(savedStats);
        }
    },
    
    /**
     * Obtient l'état actuel du jeu (pour les tests)
     */
    getGameState: function() {
        return { ...this.state };
    }
};