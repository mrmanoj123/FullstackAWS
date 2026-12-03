const express = require('express')
const router = express.Router();
const controllerlayer = require("../Controllers/employeecontroller")
router.get('/', controllerlayer.getAllEmployee);
router.get('/:id', controllerlayer.employeebyid)

module.exports = router