const express = require("express");
const router = express.Router();

const authEndpoint = require("../../middlewares/auths");

router.use(authEndpoint);

module.exports = router;
