const bd = require("../../config/database/index.js");

const list = () => {
    return new Promise(async (resolve, reject) => {
        try {
            let query = `SELECT ds_nome AS "nomePerfilIncluir",
                                id_acesso AS "idNomePerfilIncluir",
                                ds_cpf_cnpj as "documento"
                                
                            FROM tb_acesso 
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

const add = (idPerfilAplicacaoModulo, idAcesso) => {
    return new Promise(async (resolve, reject) => {
        try {

            // Abre a transação
            await bd.query("BEGIN");

            await bd.query(`INSERT INTO tb_autorizacao
            (id_perfil_aplicacao_modulo,id_acesso) 
            VALUES ( $1, $2) RETURNING  id_autorizacao AS "idAutorizacao"`, [idPerfilAplicacaoModulo, idAcesso])


                .then(async (r) => {
                  

                    // Busca todas as informações do novo PERFIL
                    const novaAutorizacao = await getIdAutorizacao(r.rows[0].idAutorizacao).catch((e) => { throw new Error(e.message); });

                    // Confirma a transação
                    await bd.query("COMMIT");

                    resolve(novaAutorizacao);
                })

                .catch((e) => {
                    
                    throw new Error(`Ocorreu um erro ao incluir a autorização! Detalhamento: ${e.message}`);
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
                    const novoPerfil = await getIdAutorizacao(idPerfil).catch((e) => { throw new Error(e.message); });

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


const getIdAutorizacao = (idAutorizacao) => {

    return new Promise(async (resolve, reject) => {

        try {

            await bd.query("BEGIN");

            await bd

                .query(`select  A.id_autorizacao AS "idAutorizacao",
                                A.id_perfil_aplicacao_modulo AS "idPerfilAplicacaoModulo",
                                A.id_acesso AS "idAcesso",
                                B.ds_nome AS "nomeUsuario",
                                B.ds_cpf_cnpj AS "documento"
                        from tb_autorizacao A 
                            join tb_acesso B
                                on A.id_acesso=B.id_acesso
                        WHERE id_autorizacao=$1
                        order by 1`, [idAutorizacao])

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

const del = (idAutorizacao) => {

    return new Promise(async (resolve, reject) => {

        try {

            // Abre a transação

            await bd.query("BEGIN");

            await bd

                .query(`
                        DELETE

                        FROM

                            tb_autorizacao

                        WHERE  id_autorizacao = $1`, [idAutorizacao])

                .then(async () => {

                    // Confirma a transação

                    await bd.query("COMMIT");



                    resolve(true);

                })

                .catch((e) => {

                    throw new Error(`Ocorreu um erro ao excluir o usuário! Detalhamento: ${e.message}`);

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