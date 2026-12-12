const userModel = require("../../models/userModel")
async function updateuser(req,res) {

    try {

        const sessionuser = req.userId

        const { userId , email , name , role} = req.body

        const payload = {
            ...(email && { email:email}),
            ...(name && { name:name }),
            ...(role && { role:role }),

        }

        const user = await userModel.findById(sessionuser)

        // console.log("user.role",user.role);
        
        const updateuser = await userModel.findByIdAndUpdate(userId,payload)

        res.json({
            data:updateuser,
            message:"user updated",
            success:true,
            error : false
        })
        
    } catch (err) {
        res.status(400).json({
            message : err.message || err,
            error : true,
            success : false,
           
        })
    }
}

module.exports = updateuser
