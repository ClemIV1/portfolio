// Système d'authentification sécurisé pour Lycée Connecté
class AuthSystem {
    constructor() {
        this.users = new Map();
        this.sessions = new Map();
        this.failedAttempts = new Map();
        this.isLoggedIn = false;
        this.currentUser = null;
        this.initializeUsers();
    }

    // Initialiser les comptes autorisés (simulé en local)
    initializeUsers() {
        // Comptes de test pour proviseurs
        const users = [
            {
                email: 'proviseur@lyceeconnecte.fr',
                password: this.hashPassword('proviseur2024'),
                role: 'proviseur',
                name: 'M. Dubois',
                lycee: 'Lycée Victor Hugo'
            },
            {
                email: 'admin@education.gouv.fr',
                password: this.hashPassword('admin2024'),
                role: 'admin',
                name: 'Mme Martin',
                lycee: 'Rectorat de Paris'
            },
            {
                email: 'chef.travaux@lyceetech.fr',
                password: this.hashPassword('chef2024'),
                role: 'chef_travaux',
                name: 'M. Durand',
                lycee: 'Lycée Technique Industriel'
            }
        ];

        users.forEach(user => {
            this.users.set(user.email, user);
        });
    }

    // Hash simple pour démonstration (en production, utiliser bcrypt)
    hashPassword(password) {
        let hash = 0;
        for (let i = 0; i < password.length; i++) {
            const char = password.charCodeAt(i);
            hash = ((hash << 5) - hash) + char;
            hash = hash & hash; // Convert to 32bit integer
        }
        return Math.abs(hash).toString();
    }

    // Vérifier les tentatives échouées
    checkFailedAttempts(email) {
        const attempts = this.failedAttempts.get(email) || { count: 0, lastAttempt: 0 };
        const now = Date.now();
        
        // Réinitialiser après 15 minutes
        if (now - attempts.lastAttempt > 15 * 60 * 1000) {
            attempts.count = 0;
        }

        return attempts.count < 3;
    }

    // Enregistrer une tentative échouée
    recordFailedAttempt(email) {
        const attempts = this.failedAttempts.get(email) || { count: 0, lastAttempt: 0 };
        attempts.count++;
        attempts.lastAttempt = Date.now();
        this.failedAttempts.set(email, attempts);
    }

    // Connexion
    async login(email, password) {
        email = email.toLowerCase().trim();
        
        // Vérifier les tentatives échouées
        if (!this.checkFailedAttempts(email)) {
            throw new Error('Trop de tentatives échouées. Réessayez dans 15 minutes.');
        }

        // Vérifier si l'utilisateur existe
        const user = this.users.get(email);
        if (!user) {
            this.recordFailedAttempt(email);
            throw new Error('Identifiants incorrects. Vérifiez votre email et mot de passe.');
        }

        // Vérifier le mot de passe
        const hashedPassword = this.hashPassword(password);
        if (user.password !== hashedPassword) {
            this.recordFailedAttempt(email);
            throw new Error('Identifiants incorrects. Vérifiez votre email et mot de passe.');
        }

        // Connexion réussie
        const sessionId = this.generateSessionId();
        const session = {
            userId: email,
            user: user,
            loginTime: Date.now(),
            lastActivity: Date.now()
        };

        this.sessions.set(sessionId, session);
        this.currentUser = user;
        this.isLoggedIn = true;

        // Réinitialiser les tentatives échouées
        this.failedAttempts.delete(email);

        return {
            success: true,
            user: {
                name: user.name,
                role: user.role,
                lycee: user.lycee,
                email: user.email
            },
            sessionId: sessionId
        };
    }

    // Générer un ID de session
    generateSessionId() {
        return Date.now().toString(36) + Math.random().toString(36).substr(2);
    }

    // Vérifier la session
    verifySession(sessionId) {
        const session = this.sessions.get(sessionId);
        if (!session) return false;

        const now = Date.now();
        // Session expire après 2 heures
        if (now - session.lastActivity > 2 * 60 * 60 * 1000) {
            this.sessions.delete(sessionId);
            return false;
        }

        // Mettre à jour l'activité
        session.lastActivity = now;
        return true;
    }

    // Déconnexion
    logout(sessionId) {
        if (sessionId) {
            this.sessions.delete(sessionId);
        }
        this.currentUser = null;
        this.isLoggedIn = false;
    }

    // Obtenir l'utilisateur actuel
    getCurrentUser() {
        return this.currentUser;
    }

    // Vérifier les permissions
    hasPermission(action) {
        if (!this.isLoggedIn || !this.currentUser) return false;

        const permissions = {
            'proviseur': ['manage_stages', 'view_stats', 'moderate'],
            'admin': ['manage_stages', 'view_stats', 'moderate', 'manage_users'],
            'chef_travaux': ['manage_stages', 'view_stats']
        };

        const userPermissions = permissions[this.currentUser.role] || [];
        return userPermissions.includes(action);
    }
}

// Instance globale
window.authSystem = new AuthSystem();

// Interface utilisateur pour l'authentification
class AuthUI {
    constructor() {
        this.setupEventListeners();
    }

    setupEventListeners() {
        // Gestion de la connexion
        document.addEventListener('DOMContentLoaded', () => {
            const loginForm = document.getElementById('adminLogin');
            if (loginForm) {
                loginForm.addEventListener('submit', (e) => this.handleLogin(e));
            }
        });
    }

    async handleLogin(e) {
        e.preventDefault();
        
        const email = e.target.querySelector('input[type="email"]').value;
        const password = e.target.querySelector('input[type="password"]').value;
        
        try {
            // Afficher le loader
            this.showLoader('Connexion en cours...');
            
            const result = await window.authSystem.login(email, password);
            
            this.hideLoader();
            
            if (result.success) {
                this.showSuccess(`Bienvenue ${result.user.name} !`, 
                               `${result.user.role} - ${result.user.lycee}`);
                
                // Mettre à jour l'interface
                this.updateUIAfterLogin(result.user);
                
                // Passer à l'onglet de gestion
                window.switchTab('manage');
            }
        } catch (error) {
            this.hideLoader();
            this.showError('Erreur de connexion', error.message);
        }
    }

    updateUIAfterLogin(user) {
        // Mettre à jour le bouton admin
        const adminBtn = document.getElementById('adminBtn');
        adminBtn.innerHTML = `
            <i class="fas fa-user-check"></i>
            ${user.name}
        `;
        adminBtn.style.background = 'linear-gradient(135deg, #27ae60, #2ecc71)';
        
        // Afficher les informations utilisateur dans le panel admin
        const loginTab = document.getElementById('loginTab');
        loginTab.innerHTML = `
            <div class="user-info">
                <div class="user-avatar">
                    <i class="fas fa-user-circle"></i>
                </div>
                <h3>Connecté en tant que:</h3>
                <p><strong>${user.name}</strong></p>
                <p>${user.role === 'proviseur' ? 'Proviseur' : user.role === 'admin' ? 'Administrateur' : 'Chef de Travaux'}</p>
                <p><small>${user.lycee}</small></p>
                <button onclick="window.authUI.handleLogout()" class="btn-logout">
                    <i class="fas fa-sign-out-alt"></i> Se déconnecter
                </button>
            </div>
        `;
    }

    handleLogout() {
        window.authSystem.logout();
        location.reload();
    }

    showLoader(message) {
        const loader = document.createElement('div');
        loader.id = 'auth-loader';
        loader.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.7);
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 9999;
        `;
        loader.innerHTML = `
            <div style="background: white; padding: 2rem; border-radius: 10px; text-align: center;">
                <div style="width: 40px; height: 40px; border: 4px solid #f3f3f3; border-top: 4px solid #3498db; border-radius: 50%; animation: spin 1s linear infinite; margin: 0 auto 1rem;"></div>
                <p style="color: #333; margin: 0;">${message}</p>
            </div>
        `;
        document.body.appendChild(loader);
    }

    hideLoader() {
        const loader = document.getElementById('auth-loader');
        if (loader) loader.remove();
    }

    showSuccess(title, message) {
        this.showNotification(title, message, 'success');
    }

    showError(title, message) {
        this.showNotification(title, message, 'error');
    }

    showNotification(title, message, type) {
        const notification = document.createElement('div');
        const colors = {
            success: 'linear-gradient(135deg, #27ae60, #2ecc71)',
            error: 'linear-gradient(135deg, #e74c3c, #c0392b)',
            warning: 'linear-gradient(135deg, #f39c12, #e67e22)'
        };
        
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: ${colors[type]};
            color: white;
            padding: 1rem 1.5rem;
            border-radius: 10px;
            z-index: 3000;
            box-shadow: 0 4px 20px rgba(0,0,0,0.3);
            animation: slideIn 0.3s ease-out;
            max-width: 350px;
        `;
        
        const icon = type === 'success' ? 'check-circle' : type === 'error' ? 'exclamation-triangle' : 'info-circle';
        
        notification.innerHTML = `
            <i class="fas fa-${icon}"></i> 
            <strong>${title}</strong><br>
            <small>${message}</small>
        `;
        
        document.body.appendChild(notification);
        
        setTimeout(() => notification.remove(), type === 'success' ? 3000 : 5000);
    }
}

// Initialiser l'interface d'authentification
window.authUI = new AuthUI();