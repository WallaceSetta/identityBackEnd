const express = require("express");

const router = express.Router();

const usuariosController = require("../../controllers/usuarios");

router.get("/v1/usuario", usuariosController.list);

router.put("/v1/usuario/:idusuario", usuariosController.update);

module.exports = router;