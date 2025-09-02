const {register, getUser, updateUser,getAllUser} = require("../contorllers/userController")

const router = require('express').Router()

router.post("/create-user", register);
router.get("/get-user/:id", getUser);
router.get("/users",getAllUser );
router.put("/update-user/:id", updateUser);

module.exports = router