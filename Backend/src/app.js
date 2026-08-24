const express = require("express")
const cookieParser = require("cookie-parser")
const cors = require("cors")

const app = express()


app.use(express.json())
app.use(cookieParser())
const allowedOrigins = process.env.FRONTEND_URL
  ? process.env.FRONTEND_URL.split(",")
  : ["http://localhost:5173"]

app.use(cors({
  origin: allowedOrigins,
  credentials: true,
}))

// require all the routes here
const authRouter = require("./routes/auth.routes")
const interviewRouter = require("./routes/interview.routes")
// use the routes here
app.use("/api/auth", authRouter)
app.use("/api/interview", interviewRouter)




module.exports = app