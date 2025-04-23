const db = require("../config/db");

const getRfid = async (req, res) => {
    try {
        const data = await db.query(`SELECT * FROM rfid_token`);
        if (!data){
            return res.status(404).send({
                success: false,
                message: 'No such rfid token found'
            })
        }
        res.status(200).send({
            success: true,
            message: 'Rfid Token successfully',
            totalDepartment: data[0].length,
            data: data[0],
        })
    }catch(err) {
        console.log(err)
        res.status(500).send({
            success: false,
            message: 'Error getting rfid Token',
            err
        })
    }
};


// GET RFID TOKEN BY ID
const getRfidById = async (req, res) => {
    try {
        const tokenid = req.params.token_id;
        // console.log("Visitor ID from params:", visitorId);
        if (!tokenid){
            return res.status(404).send({
                success: false,
                message: 'No such RFID token found'
            });
        }

        // const data = await db.query(' SELECT * FROM visitor WHERE id ='+visitorId)

        const data = await db.query('SELECT * FROM rfid_token WHERE token_id=?', [tokenid]);
        console.log("Query result:", data);
        if (!data || data.length === 0){
            return res.status(404).send({
                success: false,
                message: 'No such rfid token found'
            });
        }
        res.status(200).send({
            success: true,
            message: 'RFID successfully',
            data: data[0],
        });
    }catch (err){
        console.log(err)
        res.status(500).send({
            success: false,
            message: 'Error getting RFID by id',
        });
    }
};


// CREATE DEPARTMENT
const createRfid = async (req, res) => {
    try{
        const {department_id, department_name} = req.body
        if(!department_id || !department_name){
            return res.status(500).send({
                success: false,
                message: 'Error creating department',
            })
        }

        const data = await db.query('INSERT INTO department (department_id, department_name) VALUES (?, ?)',[department_id, department_name])
        if (!data){
            return res.status(400).send({
                success: false,
                message: 'Error creating department',
            })
        }
        res.status(201).send({
            success: true,
            message: 'Department successfully',
        })
    }catch (err){
        console.log(err)
        res.status(500).send({
            success: false,
            message: 'Error creating department',
            err
        })
    }
}


// UPDATE DEPARTMENT
const updateRfid = async (req, res) => {
    try{
        const rfidId = req.params.token_id;
        if(!rfidId){
            return res.status(404).send({
                success: false,
                message: 'No such Rfid'
            })
        }
        const {department_name} = req.body
        const data = await db.query('UPDATE rfid_token SET issued_at = ?, expired_at = ?, status = ?, attempt_id = ?, visitor_id = ?, user_id = ? WHERE token_id = ?', [issued_at, expired_at, status, attempt_id, visitor_id, user_id, rfidId])
        if (!data){
            return res.status(500).send({
                success: false,
                message: 'Error updating rfid',
            })
        }
        res.status(200).send({
            success: true,
            message: 'Rfid successfully',
        })
    }catch(err){
        console.log(err)
        res.status(500).send({
            success: false,
            message: 'Error updating rfid',
            err
        })
    }
}


// DELETE DEPARTMENT
const deleteRfid = async (req, res) => {
    try{
        const rfidId = req.params.token_id;
        if(!rfidId){
            return res.status(400).send({
                success: false,
                message: 'No such department'
            })
        }
        await db.query('DELETE FROM rfid_token WHERE token_id=?', [rfidId])
        res.status(200).send({
            success: true,
            message: 'Rfid successfully',
        })
    }catch (err){
        console.log(err)
        res.status(500).send({
            success: false,
            message: 'Error deleting Rfid',
            err
        })
    }
}



module.exports = {getRfid, getRfidById, createRfid, updateRfid, deleteRfid};