import express from 'express';
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import cors from 'cors';
import chatbotRoute from './routes/chatbot.route.js';  //routes
const app = express()
dotenv.config()
const port = process.env.PORT || 3000

//middleware
app.use(express.json()); //to parse json data in request body
app.use(cors()) //to allow cross-origin requests
//dattabase connection code
mongoose.connect(process.env.MONGO_URI)
.then(() => {
  console.log("connected to mongodb")
}).catch((err) => {
  console.log("error connecting to mongodb", err)
})

//defining routes
app.use("/bot/v1/",chatbotRoute)

app.listen(port, () => {
  console.log(`server is runing on port ${port}`)
})
