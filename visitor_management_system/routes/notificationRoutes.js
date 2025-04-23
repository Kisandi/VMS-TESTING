const express = require('express')
const {
getNotification,
    getNotificationById, createNotification, updateNotification, deleteNotification,


} = require("../controllers/notificationController");

const router = express.Router()

// GET ALL RFID TOKEN LIST || GET
router.get('/getall', getNotification);

// GET RFID BY ID
router.get('/get/:token_id', getNotificationById);

// CREATE RFID || POST
router.post('/create', createNotification);

// UPDATE RFID
router.put('/update/:token_id',updateNotification);

// DELETE VISITOR || DELETE
router.delete('/delete/:token_id', deleteNotification);


module.exports = router