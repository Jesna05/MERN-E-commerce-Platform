const express = require("express")  //require fn is same as import in react,here imported using installed name
const app = express()
let PORT = 3005

const cors = require("cors")
app.use(cors())
app.use(express.json())

const db = require("./Config/database")
const userRoute = require("./Router/allRouter")
const productRoute = require("./Router/productRouter")
app.use("/user", userRoute)
app.use("/product", productRoute)

app.listen(PORT, () => {
    console.log("Server Running")
})