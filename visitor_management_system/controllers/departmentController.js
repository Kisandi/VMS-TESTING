const db = require("../config/db");

const getDepartment = async (req, res) => {
    try {
        const data = await db.query(`SELECT * FROM department`);
        if (!data){
            return res.status(404).send({
                success: false,
                message: 'No such department'
            })
        }
        res.status(200).send({
            success: true,
            message: 'Department successfully',
            totalDepartment: data[0].length,
            data: data[0],
        })
    }catch(err) {
        console.log(err)
        res.status(500).send({
            success: false,
            message: 'Error getting Department',
            err
        })
    }
};


// GET VISITOR BY ID
const getDepartmentById = async (req, res) => {
    try {
        const departmentid = req.params.department_id;
        // console.log("Visitor ID from params:", visitorId);
        if (!departmentid){
            return res.status(404).send({
                success: false,
                message: 'No such department'
            });
        }

        // const data = await db.query(' SELECT * FROM visitor WHERE id ='+visitorId)

        const data = await db.query('SELECT * FROM department WHERE department_id=?', [departmentid]);
        console.log("Query result:", data);
        if (!data || data.length === 0){
            return res.status(404).send({
                success: false,
                message: 'No such department'
            });
        }
        res.status(200).send({
            success: true,
            message: 'Department successfully',
            data: data[0],
        });
    }catch (err){
        console.log(err)
        res.status(500).send({
            success: false,
            message: 'Error getting department by id',
        });
    }
};

// CREATE DEPARTMENT
const createDepartment = async (req, res) => {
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
const updateDepartment = async (req, res) => {
    try{
        const departmentId = req.params.department_id;
        if(!departmentId){
            return res.status(404).send({
                success: false,
                message: 'No such department'
            })
        }
        const {department_name} = req.body
        const data = await db.query('UPDATE department SET department_name = ? WHERE department_id = ?', [department_name, departmentId])
        if (!data){
            return res.status(500).send({
                success: false,
                message: 'Error updating department',
            })
        }
        res.status(200).send({
            success: true,
            message: 'Department successfully',
        })
    }catch(err){
        console.log(err)
        res.status(500).send({
            success: false,
            message: 'Error updating department',
            err
        })
    }
}


// DELETE DEPARTMENT
const deleteDepartment = async (req, res) => {
    try{
        const departmentId = req.params.department_id;
        if(!departmentId){
            return res.status(400).send({
                success: false,
                message: 'No such department'
            })
        }
        await db.query('DELETE FROM department WHERE department_id=?', [departmentId])
        res.status(200).send({
            success: true,
            message: 'Department successfully',
        })
    }catch (err){
        console.log(err)
        res.status(500).send({
            success: false,
            message: 'Error deleting department',
            err
        })
    }
}

module.exports = {getDepartment, getDepartmentById, createDepartment, updateDepartment, deleteDepartment  };