const socket = io();

const chat =
    document.getElementById(
        "chat"
    );

const input =
    document.getElementById(
        "mensaje"
    );

const estado =
    document.getElementById(
        "estadoEscritura"
    );

input.addEventListener(
    "input",
    ()=>{

        socket.emit(
            "escribiendo",
            "Cliente A está escribiendo..."
        );
    }
);

function enviarMensaje(){

    const mensaje = {

        usuario: "Cliente A",

        texto: input.value
    };

    socket.emit(
        "mensajeEscritura",
        mensaje
    );

    input.value = "";

    estado.innerText = "";
}

socket.on(
    "mensajeEscritura",
    (data)=>{

        chat.innerHTML += `

            <div class="mensaje">

                <p class="usuario">
                    ${data.usuario}
                </p>

                <p>
                    ${data.texto}
                </p>

            </div>
        `;

        chat.scrollTop =
            chat.scrollHeight;
    }
);

socket.on(
    "escribiendo",
    (mensaje)=>{

        estado.innerText = mensaje;

        setTimeout(()=>{

            estado.innerText = "";

        },1000);
    }
);