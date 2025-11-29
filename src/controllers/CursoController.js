const Curso = require('../models/Curso');

class CursoController {
    static async listar(req, res) {
        try {
            const filtros = {
                busca: req.query.busca
            };
            const cursos = await Curso.listar(filtros);
            res.json(cursos);
        } catch (erro) {
            console.error(erro);
            res.status(500).json({ erro: 'Erro ao listar cursos' });
        }
    }

    static async buscar(req, res) {
        try {
            const curso = await Curso.buscarPorId(req.params.id);
            if (!curso) {
                return res.status(404).json({ erro: 'Curso não encontrado' });
            }
            res.json(curso);
        } catch (erro) {
            console.error(erro);
            res.status(500).json({ erro: 'Erro ao buscar curso' });
        }
    }

    static async criar(req, res) {
        try {
            const { titulo, descricao, instrutor, carga_horaria, vagas_total } = req.body;

            if (!titulo || !instrutor) {
                return res.status(400).json({ erro: 'Título e instrutor são obrigatórios' });
            }

            const cursoId = await Curso.criar({
                titulo,
                descricao,
                instrutor,
                carga_horaria,
                vagas_total
            });

            res.status(201).json({ id: cursoId, mensagem: 'Curso criado com sucesso' });
        } catch (erro) {
            console.error(erro);
            res.status(500).json({ erro: 'Erro ao criar curso' });
        }
    }

    static async atualizar(req, res) {
        try {
            const { titulo, descricao, instrutor, carga_horaria } = req.body;
            
            const cursoExiste = await Curso.buscarPorId(req.params.id);
            if (!cursoExiste) {
                return res.status(404).json({ erro: 'Curso não encontrado' });
            }

            await Curso.atualizar(req.params.id, {
                titulo,
                descricao,
                instrutor,
                carga_horaria
            });

            res.json({ mensagem: 'Curso atualizado com sucesso' });
        } catch (erro) {
            console.error(erro);
            res.status(500).json({ erro: 'Erro ao atualizar curso' });
        }
    }

    static async deletar(req, res) {
        try {
            const cursoExiste = await Curso.buscarPorId(req.params.id);
            if (!cursoExiste) {
                return res.status(404).json({ erro: 'Curso não encontrado' });
            }

            await Curso.deletar(req.params.id);
            res.json({ mensagem: 'Curso deletado com sucesso' });
        } catch (erro) {
            console.error(erro);
            res.status(500).json({ erro: 'Erro ao deletar curso' });
        }
    }
}

module.exports = CursoController;