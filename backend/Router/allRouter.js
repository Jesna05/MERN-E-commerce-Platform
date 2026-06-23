

let express = require("express")
let router = express.Router()

const data = require("../Controllers/UserController")

router.post("/register",data.register)
router.post("/login",data.login)
router.put("/update/:email",data.updateProfile)
router.get("/allusers", data.getAllUsers)

module.exports = router