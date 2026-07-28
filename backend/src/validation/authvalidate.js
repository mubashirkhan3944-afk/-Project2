const {body,validationResult}=require('express-validator');


async function validateUser(req,res,next){
    const error=validationResult(req);

    if(!error.isEmpty()){
        return res.status(400).json({
            error:error.errors[0].msg
        })
    }
    next();
};

const Rules=[
    body('username')
    .isString()
    .withMessage('Username must be string')
    .isLength({min:5,max:20})
    .withMessage('Username must be btw 5 and 20 chars'),

    body('email')
    .isEmail()
    .withMessage('Invalid email'),

    body('password')
    .isStrongPassword()
    .withMessage('Suggest a strong password'),

    validateUser
];

module.exports={Rules}