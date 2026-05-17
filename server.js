const express = require("express");

const http = require("http");

const { Server } = require("socket.io");

const app = express();

const server = http.createServer(app);

const io = new Server(server);

app.use(
    express.static("public")
);

const PORT = 3000;

/* =========================================
   VARIABLES GLOBALES
========================================= */

let usuarios = [];

let historialMensajes = [];

/* =========================================
   CONEXIÓN PRINCIPAL
========================================= */

io.on(
    "connection",
    (socket)=>{

        console.log(
            "Usuario conectado:",
            socket.id
        );

        /* =========================================
           RETO 3
           USUARIOS CONECTADOS
        ========================================= */

        usuarios.push(socket.id);

        io.emit(
            "usuarios",
            usuarios
        );



        /* =========================================
           RETO 6
           SALAS O CANALES
        ========================================= */

        socket.on(
            "joinRoom",
            (room)=>{

                socket.join(room);

                console.log(
                    `${socket.id}
                     unido a sala:
                     ${room}`
                );
            }
        );

        socket.on(
            "mensajeSala",
            (data)=>{

                io.to(
                    data.room
                ).emit(
                    "mensajeSala",
                    data
                );
            }
        );

        /* =========================================
           RETO 7
           INDICADOR ESCRIBIENDO
        ========================================= */

        socket.on(
            "escribiendo",
            (mensaje)=>{

                socket.broadcast.emit(
                    "escribiendo",
                    mensaje
                );
            }
        );

        socket.on(
            "mensajeEscritura",
            (data)=>{

                io.emit(
                    "mensajeEscritura",
                    data
                );
            }
        );

 

        /* =========================================
           DESCONEXIÓN
        ========================================= */

        socket.on(
            "disconnect",
            ()=>{

                console.log(
                    "Usuario desconectado:",
                    socket.id
                );

                /* RETO 3 */

                usuarios =
                    usuarios.filter(
                        user =>
                        user !== socket.id
                    );

                io.emit(
                    "usuarios",
                    usuarios
                );

                /* RETO 4 */

                io.emit(
                    "notificacion",
                    `Usuario desconectado:
                     ${socket.id}`
                );
            }
        );
    }
);

/* =========================================
   SERVIDOR
========================================= */

server.listen(
    PORT,
    ()=>{

        console.log(
            `Servidor ejecutándose en:
             http://localhost:${PORT}`
        );
    }
);