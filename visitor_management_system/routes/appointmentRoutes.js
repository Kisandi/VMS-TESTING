const express = require('express')
const {
    getAppointment,
    getAppointmentById,
    createAppointment,
    updateAppointment,
    deleteAppointment,

} = require("../controllers/appointmentController");

const router = express.Router()

// GET ALL RFID TOKEN LIST || GET
router.get('/getall', getAppointment);

// GET RFID BY ID
router.get('/get/:appointment_id', getAppointmentById);

// CREATE RFID || POST
router.post('/create', createAppointment );

// UPDATE RFID
router.put('/update/:appointment_id',updateAppointment);

// DELETE VISITOR || DELETE
router.delete('/delete/:appointment_id', deleteAppointment);


module.exports = router