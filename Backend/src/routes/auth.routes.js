const authController = require("../controller/auth.controller")    ;
const { Router } = require("express");
const authRouter =Router();
const authMiddleware = require("../middlewares/auth.middleware") 


/**
 * @route POST /api/auth/register
 * @description Register a new user
 * @access Public
 */
authRouter.post("/register", authController.registerUserController);




/** 
 * @route POST /api/auth/login
 * @description Login a user with email n pw
 * @access Public
 */
authRouter.post("/login", authController.loginUserController);



/**
 *  @route POST /api/auth/logout
 * @description Logout a user by clearing the JWT token cookie and blacklisting the token
 * @access Public
 */ 
authRouter.post("/logout", authController.logoutUserController); 



/**
 * @route GET /api/auth/get-me
 * @description Get the details of the currently logged-in user based on the JWT token in the cookie.
 * @access public
 */
 

authRouter.get("/get-me", authMiddleware.authUser, authController.getMeController);


module.exports = authRouter;