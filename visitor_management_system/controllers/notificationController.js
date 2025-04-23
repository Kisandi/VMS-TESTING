const db = require("../config/db");

const getNotification = async (req, res) => {
    try {
        const data = await db.query(`SELECT * FROM notification`);
        if (!data){
            return res.status(404).send({
                success: false,
                message: 'No such notification'
            })
        }
        res.status(200).send({
            success: true,
            message: 'Notification successfully',
            totalNotification: data[0].length,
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


// GET VISITOR BY ID
const getNotificationById = async (req, res) => {
    try {
        const notificationid = req.params.notification_id;
        // console.log("Visitor ID from params:", visitorId);
        if (!notificationid){
            return res.status(404).send({
                success: false,
                message: 'No such notification'
            });
        }

        // const data = await db.query(' SELECT * FROM visitor WHERE id ='+visitorId)

        const data = await db.query('SELECT * FROM notification WHERE notification_id=?', [notificationid]);
        console.log("Query result:", data);
        if (!data || data.length === 0){
            return res.status(404).send({
                success: false,
                message: 'No such notification'
            });
        }
        res.status(200).send({
            success: true,
            message: 'Notification successfully',
            data: data[0],
        });
    }catch (err){
        console.log(err)
        res.status(500).send({
            success: false,
            message: 'Error getting notification by id',
        });
    }
};

// CREATE DEPARTMENT
const createNotification = async (req, res) => {
    try{
        const {notification_id, notification_type, content, timestamp, user_id, checkin_id, token_id, visitor_id} = req.body
        if(!notification_id || !notification_type || !content || !timestamp || user_id || !checkin_id || !token_id || !visitor_id){
            return res.status(500).send({
                success: false,
                message: 'Error creating notification',
            })
        }

        const data = await db.query('INSERT INTO notification (notification_id, notification_type, content, timestamp, user_id, checkin_id, token_id, visitor_id) VALUES (?, ?, ?, ?, ?, ?, ?)',[notification_id, notification_type, content, timestamp, user_id, checkin_id, token_id, visitor_id])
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
            message: 'Error creating notification',
            err
        })
    }
}

// UPDATE DEPARTMENT
const updateNotification = async (req, res) => {
    try{
        const notificationId = req.params.notification_id;
        if(!notificationId){
            return res.status(404).send({
                success: false,
                message: 'No such notification'
            })
        }
        const {notification_type, content, timestamp, user_id, checkin_id, token_id, visitor_id} = req.body
        const data = await db.query('UPDATE notification SET notification_type = ? , content = ?, timestamp = ?, user_id = ?, checkin_id = ?, token_id = ?, visitor_id = ? WHERE notification_id = ?', [notification_type, content, timestamp, user_id, checkin_id, token_id, visitor_id, notificationId])
        if (!data){
            return res.status(500).send({
                success: false,
                message: 'Error updating notification',
            })
        }
        res.status(200).send({
            success: true,
            message: 'Notification successfully',
        })
    }catch(err){
        console.log(err)
        res.status(500).send({
            success: false,
            message: 'Error updating notification',
            err
        })
    }
}


// DELETE DEPARTMENT
const deleteNotification = async (req, res) => {
    try{
        const notificationId = req.params.notification_id;
        if(!notificationId){
            return res.status(400).send({
                success: false,
                message: 'No such notification'
            })
        }
        await db.query('DELETE FROM notification WHERE notification_id=?', [notificationId])
        res.status(200).send({
            success: true,
            message: 'Notification successfully',
        })
    }catch (err){
        console.log(err)
        res.status(500).send({
            success: false,
            message: 'Error deleting notification',
            err
        })
    }
}

module.exports = {getNotification, getNotificationById, createNotification, updateNotification, deleteNotification  };