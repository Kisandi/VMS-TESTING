const db = require("../config/db");


const getVisitor = async (req, res) => {
    try {
        const data = await db.query(`SELECT * FROM visitor`);
        if (!data){
            return res.status(404).send({
                success: false,
                message: 'No such visitor'
            })
        }
        res.status(200).send({
            success: true,
            message: 'Visitor successfully',
            totalVisitors: data[0].length,
            data: data[0],
        })
    }catch(err) {
        console.log(err)
        res.status(500).send({
            success: false,
            message: 'Error getting visitor',
            err
        })
    }
};

// GET VISITOR BY ID
const getVisitorById = async (req, res) => {
    try {
        const visitorid = req.params.visitor_id;
       // console.log("Visitor ID from params:", visitorId);
        if (!visitorid){
            return res.status(404).send({
                success: false,
                message: 'No such visitor'
            });
        }

   // const data = await db.query(' SELECT * FROM visitor WHERE id ='+visitorId)

    const data = await db.query('SELECT * FROM visitor WHERE visitor_id=?', [visitorid]);
        console.log("Query result:", data);
        if (!data || data.length === 0){
            return res.status(404).send({
                success: false,
                message: 'No such visitor'
            });
        }
        res.status(200).send({
            success: true,
            message: 'Visitor successfully',
            visitorDetails: data[0],
        });
    }catch (err){
        console.log(err)
        res.status(500).send({
            success: false,
            message: 'Error getting visitor by id',
        });
    }
};

// CREATE VISITOR
const createVisitor = async (req, res) => {
    try{
        const {visitor_id, first_name, last_name, id_type, nic, registered_date, email, contact_number, blacklist_status, token_id, user_id} = req.body
        if(!visitor_id || !first_name || !last_name || !id_type || !nic || !registered_date || !email || !contact_number || !blacklist_status || !token_id || !user_id){
          return res.status(500).send({
              success: false,
              message: 'Error creating visitor/para',
          })
        }

        const data = await db.query('INSERT INTO visitor (visitor_id, first_name, last_name, id_type, nic, registered_date, email, contact_number, blacklist_status, token_id, user_id) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',[visitor_id, first_name, last_name, id_type, nic, registered_date, email, contact_number, blacklist_status, token_id, user_id])
        if (!data){
            return res.status(400).send({
                success: false,
                message: 'Error creating visitor'
            })
        }
        res.status(201).send({
            success: true,
            message: 'Visitor successfully',
        })
    }catch (err){
        console.log(err)
        res.status(500).send({
            success: false,
            message: 'Error creating visitor',
            err
        })
    }
}

// UPDATE VISITOR
const updateVisitor = async (req, res) => {
    try{
        const visitorId = req.params.visitor_id;
        if(!visitorId){
            return res.status(404).send({
                success: false,
                message: 'No such visitor'
            })
        }
        const {visitor_id, first_name, last_name, id_type, nic, registered_date, email, contact_number, blacklist_status, token_id, user_id} = req.body
        const data = await db.query('UPDATE visitor SET first_name = ?, last_name = ?, id_type = ?, nic = ?, registered_date = ?, email = ?, contact_number = ?, blacklist_status = ?, token_id = ?, user_id = ? WHERE visitor_id = ?', [first_name, last_name, id_type, nic, registered_date, email, contact_number, blacklist_status, token_id, user_id, visitor_id])
        if (!data){
            return res.status(500).send({
                success: false,
                message: 'Error updating visitor',
            })
        }
        res.status(200).send({
            success: true,
            message: 'Visitor successfully',
        })
    }catch(err){
        console.log(err)
        res.status(500).send({
            success: false,
            message: 'Error updating visitor',
            err
        })
    }
}

// DELETE VISITOR
const deleteVisitor = async (req, res) => {
    try{
        const visitorId = req.params.visitor_id;
        if(!visitorId){
            return res.status(400).send({
                success: false,
                message: 'No such visitor'
            })
        }
        await db.query('DELETE FROM visitor WHERE visitor_id=?', [visitorId])
        res.status(200).send({
           success: true,
           message: 'Visitor successfully',
        })
    }catch (err){
        console.log(err)
        res.status(500).send({
            success: false,
            message: 'Error deleting visitor',
            err
        })
    }
}

module.exports = {getVisitor, getVisitorById, createVisitor, updateVisitor, deleteVisitor };