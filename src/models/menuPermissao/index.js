const bd = require("../../config/database/index.js");

const list = (idMenu) => {
    return new Promise(async (resolve, reject) => {
        try {
            let query = `select A.id_permissao as "idPermissao",
                                A.id_menu as "idMenu",
                                A.id_perfil_aplicacao_modulo as "idPerfilAplicacaoModulo",
                                C.id_modulo as "idModulo",
                                C.ds_nome as "modulo",
                                D.id_perfil as "idPerfil",
                                D.ds_nome as "perfil",
                                concat(C.id_modulo ::text, ' - ' ::text, D.ds_nome ::text,' - '::text, C.ds_nome ::text, ' '::text) as "perfilAplicacaoSelecionado"

                                from tb_permissao A
                              
                               left join tb_perfil_aplicacao_modulo B
                               on A.id_perfil_aplicacao_modulo = B.id_perfil_aplicacao_modulo
                              
                               left join tb_modulo C 
                               on B.id_modulo = C.id_modulo
                              
                               left join tb_perfil D
                               on B.id_perfil = D.id_perfil
          
                                 where id_menu = $1
                        order by 1 desc`;
            await bd
                .query(query, [idMenu])
                .then((result) => {
                    resolve(result.rows)
                })
                .catch((error) => { throw new Error(error.message || error); });
        } catch (error) {

            reject(`Não foi possivel listar os registros dos menus! ${error}`);
        }
    });
};

const listPerfilAplicacao = (idModulo) => {

    return new Promise(async (resolve, reject) => {
        try {
            let query = `select A.id_perfil_aplicacao_modulo as "idPerfilAplicacaoModulo",
	                            A.id_perfil as "idPerfil", 
	                            A.id_aplicacao as "idAplicacao",
	                            A.id_modulo as "idModulo",
	                            B.ds_nome as "aplicacao",
	                            C.ds_nome as "perfil",
	                            D.ds_nome as "modulo",
                                concat(A.id_modulo ::text, ' - ' ::text, C.ds_nome ::text,' - '::text, D.ds_nome ::text, ' '::text) as "perfilAplicacaoSelecionado"
                              
	                            from tb_perfil_aplicacao_modulo A
                              
	                            join tb_aplicacao B
	                            on A.id_aplicacao = B.id_aplicacao
                              
	                            join tb_perfil C
	                            on A.id_perfil = C.id_perfil
                              
	                            join tb_modulo D
	                            on A.id_modulo = D.id_modulo

                                where A.id_modulo = $1
                              
	                            order by 1 desc`;
            await bd
                .query(query, [idModulo])
                .then((result) => {
                    resolve(result.rows)
                })
                .catch((error) => { throw new Error(error.message || error); });
        } catch (error) {
            reject(`Não foi possivel listar os registros! ${error}`);
        }
    });
};

const add = (idMenu, idPerfilAplicacaoModulo) => {


    return new Promise(async (resolve, reject) => {
        try {

            await bd.query("BEGIN");

            await bd.query(`INSERT INTO tb_permissao (id_menu, id_perfil_aplicacao_modulo, fl_permite, nr_dias)
                                VALUES( $1, $2, $3, $4)
                                RETURNING 
                                    id_menu AS "idMenu"`, [idMenu, idPerfilAplicacaoModulo, true, 0])

                .then(async (r) => {
                    const novaPermissao = await getPermissao(r.rows[0].idMenu).catch((e) => { throw new Error(e.message); });

                    await bd.query("COMMIT");

                    resolve(novaPermissao);
                })

                .catch((e) => {
                    throw new Error(`Ocorreu um erro ao incluir a permissão! Detalhamento: ${e.message}`);
                });
        } catch (e) {
            await bd.query("ROLLBACK");
            reject(e);
        }
    });
};

const getPermissao = (idMenu) => {
    return new Promise(async (resolve, reject) => {

        try {

            await bd.query("BEGIN");

            await bd

                .query(`select  A.id_permissao as "idPermissao",
                                A.id_menu as "idMenu",
                                A.id_perfil_aplicacao_modulo as "idPerfilAplicacaoModulo",
                                C.id_modulo as "idModulo",
                                C.ds_nome as "modulo",
                                D.id_perfil as "idPerfil",
                                D.ds_nome as "perfil",
                                concat(C.id_modulo ::text, ' - ' ::text, D.ds_nome ::text,' - '::text, C.ds_nome ::text, ' '::text) as "perfilAplicacaoSelecionado"

                                from tb_permissao A
                              
                               left join tb_perfil_aplicacao_modulo B
                               on A.id_perfil_aplicacao_modulo = B.id_perfil_aplicacao_modulo
                              
                               left join tb_modulo C 
                               on B.id_modulo = C.id_modulo
                              
                               left join tb_perfil D
                               on B.id_perfil = D.id_perfil
          
                                 where id_menu = $1

                        order by 1 desc`, [idMenu])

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

const del = (idPermissao) => {

    return new Promise(async (resolve, reject) => {

        try {

            await bd.query("BEGIN");

            await bd

                .query(`
                        DELETE 
                                FROM tb_permissao

                                       WHERE  id_permissao = $1`, [idPermissao])

                .then(async () => {
                    await bd.query("COMMIT");
                    resolve(true);
                })

                .catch((e) => {

                    throw new Error(`Ocorreu um erro ao excluir a permissão! Detalhamento: ${e.message}`);

                });

        } catch (e) {

            await bd.query("ROLLBACK");
            reject(e);

        }
    });

};


module.exports = {
    list,
    listPerfilAplicacao,
    add,
    del,
};