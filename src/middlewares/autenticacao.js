const jwt = require('jsonwebtoken');

const JWT_SECRET = process.env.JWT_SECRET || 'chave-secreta-desenvolvimento';

function verificarToken(req, res, next) {
    const authHeader = req.headers.authorization;
    
    if (!authHeader) {
        return res.status(401).json({ erro: 'Token não fornecido' });
    }

    const partes = authHeader.split(' ');
    if (partes.length !== 2) {
        return res.status(401).json({ erro: 'Token malformado' });
    }

    const [esquema, token] = partes;

    if (!/^Bearer$/i.test(esquema)) {
        return res.status(401).json({ erro: 'Token malformado' });
    }

    try {
        const decoded = jwt.verify(token, JWT_SECRET);
        req.usuarioId = decoded.id;
        req.usuarioTipo = decoded.tipo;
        next();
    } catch (err) {
        return res.status(401).json({ erro: 'Token inválido' });
    }
}

function verificarAdmin(req, res, next) {
    if (req.usuarioTipo !== 'admin') {
        return res.status(403).json({ erro: 'Acesso negado' });
    }
    next();
}

module.exports = { verificarToken, verificarAdmin, JWT_SECRET };
