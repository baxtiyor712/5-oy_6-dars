const REGLOG = require("../schema/reglog.schema");

const register = async (req, res) => {
  try {
    const { username, email, password } = req.body;

    const foundedUser = await REGLOG.findOne({ email });
    if (foundedUser) {
      return res.status(400).json({ message: "Ro'yhatdan o'tilgan" });
    }

    const registeringUser = new REGLOG  ({
        username,
        email,
        password
    })

     await registeringUser.save();

    res.status(201).json({ message: "Registered" });
  } catch (error) {
    console.log(error.message);
  }
};

const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await REGLOG.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: "email is not defined" });
    }

    if (user.password !== password) {
      return res.status(401).json({ message: "passwrod is not defined" });
    }

    res.status(200).json({ message: "Akkauntga kirildi", user });
  } catch (error) {
    console.log(error.message);
  }
};


module.exports = {
    register,
    login
}
