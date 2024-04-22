const bd = require("../../config/database/index.js");

const list = (idPerfil) => {
    return new Promise(async (resolve, reject) => {

        try {
            let query = `select  A.id_perfil_aplicacao_modulo AS "idPerfilAplicacaoModulo", 
            A.id_perfil AS "idPerfil", 
            B.ds_nome AS "nomePerfil", 
            A.id_aplicacao AS "idAplicacao", 
            C.ds_nome AS "nomeAplicacao",
            A.id_modulo AS "idModulo",
            D.ds_nome AS "nomeModulo"
        from tb_perfil_aplicacao_modulo A
            join tb_perfil B
                on A.id_perfil=B.id_perfil
            join tb_aplicacao C
                on A.id_aplicacao=C.id_aplicacao
            join tb_modulo D
                on A.id_modulo=D.id_modulo
        WHERE A.id_perfil=$1`

            await bd
                .query(query, [idPerfil])
                .then((result) => {

                    resolve(result.rows)
                })
                .catch((error) => {
                    throw new Error(error.message || error);

                });
        } catch (error) {

            reject(
                `Não foi possivel listar os dados de perfis! ${error}`
            );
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

                        id_perfil,

                        ds_nome AS "nomePerfil",

                        iif(fl_ativo = true, false, true) as "fl_bloqueado"

                    FROM tb_perfil A  

                        WHERE A.id_perfil = $1

                    ORDER BY  A.id_perfil`, [idPerfil])

                .then(async (r) => {

                    await bd.query("COMMIT");

                    resolve(r);

                })

                .catch((e) => {

                    throw new Error(
                        `Não foi possível buscar o perfil completo! Detalhamento: ${e.message}`
                    );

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

                .query(
                    `   delete from 
                                    tb_perfil
                        WHERE  id_perfil = $1`, [idPerfil])
                .then(async () => {

                    // Confirma a transação

                    await bd.query("COMMIT");

                    resolve(true);

                })

                .catch((e) => {
                    throw new Error(
                        `Ocorreu um erro ao excluir o perfil! Detalhamento: ${e.message}`

                    );

                });

        } catch (e) {

            await bd.query("ROLLBACK");

            reject(e);

        }

    });

};



const listUser = (idPerfilAplicacaoModulo) => {
    return new Promise(async (resolve, reject) => {

        try {
            let query = `select A.id_autorizacao AS "idAutorizacao",
                                A.id_perfil_aplicacao_modulo AS "idPerfilAplicacaoModulo",
                                A.id_acesso AS "idAcesso",
                                B.ds_nome AS "nomeUsuario",
                                B.ds_cpf_cnpj AS "documento"
                        from tb_autorizacao A 
                            join tb_acesso B
                                on A.id_acesso=B.id_acesso
                        WHERE id_perfil_aplicacao_modulo=$1
                        order by 1`

            await bd
                .query(query, [idPerfilAplicacaoModulo])
                .then((result) => {

                    resolve(result.rows)
                })
                .catch((error) => {
                    throw new Error(error.message || error);

                });
        } catch (error) {

            reject(
                `Não foi possivel listar os Usuários dos perfis! ${error}`
            );
        }
    });
};



module.exports = {
    list,
    add,
    del,
    upd,
    listUser
};