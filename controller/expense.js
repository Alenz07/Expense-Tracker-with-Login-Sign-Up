const trackform  = require("../models/expenses")
post_data = async(req,res)=>{
    try {
        const{amountSpend,where,description} = req.body
        const adding  = await trackform.create({
            amountSpend:amountSpend,where:where,description:description        
        }  
      ) 
       res.send("info is send")
    } catch (error) {
        console.log(error)
    }
}
get_data = async(req,res)=>{
    try {
        const data  = await trackform.findAll()
        res.json(data)
    } catch (error) {
        console.log(error)
    }
}
delete_data = async(req,res)=>{
try {
    const id = req.params.id
    console.log(id)
    const deleeee = await trackform.destroy({
        where:{id:id}
    })
    res.send("deleted yess")
    console.log("yes deleted")
} catch (error) {
    console.log(error)
}
}
module.exports  = {post_data,get_data,delete_data}