const Matricula = require('../models/Matricula');
const Aluno = require('../models/Aluno');

class MatriculaController {
    static async matricular(req, res) {
        try {
            const { curso_id } = req.body;
            
            if (!curso_id) {
                return res.status(400).json({ erro: 'ID do curso é obrigatório' });
            }

            const aluno = await Aluno.buscarPorUsuarioId(req.usuarioId);
            if (!aluno) {
                return res.status(400).json({ erro: 'Perfil de aluno não encontrado' });
            }

            const matriculaExiste = await Matricula.verificarExistente(aluno.id, curso_id);
            if (matriculaExiste) {
                return res.status(400).json({ erro: 'Já matriculado neste curso' });
            }

            const matriculaId = await Matricula.criar(aluno.id, curso_id);
            res.status(201).json({ 
                id: matriculaId, 
                mensagem: 'Matrícula realizada com sucesso' 
            });
        } catch (erro) {
            console.error(erro);
            res.status(500).json({ erro: erro.message || 'Erro ao realizar matrícula' });
        }
    }

    static async listarMinhas(req, res) {
        try {
            const aluno = await Aluno.buscarPorUsuarioId(req.usuarioId);
            if (!aluno) {
                return res.status(400).json({ erro: 'Perfil de aluno não encontrado' });
            }

            const matriculas = await Matricula.listarPorAluno(aluno.id);
            res.json(matriculas);
        } catch (erro) {
            console.error(erro);
            res.status(500).json({ erro: 'Erro ao listar matrículas' });
        }
    }

    static async cancelar(req, res) {
        try {
            await Matricula.cancelar(req.params.id);
            res.json({ mensagem: 'Matrícula cancelada com sucesso' });
        } catch (erro) {
            console.error(erro);
            res.status(500).json({ erro: erro.message || 'Erro ao cancelar matrícula' });
        }
    }
}

module.exports = MatriculaController;