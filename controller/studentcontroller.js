//import StudentModel from "../models/Student.js";

class StudentController{

    static CreateDoc=(req,res)=>{
        res.send("Data created")
    }
    
    
    static GetAllDoc=(req,res)=>
        {
            res.send("fetch all data")
        }
    
    
        static GetSingleADocById=(req,res)=>
            {
                res.send("fetch single data")
            }
            
            
            
        static updateDocById=(req,res)=>
            {
                res.send("update single data")
            }
            
        static deleteDocById=(req,res)=>
            {
                res.send("delete single data")
            }
    
    
    
    }
    
    
    export default StudentController