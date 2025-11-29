require('dotenv').config();
const express = require('express');
const cors = require('cors');
const database = require('./config/database');
const routes = require('./routes');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(express.static('frontend'));

app.use('/api', routes);

app.get('/', (req, res) => {
    res.json({
        nome: 'API de Gestão Acadêmica',
        versao: '1.0.0',
        endpoints: {
            autenticacao: [
                'POST /api/auth/registrar',
                'POST /api/auth/login'
            ],
            cursos: [
                'GET /api/cursos',
                'GET /api/cursos/:id',
                'POST /api/cursos',
                'PUT /api/cursos/:id',
                'DELETE /api/cursos/:id'
            ],
            matriculas: [
                'POST /api/matriculas',
                'GET /api/matriculas/minhas',
                'DELETE /api/matriculas/:id'
            ]
        }
    });
});

database.connect()
    .then(() => {
        app.listen(PORT, () => {
            console.log(`Servidor rodando na porta ${PORT}`);
        });
    })
    .catch(err => {
        console.error('Erro ao conectar banco de dados:', err);
    });

module.exports = app;