/**
* Assigns line item type
* @param {import('express').Request} req - Express request
* @param {import('express').Response} res - Express response
*/
const getHealthTest=async(req,res)=>{
try{
    return res.status(200).send({health:"OK"});
}catch(error){
console.log(error);
    return res.status(500).send({msg:'Error: '+error});
}
}

module.exports={getHealthTest}
