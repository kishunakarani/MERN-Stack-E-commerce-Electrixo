const jwt = require("jsonwebtoken");

async function authToken(req, res, next) {
  try {
    // console.log("cookies:", req.cookies);
    // console.log("headers:", req.headers);

    const token = req.cookies?.Token || req.header;
    // console.log("token      - ", token);
    if(!token){
        return res.status(200).json({
            message : "please Login....",
            error : true,
            success : false
        })
    }

    jwt.verify(token, process.env.TOKEN_KEY_SECRET , function (err, decoded) {
      // console.log(err);
      // console.log("decoded",decoded);

      // if(err){
      //   console.log("error auth",err);    
      // }

      req.userId = decoded?._id

      //aa code chatgpt mathi lkhayo che
       if (!req.userId) {
            return res.status(401).json({
                message: "Please Login....",
                error: true,
                success: false
            });
        }
      
      next()
      
      
    });

    // console.log("token      - ", token);
  } catch (err) {
    res.status(400).json({
      message: err.message || err,
      data: [],
      error: true,
      success: false,
    });
  }
}

module.exports = authToken;
