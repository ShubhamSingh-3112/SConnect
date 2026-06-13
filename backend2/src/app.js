import express from 'express'
import mongoose from 'mongoose'
import cors from 'cors'
import { createServer } from 'node:http'
import { Server } from 'socket.io'
import { connectToSocket } from './controllers/socketManager.js'
import userRoutes from './routes/user.routes.js'

const app = express()
const server = createServer(app)
const io = connectToSocket(server)

app.use(cors())
app.use(express.json({limit:"40kb"}))
app.use(express.urlencoded({limit:"40kb",extended:true}))
app.set("port",(process.env.PORT||8000))

app.use('/api/v1/users',userRoutes)

const start = async()=>{
    mongoose.connect("mongodb+srv://127003248_db_user:8wVgsDFkieKIBGB8@cluster0.hjpl8gr.mongodb.net/")
    .then(()=>{
        console.log("DB connected..")
    })
    .catch((err)=>{
        console.log(err)
    })
    app.listen(app.get("port"),()=>{
        console.log(`Listening on port ${app.get("port")} http://localhost:${app.get("port")}`)
    })
}
start()