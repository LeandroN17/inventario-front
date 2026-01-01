function login() {
    fetch('http://localhost:3000/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            usuario: usuario.value,
            password: password.value
        })
    })
    .then(res => res.json())
    .then(data => {
        if (data.success) {
            window.location.href = 'index.html';
        } else {
            document.getElementById('mensaje').innerText =
                'Usuario o contraseña incorrectos';
        }
    });
}
