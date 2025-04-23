const db = require("../config/db");

const getCheckInOut = async (req, res) => {
    try {
        const data = await db.query(`SELECT * FROM checkin_checkout`);
        if (!data){
            return res.status(404).send({
                success: false,
                message: 'No such checkin'
            })
        }
        res.status(200).send({
            success: true,
            message: 'checkin successfully',
            totalCheckin: data[0].length,
            data: data[0],
        })
    }catch(err) {
        console.log(err)
        res.status(500).send({
            success: false,
            message: 'Error getting checkin',
            err
        })
    }
};


// GET VISITOR BY ID
const getCheckInOutById = async (req, res) => {
    try {
        const checkinId = req.params.checkin_id;
        // console.log("Visitor ID from params:", visitorId);
        if (!checkinId){
            return res.status(404).send({
                success: false,
                message: 'No such checkin'
            });
        }

        // const data = await db.query(' SELECT * FROM visitor WHERE id ='+visitorId)

        const data = await db.query('SELECT * FROM checkin_checkout WHERE checkin_id=?', [checkinId]);
        console.log("Query result:", data);
        if (!data || data.length === 0){
            return res.status(404).send({
                success: false,
                message: 'No such checkin'
            });
        }
        res.status(200).send({
            success: true,
            message: 'checkin successfully',
            data: data[0],
        });
    }catch (err){
        console.log(err)
        res.status(500).send({
            success: false,
            message: 'Error getting checkin by id',
        });
    }
};

// CREATE DEPARTMENT
const createCheckInOut = async (req, res) => {
    try{
        const {checkin_id, checkin_time, checkout_time, token_id, visitor_id } = req.body
        if(!checkin_id || !checkin_time || !checkout_time || !token_id || !visitor_id){
            return res.status(500).send({
                success: false,
                message: 'Error creating checkin',
            })
        }

        const data = await db.query('INSERT INTO checkin_checkout (checkin_id, checkin_time, checkout_time, token_id, visitor_id ) VALUES (?, ?, ?, ?, ?)',[checkin_id, checkin_time, checkout_time, token_id, visitor_id ])
        if (!data){
            return res.status(400).send({
                success: false,
                message: 'Error creating checkin',
            })
        }
        res.status(201).send({
            success: true,
            message: 'Checkin successfully',
        })
    }catch (err){
        console.log(err)
        res.status(500).send({
            success: false,
            message: 'Error creating checkin',
            err
        })
    }
}

// UPDATE DEPARTMENT
const updateCheckInOut = async (req, res) => {
    try{
        const checkinId = req.params.checkin_id;
        if(!checkinId){
            return res.status(404).send({
                success: false,
                message: 'No such checkin'
            })
        }
        const {checkin_time, checkout_time, token_id, visitor_id} = req.body
        const data = await db.query('UPDATE checkin_checkout SET checkin_time = ?, checkout_time = ?, token_id = ?, visior_id =? WHERE checkin_id = ?', [checkin_time, checkout_time, token_id, visitor_id, checkinId])
        if (!data){
            return res.status(500).send({
                success: false,
                message: 'Error updating checkin',
            })
        }
        res.status(200).send({
            success: true,
            message: 'Checkin successfully',
        })
    }catch(err){
        console.log(err)
        res.status(500).send({
            success: false,
            message: 'Error updating checkin',
            err
        })
    }
}


// DELETE DEPARTMENT
const deleteCheckInOut= async (req, res) => {
    try{
        const checkinId = req.params.checkin_id;
        if(!checkinId){
            return res.status(400).send({
                success: false,
                message: 'No such checkin'
            })
        }
        await db.query('DELETE FROM checkin_checkout WHERE check_in=?', [checkinId])
        res.status(200).send({
            success: true,
            message: 'checkin successfully',
        })
    }catch (err){
        console.log(err)
        res.status(500).send({
            success: false,
            message: 'Error deleting checkin',
            err
        })
    }
}

module.exports = {getCheckInOut, getCheckInOutById, createCheckInOut, updateCheckInOut, deleteCheckInOut  };