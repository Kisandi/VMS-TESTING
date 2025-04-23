const db = require("../config/db");

const getBlacklistVisitor = async (req, res) => {
    try {
        const data = await db.query(`SELECT * FROM blacklistvisitor`);
        if (!data){
            return res.status(404).send({
                success: false,
                message: 'No such blacklist visitor',
            })
        }
        res.status(200).send({
            success: true,
            message: 'visitor blacklist successfully',
            totalBlacklistVisitor: data[0].length,
            data: data[0],
        })
    }catch(err) {
        console.log(err)
        res.status(500).send({
            success: false,
            message: 'Error getting blacklist visitor',
            err
        })
    }
};


// CREATE DEPARTMENT
const createBlacklistVisitor = async (req, res) => {
    try{
        const {blacklist_id, visitor_id} = req.body
        if(!blacklist_id || !visitor_id){
            return res.status(500).send({
                success: false,
                message: 'Error creating blacklist',
            })
        }

        const data = await db.query('INSERT INTO blacklistvisitor (blacklist_id, visitor_id) VALUES (?, ?)',[blacklist_id, visitor_id])
        if (!data){
            return res.status(400).send({
                success: false,
                message: 'Error creating blacklist visitor',
            })
        }
        res.status(201).send({
            success: true,
            message: 'Blacklist visitor successfully',
        })
    }catch (err){
        console.log(err)
        res.status(500).send({
            success: false,
            message: 'Error creating visitor blacklist',
            err
        })
    }
}






module.exports = {getBlacklistVisitor, createBlacklistVisitor };