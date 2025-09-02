exports.fristName = async (str)=>{
    try {
        
         const check = str.slit('');

    if (check.length > 1){
        return  `first name only`
    };
    const result = check [0][0].toUpperCase() + check[0].slice(1).toLowerCase();
    return result
}catch(error){
    throw new Error("Error formatting name");
    
}
};
exports.lastNameCheck = async (str)=>{
    try {
        
         const check = str.slit('');

    if (check.length > 1){
        return  `last name only`
    };
    const result = check [0][0].toUpperCase() + check[0].slice(1).toLowerCase();
    return result
}catch(error){
    throw new Error("Error formatting name");
    
}
};

exports.phoneNumberCheck = async (str) =>{
    try {
        if(str.length === 11){
            if(str[0]=== '0'){
                return `+234(str.slice(1))`
            };
            return 'invalid phone Number'
        }
        if (str.length === 10){
            if (str[0] !== '0') return `+234 ${str.slice(1)}`
            return 'invalid phone number'
        }
    } catch (error) {
        throw new Error("error formating phone number");
        
        
    }
}

exports.email = async (str)=>{
    try {
        
         const check = str.slit('');

    if (check.length > 1){
        return  `last name only`
    };
    const result = check [0][0].toUpperCase() + check[0].slice(1).toLowerCase();
    return result
}catch(error){
    throw new Error("Error formatting name");
    
}
};
exports.gender= async (str)=>{
    try {
        
         const check = str.slit('');

    if (check.length > 1){
        return  `last name only`
    };
    const result = check [0][0].toUpperCase() + check[0].slice(1).toLowerCase();
    return result
}catch(error){
    throw new Error("Error formatting name");
    
}
};