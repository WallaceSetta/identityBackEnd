const tratarErro = (error) => {
  let mensagem = ''
  if (error.message === undefined) {
    mensagem = error
  } else {
    mensagem = error.message
  }
  return mensagem
};

module.exports = {
  tratarErro
};
