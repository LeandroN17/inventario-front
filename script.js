const URL = 'http://localhost:3000/productos';
let idEditar = null;

function cargarProductos() {
    fetch(URL)
        .then(res => res.json())
        .then(data => {
            let filas = '';
            data.forEach(p => {
                filas += `
                    <tr>
                        <td>${p.id}</td>
                        <td>${p.nombre}</td>
                        <td>${p.cantidad}</td>
                        <td>${p.precio}</td>
                        <td>
                            <button onclick="editar(${p.id}, '${p.nombre}', ${p.cantidad}, ${p.precio})">✏️</button>
                            <button onclick="eliminar(${p.id})">🗑️</button>
                        </td>
                    </tr>
                `;
            });
            document.getElementById('tabla').innerHTML = filas;
        });
}

function guardar() {
    const producto = {
        nombre: nombre.value,
        cantidad: cantidad.value,
        precio: precio.value
    };

    if (idEditar === null) {
        fetch(URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(producto)
        }).then(() => cargarProductos());
    } else {
        fetch(`${URL}/${idEditar}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(producto)
        }).then(() => {
            idEditar = null;
            cargarProductos();
        });
    }

    limpiar();
}

function editar(id, nombreProd, cantidadProd, precioProd) {
    idEditar = id;
    nombre.value = nombreProd;
    cantidad.value = cantidadProd;
    precio.value = precioProd;
}

function eliminar(id) {
    if (confirm('¿Seguro que desea eliminar este producto?')) {
        fetch(`${URL}/${id}`, {
            method: 'DELETE'
        }).then(() => cargarProductos());
    }
}

function limpiar() {
    nombre.value = '';
    cantidad.value = '';
    precio.value = '';
}

cargarProductos();
