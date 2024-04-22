const express = require("express");

const router = express.Router();

const menu = require("../../controllers/menu");

router

    .route("/v1/menu")
    .get(menu.list)
    .post(menu.add);

router

    .route("/v1/modulos")
    .get(menu.listModulos)

router

    .route("/v1/menu/:idMenu")
    .delete(menu.del)
    .put(menu.upd)

module.exports = router;