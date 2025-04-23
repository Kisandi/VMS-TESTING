const express = require('express')
const {
     getRfid,
     getRfidById,
     createRfid, updateRfid, deleteRfid,

} = require("../controllers/rfidTokenController");

const router = express.Router()

// GET ALL RFID TOKEN LIST || GET
router.get('/getall', getRfid);

// GET RFID BY ID
router.get('/get/:token_id', getRfidById);

// CREATE RFID || POST
router.post('/create', createRfid );

// UPDATE RFID
router.put('/update/:token_id',updateRfid);

// DELETE VISITOR || DELETE
router.delete('/delete/:token_id', deleteRfid);


module.exports = router