const bd = require("../../config/database/index.js");

const list = () => {
    return new Promise(async(resolve, reject) => {
        try {
            let query = `SELECT id_acesso,
            fl_bloqueado,
            ds_nome,
            ds_cpf_cnpj,
            ds_login,
            ds_email,
            qt_tentativa_acesso,
            to_char( dt_ultimo_acesso, 'DD/MM/YYYY') AS "dt_ultimo_acesso"
        FROM tb_acesso
    ORDER BY 7`;
            await bd
                .query(query)
                .then((result) => resolve(result))
                .catch((error) => {
                    throw new Error(error.message || error);
                });
        } catch (error) {
            reject(
                `Não foi possivel listar os dados de usuarios! ${error.message}`
            );
        }
    });
};

const upd = (id_acesso, ds_nome, ds_login, ds_email, ds_senha, fl_bloqueado) => {

    return new Promise(async(resolve, reject) => {


        try {


            await bd.query(`UPDATE tb_acesso SET ds_nome = $1, ds_login = $2, ds_email = $3, ds_senha = $4, fl_bloqueado = $5 WHERE id_acesso = $6`, [ds_nome, ds_login, ds_email, ds_senha,fl_bloqueado, id_acesso,])
                .then((result) => {
                    resolve(result)
                })
                .catch((error) => {
                    throw new Error(error.message || error);
                });

        } catch (error) {
            reject(
                `Não foi possivel realizar a alteração do Usuario! ${error.message}`
            );
        }
    });
};



module.exports = {
    list,
    upd
};