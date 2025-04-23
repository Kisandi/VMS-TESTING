const db = require("../config/db");

const getAppointment = async (req, res) => {
    try {
        const data = await db.query(`SELECT * FROM appointment`);
        if (!data){
            return res.status(404).send({
                success: false,
                message: 'No such appointment'
            })
        }
        res.status(200).send({
            success: true,
            message: 'Appointment successfully',
            totalAppointment: data[0].length,
            data: data[0],
        })
    }catch(err) {
        console.log(err)
        res.status(500).send({
            success: false,
            message: 'Error getting Appointment',
            err
        })
    }
};


// GET VISITOR BY ID
const getAppointmentById = async (req, res) => {
    try {
        const appointmentid = req.params.appointment_id;
        // console.log("Visitor ID from params:", visitorId);
        if (!appointmentid){
            return res.status(404).send({
                success: false,
                message: 'No such appointment'
            });
        }

        // const data = await db.query(' SELECT * FROM visitor WHERE id ='+visitorId)

        const data = await db.query('SELECT * FROM appointment WHERE appointment_id=?', [appointmentid]);
        console.log("Query result:", data);
        if (!data || data.length === 0){
            return res.status(404).send({
                success: false,
                message: 'No such appointment'
            });
        }
        res.status(200).send({
            success: true,
            message: 'Appointment successfully',
            data: data[0],
        });
    }catch (err){
        console.log(err)
        res.status(500).send({
            success: false,
            message: 'Error getting appointment by id',
        });
    }
};

// CREATE DEPARTMENT
const createAppointment = async (req, res) => {
    try{
        const {appointment_id, created_at, requested_date_time, purpose, duration, approval_status, visitor_id} = req.body
        if(!appointment_id || !created_at || !requested_date_time || !purpose || !duration  || !approval_status || !visitor_id){
            return res.status(500).send({
                success: false,
                message: 'Error creating appointment',
            })
        }

        const data = await db.query('INSERT INTO appointment (appointment_id, created_at, requested_date_time, purpose, duration, approval_status, visitor_id) VALUES (?, ?, ?, ?, ?, ?, ?)',[appointment_id, created_at, requested_date_time, purpose, duration, approval_status, visitor_id])
        if (!data){
            return res.status(400).send({
                success: false,
                message: 'Error creating appointment',
            })
        }
        res.status(201).send({
            success: true,
            message: 'Appointment successfully',
        })
    }catch (err){
        console.log(err)
        res.status(500).send({
            success: false,
            message: 'Error creating appointment',
            err
        })
    }
}

// UPDATE DEPARTMENT
const updateAppointment = async (req, res) => {
    try{
        const appointmentId = req.params.appointment_id;
        if(!appointmentId){
            return res.status(404).send({
                success: false,
                message: 'No such department'
            })
        }
        const {created_at, requested_date_time, purpose, duration, approval_status, visitor_id} = req.body
        const data = await db.query('UPDATE appointment_id SET created_at = ?, requested_date_time = ?, purpose, duration = ?, approval_status = ?, visitor_id = ? WHERE appointment_id = ?', [created_at, requested_date_time, purpose, duration, approval_status, visitor_id, appointmentId])
        if (!data){
            return res.status(500).send({
                success: false,
                message: 'Error updating appointment',
            })
        }
        res.status(200).send({
            success: true,
            message: 'Appointment successfully',
        })
    }catch(err){
        console.log(err)
        res.status(500).send({
            success: false,
            message: 'Error updating appointment',
            err
        })
    }
}


// DELETE DEPARTMENT
const deleteAppointment = async (req, res) => {
    try{
        const appointmentId = req.params.appointment_id;
        if(!appointmentId){
            return res.status(400).send({
                success: false,
                message: 'No such appointment'
            })
        }
        await db.query('DELETE FROM appointment WHERE appointment_id=?', [departmentId])
        res.status(200).send({
            success: true,
            message: 'Appointment successfully',
        })
    }catch (err){
        console.log(err)
        res.status(500).send({
            success: false,
            message: 'Error deleting appointment',
            err
        })
    }
}

module.exports = {getAppointment, getAppointmentById,  createAppointment, updateAppointment, deleteAppointment  };