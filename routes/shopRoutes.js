const express = require("express")
 
const {getMyShop,getShopByCity,createEditShop } = require("../controllers/shopControllers.js")
const isAuth = require("../middlewares/isAuth.js")
const upload = require("../middlewares/multer.js")



const shopRouter = express.Router()

shopRouter.post("/create-edit",isAuth,upload.single("image"),createEditShop)
shopRouter.get("/get-my",isAuth,getMyShop)
shopRouter.get("/get-by-city/:city",isAuth,getShopByCity)
module.exports = shopRouter