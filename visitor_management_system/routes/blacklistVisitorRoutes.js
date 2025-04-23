const express = require('express')
const {
    getBlacklistVisitor, createBlacklistVisitor

} = require("../controllers/blacklistVisitorController");

const router = express.Router()

// GET ALL RFID TOKEN LIST || GET
router.get('/getall', getBlacklistVisitor);



// CREATE RFID || POST
router.post('/create', createBlacklistVisitor);



module.exports = router