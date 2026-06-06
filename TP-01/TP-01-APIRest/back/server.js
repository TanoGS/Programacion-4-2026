const express = require('express');
const cors = require('cors');
const mysql = require('mysql2');

const app = express();
app.use(cors());
app.use(express.json());

// Conexión a la BD
const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',      // Tu usuario de MySQL
    password: 'mysql',      // Tu contraseña de MySQL
    database: 'utn_db'
});

db.connect((err) => {
    if (err) throw err;
    console.log('Conectado a la base de datos MySQL');
});

// Endpoint 1: Login
app.get('/api/login', (req, res) => {
    const { user, pass } = req.query;
    const query = 'SELECT * FROM usuarios_utn WHERE usuario = ? AND clave = ?';
    
    db.query(query, [user, pass], (err, results) => {
        if (err) return res.json({ respuesta: "ERROR", mje: err.message });
        
        if (results.length > 0) {
            res.json({ respuesta: "OK", mje: `Ingreso Valido. Usuario ${user}` });
        } else {
            res.json({ respuesta: "ERROR", mje: "Ingreso Invalido, usuario y/o clave incorrecta" });
        }
    });
});

// Endpoint 2: Lista (Buscar, Bloquear/Desbloquear)
app.get('/api/lista', (req, res) => {
    const { action, usuario, idUser, estado } = req.query;

    if (action === 'BUSCAR') {
        let query = 'SELECT Id as id, usuario, bloqueado, apellido, nombre FROM usuarios_utn';
        let params = [];
        
        if (usuario) {
            query += ' WHERE usuario LIKE ?';
            params.push(`%${usuario}%`);
        }
        
        db.query(query, params, (err, results) => {
            if (err) return res.status(500).json([]);
            res.json(results);
        });
        
    } else if (action === 'BLOQUEAR') {
        const query = 'UPDATE usuarios_utn SET bloqueado = ? WHERE Id = ?';
        db.query(query, [estado, idUser], (err, results) => {
            if (err) return res.json({ respuesta: "ERROR", mje: err.message });
            
            let mjeExito = estado === 'Y' ? "Bloqueo Exitoso" : "Desbloqueo Exitoso";
            res.json({ respuesta: "OK", mje: mjeExito });
        });
    } else {
        res.json({ respuesta: "ERROR", mje: "Acción no válida" });
    }
});

// Iniciar servidor
const PORT = 8080;
app.listen(PORT, () => {
    console.log(`Servidor Backend corriendo en http://localhost:${PORT}`);
});