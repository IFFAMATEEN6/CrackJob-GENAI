const userModel =  require("../models/user.model")
const bcrypt = require("bcryptjs")
const jwt = require("jsonwebtoken")
const blacklistModel = require("../models/blacklist.model")

// In production (frontend and backend on different domains), cookies need
// sameSite: "none" + secure: true or the browser won't send them cross-site.
// Locally (same-site http://localhost), the default "lax" + non-secure works.
const cookieOptions = process.env.NODE_ENV === "production"
    ? { httpOnly: true, secure: true, sameSite: "none" }
    : { httpOnly: true }


/** 
 * @name registerUserController
 * @description Register a new user, expects name, email, and password in the request body. Returns a success message upon successful registration.
 * @access Public
 */
async function registerUserController(req, res) {


    const { name, email, password } = req.body
    const normalizedName = String(name || "").trim()
    const normalizedEmail = String(email || "").trim().toLowerCase()

    if (!normalizedName || !normalizedEmail || !password) {
        return res.status(400).json({ message: "Name, email, and password are required" })
    }
    
    const isUserExists = await userModel.findOne({
        $or: [{ email: normalizedEmail }, { name: normalizedName }]
    })

    if (isUserExists) {
        if (isUserExists.name === name) {
            return res.status(400).json({
                message: "Username already exists"
            })
        }

        if (isUserExists.email === email) {
            return res.status(400).json({
                message: "Email already exists"
            })
        }
    }
    const hashedPassword = await bcrypt.hash(password, 10)

    const user = new userModel({
        name: normalizedName,
        email: normalizedEmail,
        password: hashedPassword
    })

    await user.save()

    const token = jwt.sign({ id: user._id, name: user.name }, process.env.JWT_SECRET, { expiresIn: "1d" })
    res.cookie("token", token, cookieOptions)
    res.status(201).json({ 
        message: "User registered successfully", 
        user: {
            id: user._id,
            name: user.name,
            email: user.email,
        }
    })
}


/**
 * @name loginUserController
 * @description Login a user, expects email and password in the request body. Returns a success message and a JWT token upon successful login.
 * @access Public
 */
async function loginUserController(req, res) {
    const { email, password } = req.body
    const normalizedEmail = String(email || "").trim().toLowerCase()

    const user = await userModel.findOne({ email: normalizedEmail })
    if (!user) {
        return res.status(400).json({ message: "Invalid email or password" })
    }
    const isPasswordValid = await bcrypt.compare(password, user.password)
    if (!isPasswordValid) {
        return res.status(400).json({ message: "Invalid password" })
    }
    const token = jwt.sign({ id: user._id, name: user.name }, process.env.JWT_SECRET, { expiresIn: "1d" })
    res.cookie("token", token, cookieOptions)
    res.status(200).json({
        message: "Login successful",
        user: {
            id: user._id,
            name: user.name,
            email: user.email
        }
    })
}



/**
 * @name logoutUserController
 * @description Logout a user by clearing the JWT token cookie and blacklisting the token.
 * @access Public
 */
async function logoutUserController(req, res) {
    const token = req.cookies.token
    if (token) {
        await blacklistModel.create({ token })

    }
    res.clearCookie("token", cookieOptions)
    res.status(200).json({ message: "Logout successful" })
}


/**
 * @name getMeController
 * @description Get the details of the currently logged-in user based on the JWT token in the cookie.
 * @access Private
 */


async function getMeController(req, res) {
    const user = await userModel.findById(req.user.id)



    res.status(200).json({
        message: "User details fetched successfully",
        user: {
            id: user._id,
            name: user.name,
            email: user.email
        }
    })
}


    module.exports = {
    registerUserController,
    loginUserController,
    logoutUserController,
    getMeController

}