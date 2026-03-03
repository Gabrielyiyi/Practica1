// Filename - index.js

const express = require("express");
const app = express();

// Configuramos EJS como motor de plantillas
app.set("view engine", "ejs");

// Una sola ruta para la página principal ("/")
app.get("/", (_req, res) => {
  // Definimos los datos que le vamos a pasar a la vista
  let data = {
    name: "Akashdeep",
    hobbies: ["playing football", "playing chess", "cycling"],
  };

  // Renderizamos el archivo "home.ejs" que debe estar dentro de la carpeta "views"
  // y le inyectamos la variable "data"
  res.render("home", { data: data });
});

// Arrancamos el servidor
app.listen(8080, function () {
  console.log("Servidor escuchando en el puerto 8080");
});
