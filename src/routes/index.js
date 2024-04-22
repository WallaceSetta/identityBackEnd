const express = require("express");
const routes = express.Router();

const basicAuthMiddleware = require("../middlewares/basicAuthorization");

const usuariosRoute = require("./usuarios");
const perfilRoute = require("./perfil");
const perfilAplicacaoModuloRoute = require("./perfilAplicacaoModulo")
const perfilUsariosRoute = require('./perfilUsuario');
const menuRoute = require('./menu');
const menuPermissaoRoute = require('./menuPermissao');

// Middleware basic authorization
routes.use(basicAuthMiddleware);

routes.use(usuariosRoute);
routes.use(perfilRoute);
routes.use(perfilAplicacaoModuloRoute);
routes.use(perfilUsariosRoute);
routes.use(menuRoute);
routes.use(menuPermissaoRoute);

module.exports = routes;

