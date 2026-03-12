const express = require("express");
const interviewRouter = express.Router();
const authMiddleware = require("../middleware/auth.middleware");
const interviewController = require("../controllers/interview.controller");
const upload = require("../middleware/file.middleware");



/**
 * @route POST /api/interview/
 * @description Generate an interview report based on the provided resume, self description, and job description
 * @access Private
 */
interviewRouter.post("/", authMiddleware.authUser,upload.single("resume"),interviewController.generateInterviewReportController);


/**
 * @route GET /api/interview/report/:interviewId
 * @description Get an interview report based on the provided interview id
 * @access Private
 */
interviewRouter.get("/report/:interviewId", authMiddleware.authUser,interviewController.getInterviewReportByIdController);
module.exports = interviewRouter;