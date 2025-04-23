const db = require("../config/db");

const getBlacklist = async (req, res) => {
    try {
        const data = await db.query(`SELECT * FROM blacklist`);
        if (!data){
            return res.status(404).send({
                success: false,
                message: 'No such blacklist found'
            })
        }
        res.status(200).send({
            success: true,
            message: 'Blacklist successfully',
            totalBlacklist: data[0].length,
            data: data[0],
        })
    }catch(err) {
        console.log(err)
        res.status(500).send({
            success: false,
            message: 'Error getting Blacklist',
            err
        })
    }
};


// GET VISITOR BY ID
const getBlacklistById = async (req, res) => {
    try {
        const blacklistid = req.params.blacklist_id;
        // console.log("Visitor ID from params:", visitorId);
        if (!blacklistid){
            return res.status(404).send({
                success: false,
                message: 'No such blacklist found'
            });
        }

        // const data = await db.query(' SELECT * FROM visitor WHERE id ='+visitorId)

        const data = await db.query('SELECT * FROM blacklist WHERE blacklist_id=?', [blacklistid]);
        console.log("Query result:", data);
        if (!data || data.length === 0){
            return res.status(404).send({
                success: false,
                message: 'No such blacklist found'
            });
        }
        res.status(200).send({
            success: true,
            message: 'Blacklist successfully',
            data: data[0],
        });
    }catch (err){
        console.log(err)
        res.status(500).send({
            success: false,
            message: 'Error getting blacklist by id',
        });
    }
};

// CREATE DEPARTMENT
const createBlacklist = async (req, res) => {
    try{
        const {blacklist_id, blocked_at, blocked_by_user_id, reason} = req.body
        if(!blacklist_id || !blocked_at || !blocked_by_user_id || !reason){
            return res.status(500).send({
                success: false,
                message: 'Error creating blacklist',
            })
        }

        const data = await db.query('INSERT INTO blacklist (blacklist_id, blocked_at, blocked_by_user_id, reason) VALUES (?, ?, ?, ?, ?)',[blacklist_id, blocked_at, blocked_by_user_id, reason])
        if (!data){
            return res.status(400).send({
                success: false,
                message: 'Error creating blacklist',
            })
        }
        res.status(201).send({
            success: true,
            message: 'Blacklist successfully',
        })
    }catch (err){
        console.log(err)
        res.status(500).send({
            success: false,
            message: 'Error creating blacklist',
            err
        })
    }
}

// UPDATE DEPARTMENT
const updateBlacklist = async (req, res) => {
    try{
        const blacklistId = req.params.blacklist_id;
        if(!blacklistId){
            return res.status(404).send({
                success: false,
                message: 'No such blacklist found'
            })
        }
        const {blocked_at, blocked_by_user_id, reason} = req.body
        const data = await db.query('UPDATE blacklist SET blocked_at = ?, blocked_by_user_id = ?, reason = ? WHERE blacklist_id = ?', [blocked_at, blocked_by_user_id, reason, blacklistId])
        if (!data){
            return res.status(500).send({
                success: false,
                message: 'Error updating blacklist',
            })
        }
        res.status(200).send({
            success: true,
            message: 'Blacklist successfully',
        })
    }catch(err){
        console.log(err)
        res.status(500).send({
            success: false,
            message: 'Error updating blacklist',
            err
        })
    }
}


// DELETE DEPARTMENT
const deleteBlacklist = async (req, res) => {
    try{
        const blacklistId = req.params.blacklist_id;
        if(!blacklistId){
            return res.status(400).send({
                success: false,
                message: 'No such blacklist found'
            })
        }
        await db.query('DELETE FROM blacklist WHERE blacklist_id=?', [blacklistId])
        res.status(200).send({
            success: true,
            message: 'Blacklist successfully',
        })
    }catch (err){
        console.log(err)
        res.status(500).send({
            success: false,
            message: 'Error deleting blacklist',
            err
        })
    }
}

module.exports = {getBlacklist, getBlacklistById, createBlacklist, updateBlacklist, deleteBlacklist };