const express = require( "express" );

const router = express.Router();

const perfilUsuarioController = require( "../../controllers/perfilUsuario" );

router

    .route( "/v1/perfilusuario/incluir" )
    .get( perfilUsuarioController.list)
    .post(perfilUsuarioController.add);
    
    router

    .route( "/v1/perfilusuario/:idperfilusuario")
    .delete(perfilUsuarioController.del)

module.exports = router;