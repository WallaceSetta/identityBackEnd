const express = require("express");
const auth = require("basic-auth");

require("dotenv").config();

module.exports = async (req, res, next) => {
  let user = auth(req);

  if (
    user === undefined ||
    user["name"] !== process.env.USUARIO ||
    user["pass"] !== process.env.SENHA
  ) {
    res.statusCode = 401;
    res.setHeader("WWW-Authenticate", 'Basic realm="Node"');
    res.end("Unauthorized");
  } else {
    next();
  }
};
