const express = require("express");
const authMiddleware = require("../middlewares/auth.middleware");
const interviewController = require("../controller/interview.controller");
const upload = require("../middlewares/file.middleware");


const interviewRouter = express.Router();


/**
 * @route POST /api/interview/
 * @desc Generate an interview report based on the candidate's resume, self-description, and job description.
 * @access private
 */

interviewRouter.post("/", authMiddleware.authUser, upload.single("resume"), interviewController.generateInterviewReportController);



/**
 * @route GET /api/interview/report:interviewId
 * @desc Get the interview report by interviewId.
 * @access private
 */
interviewRouter.get("/report/:interviewId", authMiddleware.authUser, interviewController.getInterviewReportByIdController);



/**
 * @route GET /api/interview/
 * @desc Get all the interview reports of the logged-in user.
 * @access private
 */
interviewRouter.get("/", authMiddleware.authUser, interviewController.getAllInterviewReportsController);



/**
 * @route GET /api/interview/resume/pdf
 * @desc generate resume pdf on the basis of self desc, job desc, resume
 * @access private
 */

//interviewRouter.get("/resume/pdf/:interviewReportId", authMiddleware.authUser, interviewController.generateResumePdfController);
interviewRouter.post("/resume/pdf/:interviewReportId", authMiddleware.authUser, interviewController.generateResumePdfController);


module.exports = interviewRouter