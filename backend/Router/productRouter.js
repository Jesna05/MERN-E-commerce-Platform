let express = require("express")
let router = express.Router()

const product = require("../Controllers/ProductController")

router.post("/addproduct", product.addProduct)
router.get("/products", product.getProducts)
router.get("/:slug", product.getProductBySlug)

router.put("/update/:id",product.updateProduct)

router.delete("/delete/:id",  product.deleteProduct)
module.exports = router