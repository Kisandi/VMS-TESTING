const db = require("../config/db");

const getVisitorRestriction = async (req, res) => {
    try {
        const data = await db.query(`SELECT * FROM visitorrestriction`);
        if (!data){
            return res.status(404).send({
                success: false,
                message: 'No such visitor restriction found.'
            })
        }
        res.status(200).send({
            success: true,
            message: 'Visitor restriction successfully',
            totalDepartment: data[0].length,
            data: data[0],
        })
    }catch(err) {
        console.log(err)
        res.status(500).send({
            success: false,
            message: 'Error getting visitor restriction failed',
            err
        })
    }
};




// CREATE DEPARTMENT
const createVisitorRestriction = async (req, res) => {
    try{
        const {visitor_id, token_id, restricted_attempt_id} = req.body
        if(!visitor_id || !token_id || !restricted_attempt_id){
            return res.status(500).send({
                success: false,
                message: 'Error creating restricted attempt',
            })
        }

        const data = await db.query('INSERT INTO visitorrestriction (visitor_id, token_id, restricted_attempt_id) VALUES (?, ?, ?)',[visitor_id, token_id, restricted_attempt_id])
        if (!data){
            return res.status(400).send({
                success: false,
                message: 'Error creating visitor restriction failed',
            })
        }
        res.status(201).send({
            success: true,
            message: 'Visitor restriction successfully',
        })
    }catch (err){
        console.log(err)
        res.status(500).send({
            success: false,
            message: 'Error creating visitor restriction failed',
            err
        })
    }
}



module.exports = {getVisitorRestriction, createVisitorRestriction  };