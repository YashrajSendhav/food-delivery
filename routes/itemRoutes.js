const express = require("express")
const isAuth = require("../middlewares/isAuth.js")
const {editItem,addItem,getItemById, deleteItem, getItemByCity, getItemsByShop, searchItems, rating} = require("../controllers/itemControllers.js")
const upload = require("../middlewares/multer.js")



const itemRouter = express.Router()

itemRouter.post("/add-item",isAuth,upload.single("image"),addItem)
itemRouter.post("/edit-item/:itemId",isAuth,upload.single("image"),editItem)
itemRouter.get("/add-by-id/:itemId",isAuth,getItemById)
itemRouter.get("/delete",isAuth,deleteItem)
itemRouter.get("/get-by-city/:city",isAuth,getItemByCity)
itemRouter.get("/get-by-shop/:shopId",isAuth,getItemsByShop)
itemRouter.get("/search-items",isAuth,searchItems)
itemRouter.post("/rating",isAuth,rating)
module.exports = itemRouter