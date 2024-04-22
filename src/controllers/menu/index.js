const model = require("../../models/menu");


const index = (req, res) => {
    return res.status(200).send({
        message: "Endpoint menu está Funcionando!",
        error: false,
    });
};

const add = async (req, res) => {

    try {

        const { idModulo, dsMetodo, dsNome, dsPath, nrOrdem } = req.body;

        const dados = { idModulo, dsMetodo, dsNome, dsPath, nrOrdem }

        await model.add(dados)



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

    const { idMenu } = req.params;

    const { idModulo, dsMetodo, dsNome, dsPath, nrOrdem } = req.body;

    const dados = { idModulo, dsMetodo, dsNome, dsPath, nrOrdem }


    try {

        await model.upd(idMenu, dados)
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

const listModulos = async (req, res) => {

    try {

        await model.listModulos()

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

        const { idMenu } = req.params;

        await model.del(idMenu)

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
    listModulos
};