// Lógica para procesar el login
function realizarLogin() {
    const user = document.getElementById('user').value;
    const pass = document.getElementById('pass').value;
    
    // Armamos la URL para el backend en Node.js
    const url = `http://localhost:8080/api/login?user=${encodeURIComponent(user)}&pass=${encodeURIComponent(pass)}`;

    fetch(url)
        .then(response => response.json())
        .then(data => {
            if (data.respuesta === "OK") {
                // Redireccionar si es exitoso
                window.location.href = "lista.html";
            } else {
                // Mostrar mensaje de error
                document.getElementById('mensaje').innerText = data.mje;
            }
        })
        .catch(error => {
            document.getElementById('mensaje').innerText = "Error al conectar con el servidor.";
            console.error("Error:", error);
        });
}