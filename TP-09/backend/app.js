const express = require('express');
const cors = require('cors');
const mysql = require('mysql2/promise');
const jwt = require('jsonwebtoken'); 

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

// Clave secreta para firmar los tokens ( .env)
const SECRET_KEY = 'mi_clave_secreta_utn';

const dbConfig = {
    host: 'localhost',
    user: 'root',
    password: 'mysql', 
    database: 'prog4_tp4'
};
//  SDK v2 de Mercado Pago
const { MercadoPagoConfig, Preference } = require('mercadopago');

// Configura tu Access Token
const client = new MercadoPagoConfig({ accessToken: 'APP_USR-440862158399356-053110-88fe076a9784d883d5842e8dec40a822-3438707682' });

// ==========================================
// MIDDLEWARE DE AUTENTICACIÓN
// ==========================================
// Esta función intercepta las peticiones y verifica si traen un Token válido
const verificarToken = (req, res, next) => {
    // El token suele enviarse en el header "Authorization" como "Bearer <token>"
    const headerAuth = req.header("Authorization");
    if (!headerAuth) {
        return res.status(401).json({ error: "Acceso denegado. Token no proveído." });
    }

    const token = headerAuth.split(" ")[1];
    
    try {
        // Verificamos si el token es válido
        const payload = jwt.verify(token, SECRET_KEY);
        req.user = payload; // Guardamos los datos del usuario en la request
        next(); // Permitimos que la ruta continúe
    } catch (error) {
        return res.status(403).json({ error: "Token inválido o expirado." });
    }
};



// ==========================================
// ENDPOINT DE LOGIN (Público)
// ==========================================
app.post('/login', async (req, res) => {
    const { username, password } = req.body;

    try {
        const connection = await mysql.createConnection(dbConfig);
        // Buscamos al usuario en la tabla usuarios_db
        const [rows] = await connection.execute(
            'SELECT * FROM usuarios_db WHERE username = ? AND password = ?',
            [username, password]
        );
        await connection.end();

        if (rows.length > 0) {
            const user = rows[0];
            
            // 2. Si el usuario existe, generamos el Token JWT [cite: 390]
            const token = jwt.sign(
                { id: user.id, username: user.username, rol: user.rol }, 
                SECRET_KEY, 
                { expiresIn: '2h' } // El token expira en 2 horas
            );

            // Devolvemos el usuario y el token al frontend
            res.json({
                username: user.username,
                rol: user.rol,
                token: token
            });
        } else {
            res.status(401).json({ error: 'Credenciales incorrectas' });
        }
    } catch (error) {
        console.error("Error en login:", error);
        res.status(500).json({ error: 'Error en el servidor' });
    }
});


// ==========================================
// ENDPOINT DE MERCADO PAGO
// ==========================================
app.post('/create_preference', async (req, res) => {
    try {
        // Recibimos los datos del curso desde el frontend
        const { title, price, quantity } = req.body;

        // Estructuramos la preferencia según lo que pide Mercado Pago
        const body = {
            items: [
                {
                    title: title,
                    quantity: Number(quantity),
                    unit_price: Number(price),
                    currency_id: 'ARS',
                }
            ],
            // A dónde vuelve el usuario después de pagar ( NGROK )
            back_urls: {
                success: 'https://tables-carpool-policy.ngrok-free.dev',
                failure: 'https://tables-carpool-policy.ngrok-free.dev',
                pending: 'https://tables-carpool-policy.ngrok-free.dev',
            },
            auto_return: 'approved',
        };

        // Creamos la preferencia en Mercado Pago
        const preference = new Preference(client);
        const result = await preference.create({ body });
        console.log("Preferencia creada:", result);

        // Le devolvemos el ID de la preferencia al frontend
        res.json({ id: result.id });
        
    } catch (error) {
        console.error("Error al crear la preferencia:", error);
        res.status(500).json({ error: 'Error al crear la preferencia de pago' });
    }
});


// ==========================================
// ENDPOINTS DE PARTICIPANTES (Protegidos)
// ==========================================

// GET /participantes - Le agregamos verificarToken para que sea privada
app.get('/participantes', verificarToken, async (req, res) => {
    try {
        const connection = await mysql.createConnection(dbConfig);
        const [rows] = await connection.execute('SELECT * FROM participantes');
        await connection.end();
        res.json(rows);
    } catch (error) {
        res.status(500).json({ error: 'Error al obtener los participantes' });
    }
});

// POST /participantes - Le agregamos verificarToken
app.post('/participantes', verificarToken, async (req, res) => {
    // Validamos desde el backend que solo los ADMIN puedan crear
    if (req.user.rol !== 'ADMIN') {
        return res.status(403).json({ error: 'No tienes permisos para crear participantes' });
    }

    try {
        const { nombre, email, edad, pais, modalidad, tecnologias, nivel, aceptaTerminos } = req.body;
        const tecnologiasJSON = JSON.stringify(tecnologias);
        const connection = await mysql.createConnection(dbConfig);
        const [result] = await connection.execute(
            `INSERT INTO participantes (nombre, email, edad, pais, modalidad, tecnologias, nivel, aceptaTerminos) VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
            [nombre, email, edad, pais, modalidad, tecnologiasJSON, nivel, aceptaTerminos]
        );
        await connection.end();
        res.status(201).json({
            mensaje: 'Participante creado',
            participante: { id: result.insertId, nombre, email, edad, pais, modalidad, tecnologias, nivel, aceptaTerminos }
        });
    } catch (error) {
        res.status(500).json({ error: 'Error al insertar participante' });
    }
});

// DELETE /participantes/:id - Le agregamos verificarToken
app.delete('/participantes/:id', verificarToken, async (req, res) => {
    if (req.user.rol !== 'ADMIN') {
        return res.status(403).json({ error: 'No tienes permisos para eliminar' });
    }
    try {
        const { id } = req.params;
        const connection = await mysql.createConnection(dbConfig);
        await connection.execute('DELETE FROM participantes WHERE id = ?', [id]);
        await connection.end();
        res.json({ mensaje: `Participante eliminado` });
    } catch (error) {
        res.status(500).json({ error: 'Error al eliminar' });
    }
});

// PUT /participantes/:id - Le agregamos verificarToken
app.put('/participantes/:id', verificarToken, async (req, res) => {
    if (req.user.rol !== 'ADMIN') {
        return res.status(403).json({ error: 'No tienes permisos para editar' });
    }
    try {
        const { id } = req.params;
        const { nombre, email, edad, pais, modalidad, tecnologias, nivel, aceptaTerminos } = req.body;
        const tecnologiasJSON = JSON.stringify(tecnologias);
        const connection = await mysql.createConnection(dbConfig);
        const [result] = await connection.execute(
            `UPDATE participantes SET nombre = ?, email = ?, edad = ?, pais = ?, modalidad = ?, tecnologias = ?, nivel = ?, aceptaTerminos = ? WHERE id = ?`,
            [nombre, email, edad, pais, modalidad, tecnologiasJSON, nivel, aceptaTerminos, id]
        );
        await connection.end();
        if (result.affectedRows === 0) return res.status(404).json({ error: 'No encontrado' });
        res.json({ mensaje: "Actualizado", participante: req.body });
    } catch (error) {
        res.status(500).json({ error: 'Error al actualizar' });
    }
});



app.listen(PORT, () => {
    console.log(`Servidor backend corriendo en http://localhost:${PORT}`);
});