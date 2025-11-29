const Usuario = require('../models/Usuario');
const Aluno = require('../models/Aluno');
const jwt = require('jsonwebtoken');
const { JWT_SECRET } = require('../middlewares/autenticacao');

class AutenticacaoController {
    static async registrar(req, res) {
        try {
            const { nome, email, senha, tipo, matricula, data_nascimento, telefone } = req.body;

            if (!nome || !email || !senha) {
                return res.status(400).json({ erro: 'Dados obrigatórios não fornecidos' });
            }

            const usuarioExiste = await Usuario.buscarPorEmail(email);
            if (usuarioExiste) {
                return res.status(400).json({ erro: 'Email já cadastrado' });
            }

            const usuarioId = await Usuario.criar({ nome, email, senha, tipo });

            if (tipo === 'aluno' && matricula) {
                await Aluno.criar({
                    usuario_id: usuarioId,
                    matricula,
                    data_nascimento,
                    telefone
                });
            }

            res.status(201).json({ mensagem: 'Usuário cadastrado com sucesso' });
        } catch (erro) {
            console.error(erro);
            res.status(500).json({ erro: 'Erro ao cadastrar usuário' });
        }
    }

    static async login(req, res) {
        try {
            const { email, senha } = req.body;

            if (!email || !senha) {
                return res.status(400).json({ erro: 'Email e senha são obrigatórios' });
            }

            const usuario = await Usuario.buscarPorEmail(email);
            if (!usuario) {
                return res.status(401).json({ erro: 'Credenciais inválidas' });
            }

            const senhaValida = Usuario.verificarSenha(senha, usuario.senha);
            if (!senhaValida) {
                return res.status(401).json({ erro: 'Credenciais inválidas' });
            }

            const token = jwt.sign(
                { id: usuario.id, tipo: usuario.tipo },
                JWT_SECRET,
                { expiresIn: '24h' }
            );

            res.json({
                token,
                usuario: {
                    id: usuario.id,
                    nome: usuario.nome,
                    email: usuario.email,
                    tipo: usuario.tipo
                }
            });
        } catch (erro) {
            console.error(erro);
            res.status(500).json({ erro: 'Erro ao realizar login' });
        }
    }
}

module.exports = AutenticacaoController;