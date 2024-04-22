const model = require("../../models/usuarios");
const { tratarErro } = require("../../utils/erro/index.js")

const index = (req, res) => {
    return res.status(200).send({
        message: "Endpoint Usuarios está Funcionando!",
        error: false,
    });
};

const list = async(req, res) => {
    try {
        const { parametro } = req.body
        await model
            .list(parametro)
            .then((result) => {
                return res.status(200).send({
                    message: "",
                    error: false,
                    body: {
                        lista: result.rows,
                        numeroLinhas: result.rowCount,
                    },
                });
            })
            .catch((error) => {
                return res.status(400).send({
                    message: tratarErro(error),
                    error: true,
                });
            });
    } catch (error) {
        return res.status(500).send({
            message: tratarErro(error),
            error: true,
        });
    }
};


const update = async(req, res) => {

    const { id_acesso, ds_nome, ds_login, ds_email, ds_senha, fl_bloqueado } = req.body;

    try {

        await model.upd(id_acesso, ds_nome, ds_login, ds_email, ds_senha, fl_bloqueado)
            .then((result) => {
                return res.status(200).send({
                    message: "Alteração efetuada com sucesso",
                    error: false,
                    body: {
                        lista: [],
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

module.exports = {
    index,
    list,
    update,
};