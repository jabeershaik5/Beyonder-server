exports.userSignUp = async(req, res, next) => {
    res.json({"status":200, "Message":"Successfully reached API"});
}


const userData = ()=>{
    return {
                status:200,
                message:"Log in successful",
                accessToken:"12345",
                user:{
                    employeeName:"Jabeer Ali Shaik",
                    employeeRole:"Associate Consultant",
                    employeeStatus:"Active",
                    basicInformation:{
                        EmployeeId:12345,
                        gender:"Male",
                        Email:"shaik.ali@bpterp.com",
                        contact:"8639998986"
                    },
                    jobInformation:{
                        title:"Associate Consultant",
                        department:"SAP",
                        Manager:"Jagadish Channagatta Allabasvaiah",
                        schedule:"Mon-Fri",
                        timeLog:"Reporting Manager",
                        jobDivision:"SAP"
                    },
                    projects:[
                        {
                            project:"SF - SUP - Firstsource - SF & ECSC",
                            code:"B-100094",
                            role:"Project Member",
                            percentage:"-",
                            from:"2025-05-20",
                            to:"2026-05-19",
                            pm:"Anil N"
                        },
                         {
                            project:"SF - SUP - Firstsource - SF & ECSC",
                            code:"B-100095",
                            role:"Project Member",
                            percentage:"-",
                            from:"2025-05-20",
                            to:"2026-05-19",
                            pm:"Anil N"
                        }
                    ]
                }
            }
}

exports.userSignIn = async(req,res,next)=>{
    const username = req.body.userName;
    const password = req.body.password;
    const accessToken = req.body?.accessToken;
    console.log(req.body);
    if(accessToken == '12345'){
        //console.log(req.body);
        console.log('reached');
        res.send(userData());
    }

    if(username == 'jabeer' && password == '12345'){
        res.send(
            userData()
        );
    }else{
        res.send({status:401,message:'Invalid auth'})
    }
}

exports.resetPwd = async(req,res,next)=>{
    
}



