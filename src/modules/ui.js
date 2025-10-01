/**
 * 🎨 Module d'interface utilisateur
 * Gère toutes les interactions avec l'interface
 */

const UI = {
    /**
     * Initialise l'interface
     */
    init: function() {
        this.cacheDOM();
        this.bindEvents();
        console.log('🎨 Module UI initialisé');
    },
    
    /**
     * Cache les éléments DOM fréquemment utilisés
     */
    cacheDOM: function() {
        this.elements = {
            message: document.getElementById('message'),
            guessInput: document.getElementById('guess-input'),
            gamesPlayed: document.getElementById('games-played'),
            bestScore: document.getElementById('best-score'),
            currentAttempts: document.getElementById('current-attempts'),
            attemptsList: document.getElementById('attempts-list'),
            rangeProgress: document.getElementById('range-progress'),
            winModal: document.getElementById('win-modal'),
            winMessage: document.getElementById('win-message')
        };
    },
    
    /**
     * Lie les événements
     */
    bindEvents: function() {
        // Focus sur l'input au chargement
        setTimeout(() => {
            this.elements.guessInput.focus();
        }, 100);
    },
    
    /**
     * Affiche un message
     */
    showMessage: function(text, type = 'info') {
        const message = this.elements.message;
        message.textContent = text;
        
        // Reset des classes
        message.className = 'message';
        
        // Ajouter la classe de type
        switch (type) {
            case 'error':
                message.classList.add('error-message');
                message.style.background = '#ffebee';
                message.style.borderLeftColor = '#f44336';
                break;
            case 'warning':
                message.classList.add('warning-message');
                message.style.background = '#fff3e0';
                message.style.borderLeftColor = '#ff9800';
                break;
            case 'success':
                message.classList.add('success-message');
                message.style.background = '#e8f5e8';
                message.style.borderLeftColor = '#4caf50';
                break;
            default:
                message.style.background = '#e3f2fd';
                message.style.borderLeftColor = '#2196f3';
        }
        
        // Animation
        message.classList.add('pulse');
        setTimeout(() => {
            message.classList.remove('pulse');
        }, 500);
    },
    
    /**
     * Met à jour les statistiques affichées
     */
    updateStats: function() {
        const gameState = Game.getGameState();
        const stats = Game.stats;
        
        this.elements.gamesPlayed.textContent = stats.gamesPlayed;
        this.elements.currentAttempts.textContent = gameState.attempts;
        
        if (stats.bestScore !== null) {
            this.elements.bestScore.textContent = stats.bestScore;
        } else {
            this.elements.bestScore.textContent = '-';
        }
    },
    
    /**
     * Ajoute une tentative à l'historique
     */
    addAttemptToHistory: function(guess, type) {
        const attemptItem = document.createElement('div');
        attemptItem.className = `attempt-item ${type}`;
        
        const attemptNumber = document.createElement('span');
        attemptNumber.className = 'attempt-number';
        attemptNumber.textContent = `Tentative ${Game.state.attempts}`;
        
        const attemptValue = document.createElement('span');
        attemptValue.className = 'attempt-value';
        attemptValue.textContent = guess;
        
        const attemptStatus = document.createElement('span');
        attemptStatus.className = 'attempt-status';
        
        switch (type) {
            case 'too-low':
                attemptStatus.textContent = '📈 Trop bas';
                attemptStatus.style.color = '#ff9800';
                break;
            case 'too-high':
                attemptStatus.textContent = '📉 Trop haut';
                attemptStatus.style.color = '#f44336';
                break;
            case 'correct':
                attemptStatus.textContent = '🎉 Correct !';
                attemptStatus.style.color = '#4caf50';
                break;
        }
        
        attemptItem.appendChild(attemptNumber);
        attemptItem.appendChild(attemptValue);
        attemptItem.appendChild(attemptStatus);
        
        this.elements.attemptsList.appendChild(attemptItem);
        
        // Scroll vers le bas
        this.elements.attemptsList.scrollTop = this.elements.attemptsList.scrollHeight;
    },
    
    /**
     * Efface l'historique des tentatives
     */
    clearAttemptsHistory: function() {
        this.elements.attemptsList.innerHTML = '';
    },
    
    /**
     * Met à jour la barre de progression de la plage
     */
    updateRangeProgress: function(progress) {
        this.elements.rangeProgress.style.width = `${progress}%`;
    },
    
    /**
     * Affiche le modal de victoire
     */
    showWinModal: function(attempts, secretNumber) {
        const winMessage = this.elements.winMessage;
        
        let message = '';
        if (attempts === 1) {
            message = `🎊 Incroyable ! Tu as trouvé du premier coup ! Le nombre était ${secretNumber}.`;
        } else if (attempts <= 3) {
            message = `🏆 Excellent ! Tu as trouvé en ${attempts} tentatives. Le nombre était ${secretNumber}.`;
        } else if (attempts <= 6) {
            message = `👍 Bien joué ! Tu as trouvé en ${attempts} tentatives. Le nombre était ${secretNumber}.`;
        } else {
            message = `😅 Ouf ! Tu as trouvé en ${attempts} tentatives. Le nombre était ${secretNumber}.`;
        }
        
        winMessage.textContent = message;
        this.elements.winModal.style.display = 'block';
        
        // Ajouter la tentative gagnante à l'historique
        this.addAttemptToHistory(secretNumber, 'correct');
    },
    
    /**
     * Affiche une animation de confetti (effet visuel)
     */
    showConfetti: function() {
        // Créer un effet de confetti simple
        const confettiCount = 50;
        const colors = ['#ff6b6b', '#4ecdc4', '#45b7d1', '#96ceb4', '#feca57'];
        
        for (let i = 0; i < confettiCount; i++) {
            setTimeout(() => {
                const confetti = document.createElement('div');
                confetti.style.cssText = `
                    position: fixed;
                    width: 10px;
                    height: 10px;
                    background: ${colors[Math.floor(Math.random() * colors.length)]};
                    top: -10px;
                    left: ${Math.random() * 100}vw;
                    border-radius: 50%;
                    pointer-events: none;
                    z-index: 1001;
                    animation: confettiFall ${Math.random() * 3 + 2}s linear forwards;
                `;
                
                document.body.appendChild(confetti);
                
                // Supprimer après l'animation
                setTimeout(() => {
                    confetti.remove();
                }, 5000);
            }, i * 100);
        }
        
        // Ajouter l'animation CSS
        if (!document.querySelector('#confetti-animation')) {
            const style = document.createElement('style');
            style.id = 'confetti-animation';
            style.textContent = `
                @keyframes confettiFall {
                    0% {
                        transform: translateY(0) rotate(0deg);
                        opacity: 1;
                    }
                    100% {
                        transform: translateY(100vh) rotate(360deg);
                        opacity: 0;
                    }
                }
            `;
            document.head.appendChild(style);
        }
    }
};