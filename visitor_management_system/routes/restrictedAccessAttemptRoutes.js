const express = require('express')
const {
    getRestrictedAttempts,
    getAttemptById,
    createAttempt

} = require("../controllers/restrictedAccessAttemptController");

const router = express.Router()

// GET ALL RFID TOKEN LIST || GET
router.get('/getall', getRestrictedAttempts);

// GET RFID BY ID
router.get('/get/:attempt_id', getAttemptById);

// CREATE RFID || POST
router.post('/create', createAttempt );




module.exports = router