const mongoose = require("mongoose");



/**
 * job description schema :string
 * resume text :string
 * self decription :string
 * 
 * - matchScore : number
 * -Technical Questions :
 *                  [{ 
 *                      question :"",
 *                      intention :"",
 *                      answer :"",
 *                      }]
 * -Behavioral Questions :
 *                  [{ 
    *                   question :"",
    *                   intention :"",
    *                   answer :"",
 *                      }]
 * -Skill Gaps :
 *                  [{ 
    *                   skill :"",
    *                   severity :{
    *                   type :String,
    *                   enum : ["high","medium","low"]
    *                   }   
 *                      }]
 * -preparation plans :
 *                  [{ 
    *                   day :number,
    *                   topic :string,
    *                   tasks :string,
 *                      }]
 * 
 */

const technicalQuestionsSchema = new mongoose.Schema({
    question : {
        type : String,
        required : [true,"question is required"]
    },
    intention : {
        type : String,
        required : [true,"intention is required"]
    },
    answer : {
        type : String,
        required : [true,"answer is required"]
    }
},{
    _id:false
})


const behavioralQuestionsSchema = new mongoose.Schema({
    question : {
        type : String,
        required : [true,"question is required"]
    },
    intention : {
        type : String,
        required : [true,"intention is required"]
    },
    answer : {
        type : String,
        required : [true,"answer is required"]
    }
},{
    _id:false
})


const skillGapsSchema = new mongoose.Schema({
    skill : {
        type : String,
        required : [true,"skill is required"]
    },
    severity : {
        type : String,
        enum : ["high","medium","low"],
        required : [true,"severity is required"],
        set : v => v?.toLowerCase()
    }
},{
    _id:false
})


const preparationPlansSchema = new mongoose.Schema({
    day : {
        type : Number,
        required : [true,"day is required"]
    },
    topic : {
        type : String,
        required : [true,"topic is required"]
    },
    tasks : {
        type : String,
        required : [true,"tasks is required"]
    }
},{
    _id:false
})

const interviewReportSchema = new mongoose.Schema({
    jobDescription : {
        type : String,
        required : [true,"job description is required"]
    },
    resume : {
        type : String,
        
    },
    selfDescription : {
        type : String,
        
    },
    matchScore : {
        type : Number,
        min : 0,
        max : 100
    },
    technicalQuestions : [technicalQuestionsSchema],
    behavioralQuestions : [behavioralQuestionsSchema],
    skillGaps : [skillGapsSchema],
    preparationPlans : [preparationPlansSchema],
    user : {
        type : mongoose.Schema.Types.ObjectId,
        ref : "User"
    }   
})

const interviewReportModel = mongoose.model("InterviewReport",interviewReportSchema);

module.exports = interviewReportModel;