const bd = require("../../config/database/index.js");

const list = () => {
    return new Promise(async (resolve, reject) => {
        try {
            let query = `SELECT
                                id_perfil AS "idPerfil",
                                ds_nome AS "nomePerfil",
                                case fl_ativo
                                    when true  then 'Ativo'
                                    when false then 'Bloqueado'  end  "status",
                                fl_ativo as "idStatus"
                            FROM tb_perfil A  
                        order by 2`;
            await bd
                .query(query)
                .then((result) => {
                    resolve(result.rows)
                })
                .catch((error) => { throw new Error(error.message || error); });
        } catch (error) {

            reject(`Não foi possivel listar os dados de perfis! ${error}`);
        }
    });
};

const add = (nomePerfil) => {
    return new Promise(async (resolve, reject) => {
        try {

            // Abre a transação
            await bd.query("BEGIN");

            await bd.query(`INSERT INTO tb_perfil(ds_nome,fl_ativo )
                                VALUES( $1, true )
                                RETURNING 
                                    id_perfil AS "idPerfil"`, [nomePerfil])

                .then(async (r) => {

                    // Busca todas as informações do novo PERFIL
                    const novoPerfil = await getPerfilIdPerfil(r.rows[0].idPerfil).catch((e) => { throw new Error(e.message); });

                    // Confirma a transação
                    await bd.query("COMMIT");

                    resolve(novoPerfil);
                })

                .catch((e) => {
                    throw new Error(`Ocorreu um erro ao incluir o perfil! Detalhamento: ${e.message}`);
                });
        } catch (e) {
            await bd.query("ROLLBACK");
            reject(e);
        }
    });
};

const upd = (idPerfil, nomePerfil) => {

    return new Promise(async (resolve, reject) => {


        try {
            await bd.query("BEGIN");

            await bd.query(`UPDATE tb_perfil SET ds_nome = $2 WHERE id_perfil = $1`, [idPerfil, nomePerfil])
                .then(async (r) => {

                    // Busca todas as informações do novo PERFIL
                    const novoPerfil = await getPerfilIdPerfil(idPerfil).catch((e) => { throw new Error(e.message); });

                    // Confirma a transação
                    await bd.query("COMMIT");

                    resolve(novoPerfil);

                })
                .catch((e) => {
                    throw new Error(`Ocorreu um erro ao alterar o perfil! Detalhamento: ${e.message}`);
                });

        } catch (e) {
            await bd.query("ROLLBACK");
            reject(e);
        }
    });
};


const getPerfilIdPerfil = (idPerfil) => {

    return new Promise(async (resolve, reject) => {

        try {

            await bd.query("BEGIN");

            await bd

                .query(`SELECT
                                id_perfil AS "idPerfil",
                                ds_nome AS "nomePerfil",
                                case fl_ativo
                                    when true  then 'Ativo'
                                    when false then 'Bloqueado'  end  "status",
                                fl_ativo as "idStatus"
                            FROM tb_perfil A  

                            WHERE A.id_perfil = $1

                        ORDER BY  A.id_perfil`, [idPerfil])

                .then(async (r) => {

                    await bd.query("COMMIT");
                    
                    resolve(r);

                })

                .catch((e) => {

                    throw new Error(`Não foi possível buscar o perfil completo! Detalhamento: ${e.message}`);

                });

        } catch (e) {

            await bd.query("ROLLBACK");

            reject(e);

        }

    });

};

const del = (idPerfil) => {

    return new Promise(async (resolve, reject) => {

        try {

            // Abre a transação

            await bd.query("BEGIN");

            await bd

                .query(`
                        DELETE

                        FROM

                            tb_perfil

                        WHERE  id_perfil = $1`, [idPerfil])

                .then(async () => {

                    // Confirma a transação

                    await bd.query("COMMIT");



                    resolve(true);

                })

                .catch((e) => {

                    throw new Error(`Ocorreu um erro ao excluir o perfil! Detalhamento: ${e.message}`);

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
};