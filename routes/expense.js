const express= require("express")
const router = express.Router()
const expense = require("../controller/expense")
router.post("/",expense.post_data)

router.get("/",expense.get_data)
router.delete("/users/:id",expense.delete_data)

module.exports = router