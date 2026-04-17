function customResponse(res,status,success,message,err,data){
       return res.status(status).json({
        success,
        message,err,data
       })
}

export default customResponse