const userModel = require('../model/user');
const {firstName, lastNameCheck,phoneNumberCheck, emailCheck, genderCheck} = require('../helper/nameFormat')

exports.register = async (req,res)=> {
    try {
    const{firstName, lastName, email, phoneNumber, gender}=req.body;
    const existingUser = await userModel.findOne({
        email: email.toLowerCase()
    });
    if(existingUser){
        return res.status(400).json(`user with :${email} already exist`)
    };
    const check = firstName.split(" ");
    const check2 = lastName.split(" ");

    if( check2.length > 1){
        return res.status(400).json(`last name only`);
    }
    const result =check[0][0].toUpperCase()+ check[0].slice(1).toLowerCase();
    const result2 = check2[0][0].toUpperCase()+ check2[0].slice(1).toLowerCase();

    
    const user = new userModel({
        firstName: result,
        lastName:result2,
        email: email.toLowerCase(),
        phoneNumber:await phoneNumberCheck(phoneNumber),
        gender

    })
    await user.save();
    res.status(200).json({
        message: 'created successfully',
        data: user
    })
    } catch (error) {
        res.status(500).json(
            "Error creating user"+
            error.message
        );
    }
}
exports.getAllUser = async (req,res) => {
    try {
        const users = await userModel.find();
        res.status(200).json({
            message:'All user below',
            total: users.length,
            data: users
        })
    } catch (error) {
        res.status(500).json("Error getting all users")
    }
    
}

exports.getUser =async (req,res) => {
    try {
        const id = req.params.id;
        const user = await userModel.findById({_id:id});
        if(!user){
            return res.status(404).json({ message:'user not found'})
        }
        res.status(200).json({
            message:'user below',
            data:user
        })
    } catch (error) {
        res.status(500).json(
      "error getting a user" + error.message
        )
    }
}

exports.updateUser = async (req,res) => {
    try {
        const {firstName,lastName,email,gender,phoneNumber}= req.body;
        const {id}=req.params;
        const user = await userModel.findById({id})
        if (!user) {
            return res.status(400).json({
                message:'user not found'
            })


            if(Object.value(type).length === 0){
                return res.status(404).json('An input is required')
            }
            const updateUser = await userModel.findByIdAndUpdate(id, type, {new: true});
            res.status(200).json({
                message:'User updated succefully',
                data: updateUser
            })
            

        //     if (!firstName || !lastName || !email || !gender || !phoneNumber) {
        //         return res.status(404).json('user not successfully updated')
                
        //     }
       
        //    const data= {
        //    firstName,
        //     lastName,
        //     email,
        //     gender,

       
    }
    } catch (error) {
        res.status(500).json("Error updated a User" + error.message
        )
        
    }
    
}
exports.deleteUser = async (req,res)=>{
    try {
        const {id}= req.params;
        const user = await userModel.findById(id);
        
        if(!user){
            return res.status(404).json('user not found')
        }

        await userModel.findByIdAndDelete(user._id);
        res.status(200).json('user deleted successfully')
        
    } catch (error) {
        res.status(500).json("Error deleting a user" + error.message);
    }
}