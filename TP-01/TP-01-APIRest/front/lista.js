// Se ejecuta automáticamente al cargar la página
window.onload = function() {
    cargarUsuarios();
    const usuarioGuardado = sessionStorage.getItem('usuarioActivo');
    document.getElementById('etiquetaUsuario').innerText = usuarioGuardado;
};

function cargarUsuarios() {
    const textoBusqueda = document.getElementById('txtBuscar').value;
    let url = `http://localhost:8080/api/lista?action=BUSCAR`;
    
    if (textoBusqueda) {
        url += `&usuario=${encodeURIComponent(textoBusqueda)}`;
    }

    fetch(url)
        .then(response => response.json())
        .then(data => {
            const tbody = document.getElementById('tablaUsuarios');
            const msj = document.getElementById('mensajeGrilla');
            tbody.innerHTML = ''; // Limpiar grilla antes de cargar

            if (data.length === 0) {
                msj.innerText = "No se encontraron usuarios para la búsqueda.";
                return;
            }
            
            msj.innerText = ""; // Limpiar mensaje si hay resultados

            data.forEach(user => {
                const tr = document.createElement('tr');
                // Asignar clase CSS según el estado de bloqueo
                tr.className = user.bloqueado === 'Y' ? 'fila-bloqueada' : 'fila-desbloqueada';

                tr.innerHTML = `
                    <td>${user.id}</td>
                    <td>${user.usuario}</td>
                    <td>${user.bloqueado}</td>
                    <td>${user.apellido}</td>
                    <td>${user.nombre}</td>
                    <td><button class="btn-block" onclick="cambiarEstado(${user.id}, 'Y')">Bloquear</button></td>
                    <td><button class="btn-unblock" onclick="cambiarEstado(${user.id}, 'N')">Desbloquear</button></td>
                `;
                tbody.appendChild(tr);
            });
        })
        .catch(error => console.error("Error al buscar:", error));
}

function cambiarEstado(idUser, estado) {
    const url = `http://localhost:8080/api/lista?action=BLOQUEAR&idUser=${idUser}&estado=${estado}`;

    fetch(url)
        .then(response => response.json())
        .then(data => {
            if(data.respuesta === "OK") {
                alert(data.mje);
                cargarUsuarios(); // Recargamos la grilla para ver los cambios
            } else {
                alert("Error: " + data.mje);
            }
        })
        .catch(error => {
            alert("Ocurrió un error al intentar cambiar el estado.");
            console.error("Error al cambiar estado:", error);
        });       
}

// Función para cerrar sesión y volver al login
function cerrarSesion() {
    // 1. Borramos al usuario de la memoria del navegador
    sessionStorage.removeItem('usuarioActivo');
    
    // 2. Lo enviamos de vuelta a la pantalla de login
    window.location.href = "login.html";
}