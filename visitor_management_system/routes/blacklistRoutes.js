const express = require('express')
const {
     getBlacklist, getBlacklistById, createBlacklist, updateBlacklist,
    deleteBlacklist,

} = require("../controllers/blacklistController");

const router = express.Router()

// GET ALL RFID TOKEN LIST || GET
router.get('/getall', getBlacklist);

// GET RFID BY ID
router.get('/get/:blacklist_id', getBlacklistById);

// CREATE RFID || POST
router.post('/create', createBlacklist);

// UPDATE RFID
router.put('/update/:blacklist_id',updateBlacklist);

// DELETE VISITOR || DELETE
router.delete('/delete/:blacklist_id', deleteBlacklist);


module.exports = router