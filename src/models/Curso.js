const database = require('../config/database');

class Curso {
    static async criar(dados) {
        const sql = `
            INSERT INTO cursos (titulo, descricao, instrutor, carga_horaria, vagas_total, vagas_disponiveis)
            VALUES (?, ?, ?, ?, ?, ?)
        `;
        const resultado = await database.executar(sql, [
            dados.titulo,
            dados.descricao,
            dados.instrutor,
            dados.carga_horaria,
            dados.vagas_total || 30,
            dados.vagas_total || 30
        ]);
        return resultado.id;
    }

    static async listar(filtros = {}) {
        let sql = 'SELECT * FROM cursos WHERE 1=1';
        const params = [];

        if (filtros.busca) {
            sql += ' AND (titulo LIKE ? OR instrutor LIKE ?)';
            params.push(`%${filtros.busca}%`, `%${filtros.busca}%`);
        }

        sql += ' ORDER BY titulo';
        return await database.buscarTodos(sql, params);
    }

    static async buscarPorId(id) {
        const sql = 'SELECT * FROM cursos WHERE id = ?';
        return await database.buscarUm(sql, [id]);
    }

    static async atualizar(id, dados) {
        const sql = `
            UPDATE cursos 
            SET titulo = ?, descricao = ?, instrutor = ?, carga_horaria = ?
            WHERE id = ?
        `;
        return await database.executar(sql, [
            dados.titulo,
            dados.descricao,
            dados.instrutor,
            dados.carga_horaria,
            id
        ]);
    }

    static async deletar(id) {
        const sql = 'DELETE FROM cursos WHERE id = ?';
        return await database.executar(sql, [id]);
    }

    static async atualizarVagas(cursoId, incremento) {
        const sql = `
            UPDATE cursos 
            SET vagas_disponiveis = vagas_disponiveis + ?
            WHERE id = ?
        `;
        return await database.executar(sql, [incremento, cursoId]);
    }
}

module.exports = Curso;