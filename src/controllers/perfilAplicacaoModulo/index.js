const model = require("../../models/perfilAplicacaoModulo");


const index = (req, res) => {
    return res.status(200).send({
        message: "Endpoint perfilUsuario está Funcionando!",
        error: false,
    });
};

const add = async (req, res) => {

    try {

        const { nomeperfilUsuario } = req.body;



        await model.add(nomeperfilUsuario)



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

const upd = async (req, res) => {

    const { nomeperfilUsuario } = req.body;


    const { idperfilUsuario } = req.params;

    try {

        await model.upd(idperfilUsuario, nomeperfilUsuario)
            .then((r) => {
                return res.status(200).send({

                    error: false,

                    message: "Alteração efetuada com sucesso",

                    body: {

                        lista: r.rows,

                        numeroLinhas: 0,

                    },

                });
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

        const { idPerfil } = req.params;




        await model.list(idPerfil)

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


const listUser = async (req, res) => {

    try {

        const { idPerfilAplicacaoModulo } = req.params;
        

        await model.listUser(idPerfilAplicacaoModulo)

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

        const { idperfilUsuario } = req.params;

        await model.del(idperfilUsuario)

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
    listUser
};