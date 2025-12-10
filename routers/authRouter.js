const express = require('express');

const router = express.Router();

const authController = require('../controller/authController');

router
    .post('/signup', authController.userSignUp)
    .post('/signin', authController.userSignIn )  
    .post('/resetPassword', authController.resetPwd )

module.exports = router;