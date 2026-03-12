const pdfParse = require("pdf-parse");
const generateInterviewReport = require("../services/ai.service.js");
const interviewReportModel = require("../models/interviewReport.model");


/**
 * @description Generate an interview report based on the provided resume, self description, and job description
 * @access Private
 * @route POST /api/interview/
 */

async function generateInterviewReportController(req,res){
    try {
        const resumeFile =req.file;
        const resumeContent = await (new pdfParse.PDFParse(Uint8Array.from(resumeFile.buffer))).getText();
        const{selfDescription,jobDescription} = req.body;
        

        const interViewReportByAi = await generateInterviewReport({
            resume:resumeContent.text,
            selfDescription,
            jobDescription
        })

        const interviewReport = await interviewReportModel.create({
            resume:resumeContent.text,
            selfDescription,
            jobDescription,
            user : req.user.id,
            ...interViewReportByAi
        })

        return res.status(201).json({
            success : true,
            message : "Interview report generated successfully",
            data : interviewReport
        })
    } catch (error) {
        console.log(error);
        return res.status(500).json({
            success : false,
            message : "Failed to generate interview report",
            error : error.message
        })
        
    }
}


/**
 * @description Get an interview report based on the provided interview id
 * @access Private
 * @route GET /api/interview/report/:interviewId
 */

async function getInterviewReportByIdController(req,res){
    try {
        const {interviewId} = req.params;
        const interviewReport = await interviewReportModel.findOne({_id:interviewId,user:req.user.id});
        if(!interviewReport){
            return res.status(404).json({
                success : false,
                message : "Interview report not found",
                error : "Interview report not found"
            })
        }
        return res.status(200).json({
            success : true,
            message : "Interview report fetched successfully",
            data : interviewReport
        })
    } catch (error) {
        console.log(error);
        return res.status(500).json({
            success : false,
            message : "Failed to fetch interview report",
            error : error.message
        })
        
    }
}

module.exports={generateInterviewReportController,getInterviewReportByIdController}