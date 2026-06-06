const express = require('express');
const cors = require('cors');
const mysql = require('mysql2/promise');

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

// Configuración de la conexión a MySQL
// Recordá ajustar el usuario y la contraseña según tu entorno local
const dbConfig = {
    host: 'localhost',
    user: 'root',
    password: 'mysql',
    database: 'prog4_tp4'
};

// ==========================================
// ENDPOINTS DE LA API REST
// ==========================================

// 1. Obtener participantes [cite: 10]
// GET /participantes [cite: 11]
app.get('/participantes', async (req, res) => {
    try {
        const connection = await mysql.createConnection(dbConfig);
        const [rows] = await connection.execute('SELECT * FROM participantes');
        await connection.end();

        // Retorna la lista completa de participantes en formato JSON [cite: 12]
        res.json(rows);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Error al obtener los participantes de la base de datos' });
    }
});

// 2. Crear participante
// POST /participantes
app.post('/participantes', async (req, res) => {
    try {
        // 1. Extraemos TODOS los campos que ahora manda el frontend
        const { nombre, email, edad, pais, modalidad, tecnologias, nivel, aceptaTerminos } = req.body;

        // 2. Como 'tecnologias' es un array en React y en MySQL es un campo JSON, 
        // conviene transformarlo a un string JSON antes de guardarlo.
        const tecnologiasJSON = JSON.stringify(tecnologias);

        const connection = await mysql.createConnection(dbConfig);

        // 3. Actualizamos la consulta SQL con todos los signos de interrogación necesarios
        const [result] = await connection.execute(
            `INSERT INTO participantes 
            (nombre, email, edad, pais, modalidad, tecnologias, nivel, aceptaTerminos) 
            VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
            [nombre, email, edad, pais, modalidad, tecnologiasJSON, nivel, aceptaTerminos]
        );

        await connection.end();

        res.status(201).json({
            mensaje: 'Participante creado',
            // Devolvemos el participante con el nuevo ID generado
            participante: {
                id: result.insertId,
                nombre, email, edad, pais, modalidad, tecnologias, nivel, aceptaTerminos
            }
        });
    } catch (error) {
        console.error("Error en el POST:", error);
        res.status(500).json({ error: 'Error al insertar el participante en la base de datos' });
    }
});

// 3. Eliminar participante [cite: 16]
// DELETE /participantes/{id} [cite: 17]
app.delete('/participantes/:id', async (req, res) => {
    try {
        const { id } = req.params;

        const connection = await mysql.createConnection(dbConfig);
        // Elimina un participante por ID [cite: 18]
        await connection.execute('DELETE FROM participantes WHERE id = ?', [id]);
        await connection.end();

        res.json({ mensaje: `Participante con ID ${id} eliminado correctamente` });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Error al eliminar el participante' });
    }
});

// Ruta para actualizar un participante por ID
app.put('/participantes/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const { nombre, email, edad, pais, modalidad, tecnologias, nivel, aceptaTerminos } = req.body;

        // Transformamos el array a JSON string, igual que en el POST
        const tecnologiasJSON = JSON.stringify(tecnologias);

        const connection = await mysql.createConnection(dbConfig);

        // Ejecutamos el UPDATE con todos los campos
        const [result] = await connection.execute(
            `UPDATE participantes 
            SET nombre = ?, email = ?, edad = ?, pais = ?, modalidad = ?, tecnologias = ?, nivel = ?, aceptaTerminos = ? 
            WHERE id = ?`,
            [nombre, email, edad, pais, modalidad, tecnologiasJSON, nivel, aceptaTerminos, id]
        );

        await connection.end();

        // Validamos si realmente se modificó alguna fila
        if (result.affectedRows === 0) {
            return res.status(404).json({ error: 'Participante no encontrado' });
        }

        res.json({
            mensaje: "Participante actualizado correctamente",
            participante: req.body // Devolvemos los datos actualizados
        });
    } catch (error) {
        console.error("Error en el PUT:", error);
        res.status(500).json({ error: 'Error al actualizar el participante en la base de datos' });
    }
});
// Iniciar servidor
app.listen(PORT, () => {
    console.log(`Servidor backend corriendo en http://localhost:${PORT}`);
});