// const userModel = require('../model/user')
// const {fristName, lastName,email,Phone, phoneNumberCheck}=require('../helper/nameFormat')

// exports.create = async (req,res) => {
//     try {
//         const {fristName,lastName,email,phone}=req.body;
//         const existingUser = await userModel.findOne({
//             email:email.toLowerCase();
//         })
//         if (existingUser){
//             return res.status(404).json('user with email do not exist')

//         }
//         const check = fristName.split(""),
//         const check2 = lastName.split(" ")

//         if (check2.length > 0){
//             return res.status(404).json('not found')
//         }

//         const result = check[0][0].toLowerCase() +
//         check[0].split(1).toLowerCase();
//         const result2 = check2[0][0].toLowerCase() +
//         check2[0].split(1).toLowerCase();

//         const user = new userModel({
//             fristName:result,
//             lastName:result2,
//             email:email.toLowerCase(),
//             phoneNumber:phoneNumberCheck(phone)
//         })
//         await user.save();
//         res.status(200).json({
//             message:'created successfuly',
//             data:user,
//         })

//     } catch (error) {
//         res.status(500).json({
//             message:' not created check pls',
//             error: error.message
//         })
        
//     }
    
// }