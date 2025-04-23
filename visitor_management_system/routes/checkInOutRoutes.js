const express = require('express')
const {
     getCheckInOut, getCheckInOutById, createCheckInOut, updateCheckInOut,
    deleteCheckInOut,

} = require("../controllers/checkInOutController");

const router = express.Router()

// GET ALL RFID TOKEN LIST || GET
router.get('/getall', getCheckInOut);

// GET RFID BY ID
router.get('/get/:checkin_id', getCheckInOutById);

// CREATE RFID || POST
router.post('/create', createCheckInOut );

// UPDATE RFID
router.put('/update/:checkin_id',updateCheckInOut);

// DELETE VISITOR || DELETE
router.delete('/delete/:checkin_id', deleteCheckInOut);


module.exports = router