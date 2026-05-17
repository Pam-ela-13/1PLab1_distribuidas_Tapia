const socket = io();

const chat =
    document.getElementById(
        "chat"
    );

let salaActual = "";

function unirseSala(){

    salaActual =
        document.getElementById(
            "sala"
        ).value;

    socket.emit(
        "joinRoom",
        salaActual
    );

    chat.innerHTML += `

        <div class="mensaje">

            <p class="sala">
                Te uniste a:
                ${salaActual}
            </p>

        </div>
    `;
}

function enviarMensaje(){

    const input =
        document.getElementById(
            "mensaje"
        );

    const mensaje = {

        room: salaActual,

        usuario: "Cliente B",

        texto: input.value
    };

    socket.emit(
        "mensajeSala",
        mensaje
    );

    input.value = "";
}

socket.on(
    "mensajeSala",
    (data)=>{

        chat.innerHTML += `

            <div class="mensaje">

                <p class="usuario">
                    ${data.usuario}
                </p>

                <p class="sala">
                    Sala:
                    ${data.room}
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