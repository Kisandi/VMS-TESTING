const db = require("../config/db");

const getRestrictedNotification = async (req, res) => {
    try {
        const data = await db.query(`SELECT * FROM restrictednotification`);
        if (!data){
            return res.status(404).send({
                success: false,
                message: 'No such restrictednotification',
            })
        }
        res.status(200).send({
            success: true,
            message: 'restricted notification successfully',
            totalDepartment: data[0].length,
            data: data[0],
        })
    }catch(err) {
        console.log(err)
        res.status(500).send({
            success: false,
            message: 'Error getting Notification',
            err
        })
    }
};


// CREATE DEPARTMENT
const createRestrictedNotification = async (req, res) => {
    try{
        const {notification_id, restricted_attempt_id} = req.body
        if(!notification_id || !restricted_attempt_id){
            return res.status(500).send({
                success: false,
                message: 'Error creating notification',
            })
        }

        const data = await db.query('INSERT INTO restrictednotification (notification_id, restricted_attempt_id) VALUES (?, ?)',[notification_id, restricted_attempt_id])
        if (!data){
            return res.status(400).send({
                success: false,
                message: 'Error creating notification',
            })
        }
        res.status(201).send({
            success: true,
            message: 'Notification successfully',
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






module.exports = {getRestrictedNotification, createRestrictedNotification };