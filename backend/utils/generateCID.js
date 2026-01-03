const { nanoid } = require("nanoid");

module.exports = () => "CID-" + nanoid(8).toUpperCase();
