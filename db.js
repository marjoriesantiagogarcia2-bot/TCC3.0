/**
 * Sistema de Banco de Dados Local - Descomplica Direito
 * Gerencia usuários, perfis e sessões com localStorage estruturado
 */

class DescomplicaDB {
    constructor() {
        this.DB_NAME = 'descomplicadireito_db';
        this.USERS_KEY = 'users';
        this.PROFILES_KEY = 'profiles';
        this.SESSIONS_KEY = 'sessions';
        this.DOCUMENTS_KEY = 'documents';
        this.initDB();
    }

    /**
     * Inicializa o banco de dados se não existir
     */
    initDB() {
        if (!localStorage.getItem(this.DB_NAME)) {
            localStorage.setItem(this.DB_NAME, JSON.stringify({
                version: '1.0',
                createdAt: new Date().toISOString(),
                tables: {}
            }));
        }
        this.ensureTablesExist();
    }

    /**
     * Garante que todas as tabelas existem
     */
    ensureTablesExist() {
        const db = this.getDB();
        if (!db.tables[this.USERS_KEY]) db.tables[this.USERS_KEY] = [];
        if (!db.tables[this.PROFILES_KEY]) db.tables[this.PROFILES_KEY] = [];
        if (!db.tables[this.SESSIONS_KEY]) db.tables[this.SESSIONS_KEY] = [];
        if (!db.tables[this.DOCUMENTS_KEY]) db.tables[this.DOCUMENTS_KEY] = [];
        localStorage.setItem(this.DB_NAME, JSON.stringify(db));
    }

    /**
     * Obtém o banco de dados inteiro
     */
    getDB() {
        return JSON.parse(localStorage.getItem(this.DB_NAME) || '{}');
    }

    /**
     * Salva o banco de dados
     */
    saveDB(db) {
        localStorage.setItem(this.DB_NAME, JSON.stringify(db));
    }

    /**
     * Gera um ID único
     */
    generateId() {
        return `${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    }

    /**
     * Hash simples para senha (em produção usar bcrypt/scrypt)
     */
    hashPassword(password) {
        return btoa(password + this.getSalt()); // Base64 + salt simples
    }

    /**
     * Obtém salt da senha
     */
    getSalt() {
        return 'descomplicadireito_2026_salt'; // Em produção, usar salt único por usuário
    }

    /**
     * Verifica se a senha está correta
     */
    verifyPassword(password, hash) {
        return this.hashPassword(password) === hash;
    }

    /**
     * Cria um novo usuário
     * @param {string} email 
     * @param {string} password 
     * @param {string} tipo - 'pessoa' ou 'advogado'
     * @returns {Object} usuário criado ou erro
     */
    createUser(email, password, tipo) {
        const db = this.getDB();
        
        // Validações
        if (!email || !email.includes('@')) {
            return { success: false, error: 'Email inválido' };
        }
        if (!password || password.length < 6) {
            return { success: false, error: 'Senha deve ter no mínimo 6 caracteres' };
        }
        if (!['pessoa', 'advogado'].includes(tipo)) {
            return { success: false, error: 'Tipo de usuário inválido' };
        }

        // Verifica se usuário já existe
        const userExists = db.tables[this.USERS_KEY].some(u => u.email === email);
        if (userExists) {
            return { success: false, error: 'Email já cadastrado' };
        }

        // Cria novo usuário
        const newUser = {
            id: this.generateId(),
            email,
            passwordHash: this.hashPassword(password),
            tipo,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
            status: 'ativo'
        };

        db.tables[this.USERS_KEY].push(newUser);
        this.saveDB(db);

        return { 
            success: true, 
            user: {
                id: newUser.id,
                email: newUser.email,
                tipo: newUser.tipo,
                createdAt: newUser.createdAt
            }
        };
    }

    /**
     * Autentica um usuário
     * @param {string} email 
     * @param {string} password 
     * @returns {Object} sessão criada ou erro
     */
    authenticate(email, password) {
        const db = this.getDB();

        // Encontra usuário
        const user = db.tables[this.USERS_KEY].find(u => u.email === email);
        if (!user) {
            return { success: false, error: 'Usuário não encontrado' };
        }

        // Verifica senha
        if (!this.verifyPassword(password, user.passwordHash)) {
            return { success: false, error: 'Senha incorreta' };
        }

        if (user.status !== 'ativo') {
            return { success: false, error: 'Usuário inativo' };
        }

        // Cria sessão
        const sessionId = this.generateId();
        const expiresAt = new Date();
        expiresAt.setHours(expiresAt.getHours() + 24); // 24 horas

        const session = {
            sessionId,
            userId: user.id,
            email: user.email,
            tipo: user.tipo,
            createdAt: new Date().toISOString(),
            expiresAt: expiresAt.toISOString(),
            isActive: true
        };

        db.tables[this.SESSIONS_KEY].push(session);
        this.saveDB(db);

        return { 
            success: true, 
            session: session
        };
    }

    /**
     * Valida uma sessão
     * @param {string} sessionId 
     * @returns {Object} dados da sessão ou null
     */
    validateSession(sessionId) {
        const db = this.getDB();
        const session = db.tables[this.SESSIONS_KEY].find(s => s.sessionId === sessionId);

        if (!session) {
            return null;
        }

        // Verifica se expirou
        if (new Date(session.expiresAt) < new Date()) {
            session.isActive = false;
            this.saveDB(db);
            return null;
        }

        return session;
    }

    /**
     * Obtém usuário por ID
     * @param {string} userId 
     * @returns {Object} usuário ou null
     */
    getUser(userId) {
        const db = this.getDB();
        return db.tables[this.USERS_KEY].find(u => u.id === userId) || null;
    }

    /**
     * Obtém usuário por email
     * @param {string} email 
     * @returns {Object} usuário ou null
     */
    getUserByEmail(email) {
        const db = this.getDB();
        return db.tables[this.USERS_KEY].find(u => u.email === email) || null;
    }

    /**
     * Atualiza perfil do usuário
     * @param {string} userId 
     * @param {Object} profileData 
     * @returns {Object} perfil atualizado ou erro
     */
    updateProfile(userId, profileData) {
        const db = this.getDB();
        
        let profile = db.tables[this.PROFILES_KEY].find(p => p.userId === userId);

        if (!profile) {
            profile = {
                id: this.generateId(),
                userId,
                createdAt: new Date().toISOString()
            };
            db.tables[this.PROFILES_KEY].push(profile);
        }

        // Atualiza dados
        Object.assign(profile, profileData, {
            updatedAt: new Date().toISOString()
        });

        this.saveDB(db);
        return { success: true, profile };
    }

    /**
     * Obtém perfil do usuário
     * @param {string} userId 
     * @returns {Object} perfil ou null
     */
    getProfile(userId) {
        const db = this.getDB();
        return db.tables[this.PROFILES_KEY].find(p => p.userId === userId) || null;
    }

    /**
     * Salva documento gerado
     * @param {string} userId 
     * @param {string} tipo 
     * @param {string} conteudo 
     * @returns {Object} documento salvo
     */
    saveDocument(userId, tipo, conteudo) {
        const db = this.getDB();
        
        const document = {
            id: this.generateId(),
            userId,
            tipo,
            conteudo,
            createdAt: new Date().toISOString()
        };

        db.tables[this.DOCUMENTS_KEY].push(document);
        this.saveDB(db);

        return { success: true, document };
    }

    /**
     * Obtém documentos do usuário
     * @param {string} userId 
     * @returns {Array} lista de documentos
     */
    getDocuments(userId) {
        const db = this.getDB();
        return db.tables[this.DOCUMENTS_KEY].filter(d => d.userId === userId) || [];
    }

    /**
     * Faz logout (invalida sessão)
     * @param {string} sessionId 
     */
    logout(sessionId) {
        const db = this.getDB();
        const session = db.tables[this.SESSIONS_KEY].find(s => s.sessionId === sessionId);
        if (session) {
            session.isActive = false;
            this.saveDB(db);
        }
    }

    /**
     * Lista todos os usuários (admin)
     * @returns {Array}
     */
    getAllUsers() {
        const db = this.getDB();
        return db.tables[this.USERS_KEY].map(u => ({
            id: u.id,
            email: u.email,
            tipo: u.tipo,
            status: u.status,
            createdAt: u.createdAt
        }));
    }

    /**
     * Limpa todas as sessões expiradas
     */
    cleanupSessions() {
        const db = this.getDB();
        const now = new Date();
        
        db.tables[this.SESSIONS_KEY] = db.tables[this.SESSIONS_KEY].filter(s => {
            return new Date(s.expiresAt) > now;
        });

        this.saveDB(db);
    }

    /**
     * Reseta banco de dados (apenas para desenvolvimento)
     */
    resetDB() {
        if (confirm('⚠️ Tem certeza que quer deletar todos os dados? Esta ação é irreversível!')) {
            localStorage.removeItem(this.DB_NAME);
            this.initDB();
            console.log('Banco de dados resetado');
            return true;
        }
        return false;
    }
}

// Instância global do banco de dados
const descomplicaDB = new DescomplicaDB();

// Expor globalmente
window.DescomplicaDB = DescomplicaDB;
window.descomplicaDB = descomplicaDB;
