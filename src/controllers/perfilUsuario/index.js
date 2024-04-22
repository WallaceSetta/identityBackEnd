const model = require("../../models/perfilUsuario");


const index = (req, res) => {
    return res.status(200).send({
        message: "Endpoint perfil está Funcionando!",
        error: false,
    });
};

const add = async (req, res) => {

    try {

        const {idPerfilAplicacaoModulo} = req.body;

        const {idAcesso} = req.body;
        

        await model.add(idPerfilAplicacaoModulo,idAcesso)



            .then((r) => {

                return res.status(201).send({

                    error: false,

                    message: "Inclusão efetuada com sucesso",

                    body: {

                        lista: r.rows,

                        numeroLinhas: r.rowCount,

                    }

                });
            })

            .catch((e) => res.status(400).send({ error: true, message: e.message }));

    } catch (e) {

        return res.status(500).send({ error: true, message: e.message });

    }

};

const upd = async(req, res) => {

    const {nomePerfil } = req.body;
    

    const {idPerfil} = req.params;
    
    try {

        await model.upd(idPerfil, nomePerfil)
            .then((r) => {
                return res.status( 200 ).send( {

                    error: false,

                    message: "Alteração efetuada com sucesso",

                    body: {

                        lista: r.rows,

                        numeroLinhas: 0,

                    },

                } );
            })
            .catch((error) => {
                return res.status(400).send({
                    message: error,
                    error: true,
                });
            });
    } catch (error) {
        return res.status(500).send({
            message: error,
            error: true,

        });
    }
};






const list = async (req, res) => {

    try {

        await model.list()

            .then((r) => {

                return res.status(200).send({

                    error: false,

                    message: "",

                    body: {

                        lista: r,


                    },

                })

            })

            .catch((error) => res.status(400).send({ error: true, message: error }));

    } catch (error) {

        return res.status(500).send({ error: true, message: error });

    }




};


const del = async (req, res) => {

    try {

      const { idperfilusuario } = req.params;  
        
      await model.del( idperfilusuario) 

        .then(() => res.status(204).send())

        .catch((error) =>

          res.status(400).send({ error: true, message: error.message })

        );

    } catch (e) {

      return res.status(500).send({ error: true, message: e.message });

    }

  };

module.exports = {
    index,
    list,
    add,
    del,
    upd,
};