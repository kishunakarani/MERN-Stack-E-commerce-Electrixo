const userModel = require("../../models/userModel");
const bcrypt = require("bcryptjs");
async function userSignupController(req, res) {
  try {
    const { email, password, name } = req.body;
    // console.log("req.body", req.body);

    if (!name) {
      throw new Error("please provide name");
    }

      if (!email) {
      throw new Error("please provide email");
    }
    
    if (!password) {
      throw new Error("please provide password");
    }

  
    const user = await userModel.findOne({ email });
    // console.log("user", user);

    if (user) {
      throw new Error("already user exists.");
    }

    const salt = await bcrypt.genSaltSync(10);
    const hashpassword = await bcrypt.hashSync(password, salt);

    if (!hashpassword) {
      throw new Error("something went wrong");
    }

    const payload = {
      ...req.body,
      role: "GENERAL",
      password: hashpassword,
    };

    const userData = new userModel(payload);

    const saveUser = await userData.save();

    res.status(201).json({
      data: saveUser,
      success: true,
      error: false,
      message: "user created successfully...",
    });
  } catch (err) {
    // console.log("err",err);

    res.json({
      message: err.message || err,
      error: true,
      success: false,
    });
  }
}

module.exports = userSignupController;
