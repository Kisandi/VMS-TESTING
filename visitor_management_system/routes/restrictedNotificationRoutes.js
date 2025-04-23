const express = require('express')
const {
    getRestrictedNotification, createRestrictedNotification,

} = require("../controllers/restrictedNotificationController");

const router = express.Router()

// GET ALL RFID TOKEN LIST || GET
router.get('/getall', getRestrictedNotification);



// CREATE RFID || POST
router.post('/create', createRestrictedNotification);



module.exports = router