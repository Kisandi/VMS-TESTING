const express = require('express')
const {
    getVisitor,
    getVisitorById,
    createVisitor,
    updateVisitor,
    deleteVisitor,
} = require("../controllers/visitorController");

const router = express.Router()

// GET ALL VISITORS LIST || GET
router.get('/', getVisitor);

// GET VISITOR BY ID
router.get('/:visitor_id', getVisitorById);

// CREATE VISITOR || POST
router.post('/', createVisitor);

// UPDATE VISITOR
router.put('/:visitor_id',updateVisitor);

// DELETE VISITOR || DELETE
router.delete('/:visitor_id', deleteVisitor);


module.exports = router