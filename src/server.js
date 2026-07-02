const express = require("express");
const app = express();
const PORT = 3000;
app.use(express.json());
const mysql = require("mysql2");
const conexion = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "123456789",
    database: "tiendavive"
});

conexion.connect((error)=>{
    if(error){
    console.log(error);
    return;
}

console.log("Base de datos conectada");
});

app.get("/", (req,res)=>{
    res.send("API funcionando");
});
app.get("/usuarios",(req,res)=>{
    const sql="SELECT * FROM usuarios";
    conexion.query(sql,(error,resultado)=>{
        if(error){
    return res.json(error);
}
res.json(resultado);
});
});


app.post("/usuarios", (req, res) => {

    const {
        nombre,
        email,
        contraseña,
        direccion,
        telefono,
        estado
    } = req.body;

    const sql = `
        INSERT INTO usuarios
        (nombre, email, contraseña, direccion, telefono, fecha_registro, estado)
        VALUES (?, ?, ?, ?, ?, NOW(), ?)
    `;

    conexion.query(
        sql,
        [nombre, email, contraseña, direccion, telefono, estado],
        (error, resultado) => {

            if (error) {
                return res.status(500).json(error);
            }

            res.json({
                mensaje: "Usuario creado correctamente",
                id_usuario: resultado.insertId
            });

        }
    );

});


app.put("/usuarios/:id", (req, res) => {

    const id = req.params.id;
const {
        nombre,
        email,
        contraseña,
        direccion,
        telefono,
        estado
    } = req.body;

    const sql = `
        UPDATE usuarios
        SET
            nombre=?,
            email=?,
            contraseña=?,
            direccion=?,
            telefono=?,
            estado=?
        WHERE id_usuario=?
    `;
conexion.query(
        sql,
        [nombre, email, contraseña, direccion, telefono, estado, id],
        (error, resultado) => {

            if (error) {
                return res.status(500).json(error);
            }

            res.json({
                mensaje: "Usuario actualizado correctamente"
            });

        }
    );

});

app.delete("/usuarios/:id", (req, res) => {

    const id = req.params.id;

    const sql = "DELETE FROM usuarios WHERE id_usuario=?";

    conexion.query(sql, [id], (error, resultado) => {

        if (error) {
            return res.status(500).json(error);
        }

        res.json({
            mensaje: "Usuario eliminado correctamente"
        });

    });

});



app.listen(PORT,()=>{
    console.log(`Servidor ejecutándose en http://localhost:${PORT}`);
    });
