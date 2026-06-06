# Trabajo Práctico: Aplicación Full Stack (UTN)

Esta es una aplicación Full Stack desarrollada para gestionar el ingreso y la visualización de usuarios. El proyecto consta de una API REST en el backend (Node.js) y una interfaz de usuario nativa en el frontend (HTML, CSS, JavaScript puro).

## 📁 Estructura del Proyecto

El proyecto debería tener la siguiente estructura de archivos:

/tu-carpeta-del-tp
│
├── /backend            (Opcional: puedes poner el server aquí o en la raíz)
│   ├── server.js       # Lógica del servidor Node.js y conexión a BD
│   ├── package.json    # Dependencias del proyecto (Express, CORS, MySQL2)
│
├── /frontend
│   ├── login.html      # Estructura de la pantalla de ingreso
│   ├── login.css       # Estilos del login
│   ├── login.js        # Lógica de peticiones del login
│   ├── lista.html      # Estructura de la grilla de usuarios
│   ├── lista.css       # Estilos de la grilla y estados (bloqueado/desbloqueado)
│   └── lista.js        # Lógica de búsqueda y bloqueo de usuarios
│
└── README.md           # Este archivo de instrucciones


---

## ⚙️ Requisitos Previos

Para ejecutar este proyecto, asegúrese de tener instalado:
1. **Node.js** (v14 o superior recomendado).
2. **MySQL Server** (XAMPP, WAMP, o MySQL independiente).

---

## 🚀 Instrucciones de Ejecución

### Paso 1: Configurar la Base de Datos
1. Abra su gestor de base de datos MySQL (por ejemplo, phpMyAdmin o MySQL Workbench).
2. Ejecute el siguiente script para crear la base de datos `utn_db`, la tabla `usuarios_utn` y cargar los datos de prueba:

\`\`\`sql
CREATE DATABASE IF NOT EXISTS utn_db;
USE utn_db;

CREATE TABLE usuarios_utn (
    Id INT AUTO_INCREMENT PRIMARY KEY,
    usuario VARCHAR(20) NOT NULL,
    clave VARCHAR(20) NOT NULL,
    apellido VARCHAR(50),
    nombre VARCHAR(50),
    bloqueado CHAR(1) DEFAULT 'N'
);

INSERT INTO usuarios_utn (usuario, clave, apellido, nombre, bloqueado) VALUES
('mjmartinez', '123456', 'MARTINEZ', 'MARIA JOSE', 'N'),
('rcsiri', '123456', 'SIRI', 'Rocio Cecilia', 'N'),
('mfsilvestre', '123456', 'SILVESTRE', 'MARIA FLORENCIA', 'Y'),
('apessina', '123456', 'PESSINA', 'ALCIDES NORMAN', 'N');
\`\`\`

### Paso 2: Levantar el Backend (Servidor Node.js)
npm init -y

1. Abra una terminal en la carpeta raíz del proyecto.
2. Instale las dependencias necesarias ejecutando:
   \`\`\`bash
   npm install express cors mysql2
   \`\`\`
3. Verifique en el archivo `server.js` que las credenciales de conexión a MySQL (usuario y contraseña) coincidan con las de su entorno local.
4. Inicie el servidor ejecutando:
   \`\`\`bash
   node server.js
   \`\`\`
   *(El servidor quedará escuchando en http://localhost:8080).*

### Paso 3: Ejecutar el Frontend
1. Simplemente haga doble clic en el archivo `login.html` para abrirlo en su navegador web (Chrome, Firefox, Edge, etc.). No requiere un servidor web para el frontend, ya que usa HTML y JS nativo.
2. Ingrese con las credenciales de prueba:
   * **Usuario:** mjmartinez
   * **Clave:** 123456

---

## 🛠️ Tecnologías Utilizadas
* **Backend:** Node.js, Express, MySQL2.
* **Frontend:** HTML5, CSS3, JavaScript (Nativo/Vanilla) usando `fetch()`.
* **Base de Datos:** MySQL.