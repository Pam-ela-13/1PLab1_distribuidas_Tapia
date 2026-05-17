const socket = io();

socket.on("usuarios",(usuarios)=>{

    document.getElementById(
        "contador"
    ).innerText =
        usuarios.length;

    const lista =
        document.getElementById(
            "listaUsuarios"
        );

    lista.innerHTML = "";

    usuarios.forEach(usuario=>{

        lista.innerHTML += `
            <li>
                ${usuario}
            </li>
        `;
    });
});