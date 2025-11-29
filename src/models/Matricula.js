const database = require('../config/database');
const Curso = require('./Curso');

class Matricula {
    static async criar(alunoId, cursoId) {
        const curso = await Curso.buscarPorId(cursoId);
        if (!curso) {
            throw new Error('Curso não encontrado');
        }
        if (curso.vagas_disponiveis <= 0) {
            throw new Error('Não há vagas disponíveis');
        }

        const sql = `
            INSERT INTO matriculas (aluno_id, curso_id)
            VALUES (?, ?)
        `;
        
        const resultado = await database.executar(sql, [alunoId, cursoId]);
        await Curso.atualizarVagas(cursoId, -1);
        
        return resultado.id;
    }

    static async listarPorAluno(alunoId) {
        const sql = `
            SELECT 
                m.id, m.data_matricula, m.status,
                c.id as curso_id, c.titulo, c.instrutor, c.carga_horaria
            FROM matriculas m
            JOIN cursos c ON m.curso_id = c.id
            WHERE m.aluno_id = ? AND m.status = 'ativo'
            ORDER BY m.data_matricula DESC
        `;
        return await database.buscarTodos(sql, [alunoId]);
    }

    static async cancelar(matriculaId) {
        const matricula = await database.buscarUm(
            'SELECT curso_id FROM matriculas WHERE id = ?',
            [matriculaId]
        );
        
        if (!matricula) {
            throw new Error('Matrícula não encontrada');
        }

        const sql = 'UPDATE matriculas SET status = ? WHERE id = ?';
        await database.executar(sql, ['cancelado', matriculaId]);
        await Curso.atualizarVagas(matricula.curso_id, 1);
        
        return true;
    }

    static async verificarExistente(alunoId, cursoId) {
        const sql = `
            SELECT * FROM matriculas 
            WHERE aluno_id = ? AND curso_id = ? AND status = 'ativo'
        `;
        return await database.buscarUm(sql, [alunoId, cursoId]);
    }
}

module.exports = Matricula;