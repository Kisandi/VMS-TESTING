const express = require('express')
const {
    getDepartment,
    getDepartmentById,
    createDepartment ,
    updateDepartment,
    deleteDepartment,
} = require("../controllers/departmentController");

const router = express.Router()

// GET ALL DEPARTMENT LIST || GET
router.get('/getall', getDepartment);

// GET DEPARTMENT BY ID
router.get('/get/:department_id', getDepartmentById);

// CREATE DEPARTMENT || POST
router.post('/create', createDepartment );

// UPDATE DEPARTMENT
router.put('/update/:department_id',updateDepartment);

// DELETE VISITOR || DELETE
router.delete('/delete/:department_id', deleteDepartment);


module.exports = router