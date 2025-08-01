function leerNombres(cantidad, nombreFiesta) {
    let lista = [];
    for (let i = 0; i < cantidad; i++) {
        let nombre = prompt(`Ingresa el nombre del invitado ${i + 1} de la ${nombreFiesta}:`);
        lista.push(nombre);
    }
    return lista;
}

function ejecutar() {
    let cA = parseInt(document.getElementById("cantA").value);
    let cB = parseInt(document.getElementById("cantB").value);

    if (isNaN(cA) || isNaN(cB) || cA <= 0 || cB <= 0) {
        alert("Por favor ingresa cantidades válidas.");
        return;
    }

    let invitadosA = leerNombres(cA, "Fiesta A");
    let invitadosB = leerNombres(cB, "Fiesta B");

    //Uso del concat()
    let todosInvitados = invitadosA.concat(invitadosB);

    let listaHTML = "<ul>";
    for (let i = 0; i < todosInvitados.length; i++) {
        listaHTML += `<li>${todosInvitados[i]}</li>`;
    }
    listaHTML += "</ul>";

    document.getElementById("resultado").innerHTML = `
        <h2>Lista de Invitados</h2>
        ${listaHTML}
        <p>Total de invitados: ${todosInvitados.length}</p>
      `;
}