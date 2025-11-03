const express= require("express")
const router = express.Router()
const user = require("../controller/user")
router.post("/",user.postData)
router.post("/login",user.postData2)
module.exports = router