const User = require("../Models/UserSchema")
const jwt = require("jsonwebtoken")

const register = (req, res) => {
    let data = new User({
        name: req.body.name,
        email: req.body.email,
        password: req.body.password,
        role: req.body.role,
        address: req.body.address
    })

    User.findOne({ email: req.body.email })
        .then((existingUser) => {
            if (existingUser) {
                return res.json({
                    msg: "User already exists"
                });
            }
            data.save()
                .then((result) => {
                    res.json({
                        msg: "Registered Successfully",
                        user: result
                    })
                })
        })
        .catch((error) => {
            res.json({
                err: error
            })
        })
}

const login = (req, res) => {
    User.findOne({ email: req.body.email })
        .then((user) => {
            if (!user) {
                return res.json({
                    msg: "User not found"
                })
            }
            if (user.password !== req.body.password) {
                return res.json({
                    msg: "Wrong Password"
                })
            }
            const token = jwt.sign(
                {
                    id: user._id,
                    role: user.role
                },
                "secretkey"
            )
            res.json({
                msg: "Login Success",
                token: token,
                user: {
                    name: user.name,
                    email: user.email,
                    role: user.role,
                    address: user.address
                }
            })
        })
        .catch((error) => {
            res.json({
                err: error
            })
        })
}

const updateProfile = (req, res) => {

  User.findOneAndUpdate(
    { email: req.params.email },
    req.body,
    { new: true }
  )
    .then((result) => {
      res.json({
        msg: "Profile Updated",
        user: result
      });
    })
    .catch((error) => {
      res.json({
        err: error
      });
    });
};

const getAllUsers = (req, res) => {
    User.find({})
        .then((result) => {
            res.json(result);
        })
        .catch((error) => {
            res.json({
                err: error
            });
        });
};
module.exports = { register, login, updateProfile, getAllUsers }