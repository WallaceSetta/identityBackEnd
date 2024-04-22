const express = require( "express" );

const router = express.Router();

const perfilUsuarioController = require( "../../controllers/perfilAplicacaoModulo" );

router
    .route( "/v1/perfil/:idPerfil/perfilaplicacaomodulo" )
    .get( perfilUsuarioController.list)
    .post(perfilUsuarioController.add);
    
router 
    .route("/v1/perfil/:idPerfil/perfilaplicacaomodulo/:idPerfilAplicacaoModulo/usuario")
    .get(perfilUsuarioController.listUser)
    



module.exports = router;