const db = require("../config/db");

const getRestrictedAttempts = async (req, res) => {
    try {
        const data = await db.query(`SELECT * FROM restricted_access_attempt`);
        if (!data){
            return res.status(404).send({
                success: false,
                message: 'No such attempt',
            })
        }
        res.status(200).send({
            success: true,
            message: 'Attempt successfully',
            totalAttempt: data[0].length,
            data: data[0],
        })
    }catch(err) {
        console.log(err)
        res.status(500).send({
            success: false,
            message: 'Error getting Attempt',
            err
        })
    }
};


// GET VISITOR BY ID
const getAttemptById = async (req, res) => {
    try {
        const attemptid = req.params.attempt_id;
        // console.log("Visitor ID from params:", visitorId);
        if (!attemptid){
            return res.status(404).send({
                success: false,
                message: 'No such attempt',
            });
        }

        // const data = await db.query(' SELECT * FROM visitor WHERE id ='+visitorId)

        const data = await db.query('SELECT * FROM restricted_access_attempt WHERE attempt_id=?', [attemptid]);
        console.log("Query result:", data);
        if (!data || data.length === 0){
            return res.status(404).send({
                success: false,
                message: 'No such attempt',
            });
        }
        res.status(200).send({
            success: true,
            message: 'attempt successfully',
            data: data[0],
        });
    }catch (err){
        console.log(err)
        res.status(500).send({
            success: false,
            message: 'Error getting attempt by id',
        });
    }
};

// CREATE DEPARTMENT
const createAttempt = async (req, res) => {
    try{
        const {attempt_id, timestamp, access_point, status} = req.body
        if(!attempt_id || !timestamp || !access_point || !access_point || !status){
            return res.status(500).send({
                success: false,
                message: 'Error creating access_attempt',
            })
        }

        const data = await db.query('INSERT INTO restricted_access_attempt (attempt_id, timestamp, access_point, status) VALUES (?, ?, ?, ?)',[attempt_id, timestamp, access_point, status])
        if (!data){
            return res.status(400).send({
                success: false,
                message: 'Error creating attempt',
            })
        }
        res.status(201).send({
            success: true,
            message: 'Attempt successfully',
        })
    }catch (err){
        console.log(err)
        res.status(500).send({
            success: false,
            message: 'Error creating attempt',
            err
        })
    }
}



module.exports = {getRestrictedAttempts, getAttemptById, createAttempt};