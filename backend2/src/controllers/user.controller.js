import status from 'http-status'
import { User } from '../models/user.model.js'
import { hash } from "bcrypt"
import bcrypt from 'bcrypt'
import crypto from 'crypto'

const register = async (req, res) => {
    try {
        const { name, username, password } = req.body
        const existingUser = await User.findOne({ username })
        if (existingUser) {
            return res.status(status.FOUND).json({ "message": "User already Exists" })
        }
        const hashedPassword = await bcrypt.hash(password, 10)
        const newUser = new User({
            name: name,
            username: username,
            password: hashedPassword
        })
        await newUser.save()
        return res.status(status.CREATED).json({ "message": "user registered" })

    } catch (error) {
        return res.status(500).json({ "message": "registeration failure",error:error.message })
    }
}

const login = async (req, res) => {
    try {
        const { username, password } = req.body
        if (!username || !password) {
            return res.status(400).json({ message: "Please provide all details" })
        }
        const user = await User.findOne({ username })
        if (!user) {
            return res.status(status.NOT_FOUND).json({ message: "User not found" })
        }
        if (bcrypt.compare(password, user.password)) {
            let token = crypto.randomBytes(20).toString("hex")
            user.token = token
            await user.save()
            return res.status(status.OK).json({message:"logged in",token:token})
        }
    } catch (error) {
        return res.status(500).json({ "message": "login failure",error:error.message })
    }
}

export { register,login }