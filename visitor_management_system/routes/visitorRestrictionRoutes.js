const express = require('express')
const {
   getVisitorRestriction, createVisitorRestriction,

} = require("../controllers/visitorRestrictionController");

const router = express.Router()

// GET ALL RFID TOKEN LIST || GET
router.get('/getall', getVisitorRestriction);



// CREATE RFID || POST
router.post('/create', createVisitorRestriction );




module.exports = router