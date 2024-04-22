const express = require( "express" );

const router = express.Router();

const perfilController = require( "../../controllers/perfil" );

router

    .route( "/v1/perfil" )
    .get( perfilController.list)
    .post(perfilController.add);
    

router

    .route("/v1/perfil/:idPerfil")
    .delete(perfilController.del)
    .put(perfilController.upd)

module.exports = router;