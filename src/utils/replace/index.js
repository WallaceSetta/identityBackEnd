const retirarCampos = (campo) => {
  return campo
    .replace(/\./gi, "")
    .replace(/-/gi, "")
    .replace(/\//gi, "")
    .replace(/\(/gi, "")
    .replace(/\)/gi, "")
    .replace(/\ /gi, "");
};

const replaceAll = (campo, str1, str2, ignore) =>
{

    const valor = campo.replace(new RegExp(str1.replace(/([\/\,\!\\\^\$\{\}\[\]\(\)\.\*\+\?\|\<\>\-\&])/g,"\\$&"),(ignore?"gi":"g")),(typeof(str2)=="string")?str2.replace(/\$/g,"$$$$"):str2);
    return valor
} 

module.exports = {
  retirarCampos,
  replaceAll,
};
