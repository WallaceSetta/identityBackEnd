const bd = require("../../config/database/index.js");

const list = () => {
    return new Promise(async (resolve, reject) => {
        try {
            let query = `SELECT
                                A.id_menu AS "idMenu",
                                B.id_modulo AS "idModulo",
                                B.ds_nome AS "modulo",
                                A.ds_nome AS "dsNome",
                                A.ds_path AS "dsPath",
                                A.ds_metodo AS "dsMetodo",
                                concat(B.id_modulo ::text, ' - ' ::text, B.ds_nome ::text) as "nomeModulo"
                               
                            FROM tb_menu A

                            join tb_modulo B
                            on A.id_modulo = B.id_modulo

                            WHERE ds_metodo is not null
                            
                        order by 1`;
            await bd
                .query(query)
                .then((result) => {
                    resolve(result.rows)
                })
                .catch((error) => { throw new Error(error.message || error); });
        } catch (error) {

            reject(`Não foi possivel listar os registros dos menus! ${error}`);
        }
    });
};



const listModulos = () => {
    return new Promise(async (resolve, reject) => {
        try {
            let query = `SELECT
                            A.id_modulo AS "idModulo",
                            A.id_aplicacao AS "idAplicacao",
                            A.id_modulo_tipo AS "id_modulo_tipo",
                            concat(A.id_modulo ::text, ' - ' ::text, A.ds_nome ::text) as "nomeModulo"
                        FROM tb_modulo A
                        WHERE A.id_modulo_tipo = 2
                        ORDER BY 4 ASC`;
            await bd
                .query(query)
                .then((result) => {
                    resolve(result.rows)
                })
                .catch((error) => { throw new Error(error.message || error); });
        } catch (error) {

            reject(`Não foi possivel listar os registros dos modulos! ${error}`);
        }
    });
};

const add = (dados) => {


    return new Promise(async (resolve, reject) => {
        try {

            await bd.query("BEGIN");

            await bd.query(`INSERT INTO tb_menu (id_modulo, ds_nome, ds_path, ds_metodo, nr_ordem )
                                VALUES( $1, $2, $3, $4, $5)
                                RETURNING 
                                    id_menu AS "idMenu"`, [dados.idModulo, dados.dsNome, dados.dsPath, dados.dsMetodo, 0])

                .then(async (r) => {

                    const novoMenu = await getMenu(r.rows[0].idMenu).catch((e) => { throw new Error(e.message); });

                    await bd.query("COMMIT");

                    resolve(novoMenu);
                })

                .catch((e) => {
                    throw new Error(`Ocorreu um erro ao incluir o menu! Detalhamento: ${e.message}`);
                });
        } catch (e) {
            await bd.query("ROLLBACK");
            reject(e);
        }
    });
};

const upd = (idMenu, dados) => {

    return new Promise(async (resolve, reject) => {


        try {
            await bd.query("BEGIN");

            await bd.query(`UPDATE tb_menu SET
                                              id_modulo = $2,                    
                                              ds_nome = $3,
                                              ds_path = $4,
                                              ds_metodo = $5
                                   
                            WHERE id_menu = $1`, [idMenu, dados.idModulo, dados.dsNome, dados.dsPath, dados.dsMetodo])

                .then(async (r) => {

                    // Busca todas as informações do Menu
                    const novoMenu = await getMenu(idMenu).catch((e) => { throw new Error(e.message); });

                    // Confirma a transação
                    await bd.query("COMMIT");

                    resolve(novoMenu);

                })
                .catch((e) => {
                    throw new Error(`Ocorreu um erro ao alterar o menu! Detalhamento: ${e.message}`);
                });

        } catch (e) {
            await bd.query("ROLLBACK");
            reject(e);
        }
    });
};


const getMenu = (idMenu) => {
    return new Promise(async (resolve, reject) => {

        try {

            await bd.query("BEGIN");

            await bd

                .query(`SELECT
                                A.id_menu AS "idMenu",
                                A.id_modulo AS "idModulo",
                                B.ds_nome AS "modulo",
                                A.ds_nome AS "dsNome",
                                A.ds_path AS "dsPath",
                                A.ds_metodo AS "dsMetodo"
                               
                                FROM tb_menu A

                                left join tb_modulo B
                                ON A.id_modulo = B.id_modulo

                                WHERE ds_metodo is not null
                                and A.id_menu = $1
                        order by A.id_menu`, [idMenu])

                .then(async (r) => {
                    await bd.query("COMMIT");

                    resolve(r);

                })

                .catch((e) => {

                    throw new Error(`Não foi possível buscar os novos registros! Detalhamento: ${e.message}`);

                });

        } catch (e) {

            await bd.query("ROLLBACK");

            reject(e);

        }

    });

};

const del = (idMenu) => {

    return new Promise(async (resolve, reject) => {

        try {

            await bd.query("BEGIN");

            await bd

                .query(`
                        DELETE 
                                FROM tb_menu

                                       WHERE  id_menu = $1`, [idMenu])

                .then(async () => {
                    await bd.query("COMMIT");
                    resolve(true);
                })

                .catch((e) => {

                    throw new Error(`Ocorreu um erro ao excluir o menu! Detalhamento: ${e.message}`);

                });

        } catch (e) {

            await bd.query("ROLLBACK");
            reject(e);

        }
    });

};


module.exports = {
    list,
    add,
    del,
    upd,
    listModulos
};