const express = require("express");

const router = express.Router();

const menuPermissao = require("../../controllers/menuPermissao");

router

    .route("/v1/menu/:idMenu/menuPermissao")
    .get(menuPermissao.list)
    .post(menuPermissao.add);

router

    .route("/v1/perfilAplicacao/:idModulo")
    .get(menuPermissao.listPerfilAplicacao)

router

    .route("/v1/menuPermissao/:idPermissao")
    .delete(menuPermissao.del)

module.exports = router;