exports.firstName = async (str) => {
    try {
        const check = str.slit("");
        if(check.length > 1){
            return `first name Only`
        }
        const result = check[0][0].toUpperCase()
        + check[0][0].slice(1).toLowerCase();
        return result
    } catch (error) {
        throw new error("Error formating name")
    }
    
}