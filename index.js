const express = require("express");
const dotenv = require("dotenv");
dotenv.config()
const connectDb  = require("./config/db.js");
const cookieParser = require("cookie-parser");
const authRouter = require("./routes/authRoutes.js");
const userRouter = require("./routes/userRoutes.js")
const cors = require("cors");
const shopRouter = require("./routes/shopRoutes.js");
const itemRouter = require("./routes/itemRoutes.js");
const orderRouter = require("./routes/orderRoutes.js");
const http = require("http");
const { Server } = require("socket.io");
const socketHandler = require("socket.io")

const app = express()
const server = http.createServer(app)

const io = new Server(server,{
    cors:{
    origin:"http://localhost:5173",
    credentials:true,
    methods:['POST','GET']
}
})

app.set("io",io)


const port = process.env.PORT || 5000
app.use(cors({
    origin:"http://localhost:5173",
    credentials:true
}))
app.use(express.json())
app.use(cookieParser())
app.use("/api/auth",authRouter)
app.use("/api/user",userRouter)
app.use("/api/shop",shopRouter)
app.use("/api/item",itemRouter)
app.use("/api/order",orderRouter)

socketHandler(io)
server.listen(port,()=>{
    connectDb()
    console.log(`server started at ${port}`)
})