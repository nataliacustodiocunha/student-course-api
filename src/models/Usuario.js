const database = require('../config/database');
const bcrypt = require('bcryptjs');

class Usuario {
    static async criar(dados) {
        const senhaHash = bcrypt.hashSync(dados.senha, 10);
        const sql = `
            INSERT INTO usuarios (nome, email, senha, tipo)
            VALUES (?, ?, ?, ?)
        `;
        const resultado = await database.executar(sql, [
            dados.nome,
            dados.email,
            senhaHash,
            dados.tipo || 'aluno'
        ]);
        return resultado.id;
    }

    static async buscarPorEmail(email) {
        const sql = 'SELECT * FROM usuarios WHERE email = ?';
        return await database.buscarUm(sql, [email]);
    }

    static async buscarPorId(id) {
        const sql = 'SELECT id, nome, email, tipo, criado_em FROM usuarios WHERE id = ?';
        return await database.buscarUm(sql, [id]);
    }

    static async listar() {
        const sql = 'SELECT id, nome, email, tipo, criado_em FROM usuarios ORDER BY nome';
        return await database.buscarTodos(sql);
    }

    static verificarSenha(senha, hash) {
        return bcrypt.compareSync(senha, hash);
    }
}

module.exports = Usuario;
