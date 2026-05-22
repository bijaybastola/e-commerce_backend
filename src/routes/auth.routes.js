const express = require("express");

const { signup, signin } = require("../controllers/auth.controller");

const validate = require("../middlewares/validate.middleware");
const { signupSchema } = require("../validations/auth.validation");

const router = express.Router();

router.post("/signup", validate(signupSchema), signup);
router.post("/signin", validate(signin), signin);

module.exports = router;