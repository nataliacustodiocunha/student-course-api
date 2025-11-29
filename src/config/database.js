const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const DB_PATH = path.resolve(__dirname, '../../database.db');

class Database {
    constructor() {
        this.db = null;
    }

    connect() {
        return new Promise((resolve, reject) => {
            this.db = new sqlite3.Database(DB_PATH, (err) => {
                if (err) {
                    reject(err);
                } else {
                    console.log('Banco de dados conectado');
                    this.inicializarTabelas().then(resolve).catch(reject);
                }
            });
        });
    }

    inicializarTabelas() {
        return new Promise((resolve, reject) => {
            this.db.serialize(() => {
                this.db.run(`
                    CREATE TABLE IF NOT EXISTS usuarios (
                        id INTEGER PRIMARY KEY AUTOINCREMENT,
                        nome TEXT NOT NULL,
                        email TEXT UNIQUE NOT NULL,
                        senha TEXT NOT NULL,
                        tipo TEXT DEFAULT 'aluno',
                        criado_em DATETIME DEFAULT CURRENT_TIMESTAMP
                    )
                `, (err) => {
                    if (err) reject(err);
                });

                this.db.run(`
                    CREATE TABLE IF NOT EXISTS cursos (
                        id INTEGER PRIMARY KEY AUTOINCREMENT,
                        titulo TEXT NOT NULL,
                        descricao TEXT,
                        instrutor TEXT NOT NULL,
                        carga_horaria INTEGER,
                        vagas_total INTEGER DEFAULT 30,
                        vagas_disponiveis INTEGER DEFAULT 30,
                        criado_em DATETIME DEFAULT CURRENT_TIMESTAMP
                    )
                `, (err) => {
                    if (err) reject(err);
                });

                this.db.run(`
                    CREATE TABLE IF NOT EXISTS alunos (
                        id INTEGER PRIMARY KEY AUTOINCREMENT,
                        usuario_id INTEGER UNIQUE NOT NULL,
                        matricula TEXT UNIQUE NOT NULL,
                        data_nascimento DATE,
                        telefone TEXT,
                        FOREIGN KEY (usuario_id) REFERENCES usuarios(id) ON DELETE CASCADE
                    )
                `, (err) => {
                    if (err) reject(err);
                });

                this.db.run(`
                    CREATE TABLE IF NOT EXISTS matriculas (
                        id INTEGER PRIMARY KEY AUTOINCREMENT,
                        aluno_id INTEGER NOT NULL,
                        curso_id INTEGER NOT NULL,
                        data_matricula DATETIME DEFAULT CURRENT_TIMESTAMP,
                        status TEXT DEFAULT 'ativo',
                        FOREIGN KEY (aluno_id) REFERENCES alunos(id) ON DELETE CASCADE,
                        FOREIGN KEY (curso_id) REFERENCES cursos(id) ON DELETE CASCADE,
                        UNIQUE(aluno_id, curso_id)
                    )
                `, (err) => {
                    if (err) reject(err);
                    else resolve();
                });
            });
        });
    }

    executar(sql, params = []) {
        return new Promise((resolve, reject) => {
            this.db.run(sql, params, function(err) {
                if (err) reject(err);
                else resolve({ id: this.lastID, changes: this.changes });
            });
        });
    }

    buscarUm(sql, params = []) {
        return new Promise((resolve, reject) => {
            this.db.get(sql, params, (err, row) => {
                if (err) reject(err);
                else resolve(row);
            });
        });
    }

    buscarTodos(sql, params = []) {
        return new Promise((resolve, reject) => {
            this.db.all(sql, params, (err, rows) => {
                if (err) reject(err);
                else resolve(rows);
            });
        });
    }
}

module.exports = new Database();


