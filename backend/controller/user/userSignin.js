const bcrypt = require("bcryptjs");
const userModel = require("../../models/userModel");
const jwt = require('jsonwebtoken');

async function usersignincontroller(req, res) {
  try {
    const { email, password } = req.body;

    if (!email) {
      throw new Error("please provide email");
    }

    if (!password) {
      throw new Error("please provide password");
    }

    const user = await userModel.findOne({ email });

    if (!user) {
      throw new Error("user  not found");
    }

    const checkpassword = await bcrypt.compare(password, user.password);

    // console.log("checkpassword", checkpassword);

    if (checkpassword) {

      const tokendata = {
        _id : user.id,
        email : user.email,
      }

      const token = await jwt.sign(tokendata,process.env.TOKEN_KEY_SECRET,{ expiresIn: 60 * 60 * 8});

      const Tokenoption = {

        httpOnly : true,
        secure : true
      }

      res.cookie("Token",token,Tokenoption).status(200).json({
        message : "Login Successfully...",
        data : token,
        success : true,
        error : false
      })

    } else {
      throw new Error("Please Check Password");
    }
  } catch (err) {
    res.json({
      message: err.message || err,
      error: true,
      success: false,
    });
  }
}

module.exports = usersignincontroller;
