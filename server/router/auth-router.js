const express = require("express");

const router = express.Router();

const authcontroller = require("../controller/auth-controller")

const {signupSchema} = require("../validator/auth-validator");

const {loginschema} = require("../validator/auth-validator");

const validate = require("../middleware/validate-middleware");


router.route("/").get(authcontroller.home);



router.route("/register").post(validate(signupSchema), authcontroller.register);

router.route("/login").post(validate(loginschema),authcontroller.login);




module.exports = router;