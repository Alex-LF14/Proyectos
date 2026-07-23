const express = require("express");
const app = express();

// Convierte datos de formulario (URL encoded) a objetos de JS
app.use(express.urlencoded({ extended: true }));

// Middleware de registro
app.use((req, res, next) => {
    console.log("=================================");
    console.log("FECHA:  ", new Date().toDateString());
    console.log("METODO: ", req.method);
    console.log("RUTA:   ", req.url);
    console.log("=================================");
    next();
});

app.get("/", (req, res) => {
    res.send(`
    <!DOCTYPE html>
    <html lang="es">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>FORMULARIO ESTUDIANTES</title>
        <style>
            body {
                padding: 10px;
                text-align: center;
                font-family: Cambria, Cochin, Georgia, Times, 'Times New Roman', serif;
                margin: 20px;
            }

            .nombre, .correo, .edad {
                border-radius: 20px;
                padding: 5px 10px;
            }
        </style>
    </head>
    <body>
        <h1 class="titulo">FORMULARIO</h1>
        <form action="/Registrar" method="post">
            <label>Nombre Completo:</label><br><br>
            <input class="nombre" type="text" placeholder="Carlos, Luis, etc." name="nombre"><br><br>

            <label>Correo Electrónico:</label><br><br>
            <input class="correo" type="email" placeholder="usuario@gmail.com" name="correo"><br><br>

            <label>Edad:</label><br><br>
            <input class="edad" type="number" name="edad"><br><br>

            <label>Carrera:</label><br><br>
            <select name="carrera">
                <option>Desarrollo Software</option>
                <option>Ingeniería Sistemas</option>
                <option>Administración</option>
                <option>Diseño Gráfico</option>
            </select>

            <label>Ciclo:</label>
            <select name="ciclo">
                <option>I</option>
                <option>II</option>
                <option>III</option>
                <option>IV</option>
            </select><br><br>

            <input type="submit" value="Registrar">
        </form>
    </body>
    </html>
    `);
});

app.post("/Registrar", (req, res) => {
    let { nombre, correo, edad, carrera, ciclo } = req.body;

    nombre = nombre ? nombre.trim() : "";
    correo = correo ? correo.trim() : "";
    edad = edad ? edad.trim() : "";
    carrera = carrera ? carrera.trim() : "";
    ciclo = ciclo ? ciclo.trim() : "";

    console.log("Datos recibidos:", req.body);

    if (!nombre || !correo || !edad || !carrera || !ciclo) {
        return res.send(`
            <h2>¡Todos los campos son obligatorios!</h2>
            <a href="/">Volver</a>
        `);
    }

    const expresionCorreo = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!expresionCorreo.test(correo)) {
        return res.send(`
            <h2>¡El Correo Electrónico no es válido!</h2>
            <a href="/">Volver</a>
        `);
    }

    if (Number(edad) < 18) {
        return res.send(`
            <h2>¡El estudiante debe ser mayor de edad!</h2>
            <a href="/">Volver</a>
        `);
    }

    res.send(`
    <!DOCTYPE html>
    <html lang="es">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>REGISTRO EXITOSO</title>
        <style>
            body {
                padding: 10px;
                text-align: center;
                font-family: Cambria, Cochin, Georgia, Times, 'Times New Roman', serif;
                margin: 20px;
            }
        </style>
    </head>
    <body>
        <h1>Registro Exitoso</h1>
        <hr>
        <p><strong>Nombre : </strong> ${nombre}</p>
        <p><strong>Correo : </strong> ${correo}</p>
        <p><strong>Edad : </strong> ${edad}</p>
        <p><strong>Carrera : </strong> ${carrera}</p>
        <p><strong>Ciclo : </strong> ${ciclo}</p>
        <br>
        <a href="/">Registrar Otro Estudiante</a>
    </body>
    </html>
    `);
});

app.listen(3000, () => {
    console.log("==========================================");
    console.log("|   --- SERVIDOR EXPRESS OPERATIVO ---   |");
    console.log("==========================================");
    console.log("RUTA PRINCIPAL : http://localhost:3000\n");
});