import express  from "express"
import cors from 'cors'
import { connectDB } from "./config/db.js"
import userRouter from "./routes/userRoute.js"
import serviceRouter from "./routes/serviceRoute.js"
import 'dotenv/config'
import cartRouter from "./routes/cartRoute.js"
import bookedserviceRouter from "./routes/bookedserviceRoute.js"
import employeeRouter from "./routes/employeeRoute.js"
import feedbackRoute from './routes/feedbackRoute.js'
import chatbotRoute from './routes/chatbotRoute.js';;

// app config
const app = express()
const port = process.env.PORT || 4000;


// middlewares
app.use(express.json())
app.use(cors())

// db connection
connectDB()

// api endpoints
app.use("/api/user", userRouter)
app.use("/api/employee", employeeRouter)
app.use("/api/service", serviceRouter)
app.use("/images",express.static('uploads'))
app.use("/api/cart", cartRouter)
app.use("/api/bookedservice",bookedserviceRouter)
app.use('/api/feedback', feedbackRoute);
app.use('/api', chatbotRoute);

app.get("/", (req, res) => {
    res.send("API Working")
  });

app.listen(port, () => console.log(`Server started on http://localhost:${port}`))