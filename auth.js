/**
 * Sistema de Autenticação - Descomplica Direito
 * Gerencia login, logout e verificação de sessão
 */

class AuthManager {
    constructor() {
        this.CURRENT_SESSION_KEY = 'descomplicaCurrentSession';
        this.init();
    }

    /**
     * Inicializa o gerenciador de autenticação
     */
    init() {
        // Limpa sessões expiradas ao iniciar
        descomplicaDB.cleanupSessions();
        
        // Valida sessão atual
        this.validateCurrentSession();
    }

    /**
     * Faz login
     * @param {string} email 
     * @param {string} password 
     * @returns {Object} resultado do login
     */
    login(email, password) {
        const result = descomplicaDB.authenticate(email, password);
        
        if (result.success) {
            localStorage.setItem(this.CURRENT_SESSION_KEY, JSON.stringify(result.session));
            return { 
                success: true, 
                message: 'Login realizado com sucesso!',
                user: result.session
            };
        }
        
        return { 
            success: false, 
            message: result.error 
        };
    }

    /**
     * Faz registro (cadastro)
     * @param {string} email 
     * @param {string} password 
     * @param {string} passwordConfirm 
     * @param {string} tipo 
     * @returns {Object} resultado do registro
     */
    register(email, password, passwordConfirm, tipo) {
        // Validações
        if (password !== passwordConfirm) {
            return { 
                success: false, 
                message: 'As senhas não conferem' 
            };
        }

        const result = descomplicaDB.createUser(email, password, tipo);
        
        if (result.success) {
            // Faz login automático após cadastro
            return this.login(email, password);
        }
        
        return { 
            success: false, 
            message: result.error 
        };
    }

    /**
     * Faz logout
     */
    logout() {
        const session = this.getCurrentSession();
        if (session) {
            descomplicaDB.logout(session.sessionId);
        }
        localStorage.removeItem(this.CURRENT_SESSION_KEY);
    }

    /**
     * Obtém a sessão atual
     * @returns {Object|null}
     */
    getCurrentSession() {
        const sessionStr = localStorage.getItem(this.CURRENT_SESSION_KEY);
        if (!sessionStr) return null;
        
        try {
            return JSON.parse(sessionStr);
        } catch {
            return null;
        }
    }

    /**
     * Valida a sessão atual
     * @returns {boolean}
     */
    validateCurrentSession() {
        const session = this.getCurrentSession();
        if (!session) return false;

        const validated = descomplicaDB.validateSession(session.sessionId);
        if (!validated) {
            this.logout();
            return false;
        }

        return true;
    }

    /**
     * Verifica se usuário está autenticado
     * @returns {boolean}
     */
    isAuthenticated() {
        return this.validateCurrentSession();
    }

    /**
     * Obtém dados do usuário atual
     * @returns {Object|null}
     */
    getCurrentUser() {
        const session = this.getCurrentSession();
        if (!session) return null;

        return {
            id: session.userId,
            email: session.email,
            tipo: session.tipo
        };
    }

    /**
     * Obtém perfil do usuário atual
     * @returns {Object|null}
     */
    getCurrentProfile() {
        const user = this.getCurrentUser();
        if (!user) return null;

        return descomplicaDB.getProfile(user.id);
    }

    /**
     * Atualiza perfil do usuário atual
     * @param {Object} profileData 
     * @returns {Object}
     */
    updateCurrentProfile(profileData) {
        const user = this.getCurrentUser();
        if (!user) {
            return { success: false, message: 'Usuário não autenticado' };
        }

        return descomplicaDB.updateProfile(user.id, profileData);
    }

    /**
     * Redireciona para login se não autenticado
     * @param {string} redirectUrl página para redirecionar após login
     */
    requireLogin(redirectUrl = null) {
        if (!this.isAuthenticated()) {
            if (redirectUrl) {
                sessionStorage.setItem('redirectAfterLogin', redirectUrl);
            }
            window.location.href = 'cadastro.html';
        }
    }

    /**
     * Redireciona para home se já autenticado
     */
    redirectIfAuthenticated() {
        if (this.isAuthenticated()) {
            window.location.href = 'index.html';
        }
    }
}

// Instância global
const authManager = new AuthManager();
window.AuthManager = AuthManager;
window.authManager = authManager;
