const express = require('express');
const AutenticacaoController = require('../controllers/AutenticacaoController');
const CursoController = require('../controllers/cursoController.js');
const MatriculaController = require('../controllers/MatriculaController.JS');
const { verificarToken, verificarAdmin } = require('../middlewares/autenticacao');

const router = express.Router();

router.post('/auth/registrar', AutenticacaoController.registrar);
router.post('/auth/login', AutenticacaoController.login);

router.get('/cursos', CursoController.listar);
router.get('/cursos/:id', CursoController.buscar);
router.post('/cursos', verificarToken, verificarAdmin, CursoController.criar);
router.put('/cursos/:id', verificarToken, verificarAdmin, CursoController.atualizar);
router.delete('/cursos/:id', verificarToken, verificarAdmin, CursoController.deletar);

router.post('/matriculas', verificarToken, MatriculaController.matricular);
router.get('/matriculas/minhas', verificarToken, MatriculaController.listarMinhas);
router.delete('/matriculas/:id', verificarToken, MatriculaController.cancelar);

module.exports = router;