import express from "express"
import dotenv from "dotenv"
import cors from "cors"

import connectDB from "./db/db.js"

import authRouter from "./routes/authRoutes.js"
import postRouter from "./routes/PostRoutes.js"
import likeRouter from "./routes/likeRoutes.js"
import profileRouter from "./routes/profileRoutes.js"
import commentRouter from "./routes/commentRoutes.js"

dotenv.config()

let app = express()
let port = process.env.PORT || 5000

// middleware
app.use(express.json())
app.use(cors({
  origin: "*",
  methods: ["GET", "POST", "PUT", "DELETE"]
}))

// DB connect
connectDB()

// test route
app.get("/", (req, res) => {
  res.json("API is running 🚀")
})

// routes (structured)
app.use("/auth", authRouter)
app.use("/post", postRouter)
app.use("/like", likeRouter)
app.use("/profile", profileRouter)
app.use("/comment", commentRouter)

// error handler
app.use((err, req, res, next) => {
  console.log(err)
  res.status(500).json({
    success: false,
    message: "Internal Server Error"
  })
})

// server start
app.listen(port, () => {
  console.log(`Server running on port ${port}`)
})