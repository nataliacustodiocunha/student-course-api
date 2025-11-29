const database = require('../config/database');

class Aluno {
    static async criar(dados) {
        const sql = `
            INSERT INTO alunos (usuario_id, matricula, data_nascimento, telefone)
            VALUES (?, ?, ?, ?)
        `;
        const resultado = await database.executar(sql, [
            dados.usuario_id,
            dados.matricula,
            dados.data_nascimento,
            dados.telefone
        ]);
        return resultado.id;
    }

    static async buscarPorUsuarioId(usuarioId) {
        const sql = `
            SELECT a.*, u.nome, u.email 
            FROM alunos a
            JOIN usuarios u ON a.usuario_id = u.id
            WHERE a.usuario_id = ?
        `;
        return await database.buscarUm(sql, [usuarioId]);
    }

    static async listar() {
        const sql = `
            SELECT a.*, u.nome, u.email
            FROM alunos a
            JOIN usuarios u ON a.usuario_id = u.id
            ORDER BY u.nome
        `;
        return await database.buscarTodos(sql);
    }

    static async buscarComCursos(alunoId) {
        const sql = `
            SELECT 
                c.id, c.titulo, c.instrutor, c.carga_horaria,
                m.data_matricula, m.status
            FROM matriculas m
            JOIN cursos c ON m.curso_id = c.id
            WHERE m.aluno_id = ?
            ORDER BY m.data_matricula DESC
        `;
        return await database.buscarTodos(sql, [alunoId]);
    }
}

module.exports = Aluno;