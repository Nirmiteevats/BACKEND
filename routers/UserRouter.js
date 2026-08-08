const expess= require("express");

const router= expess();

router.post("/add",(req,res)=>{
    console.log(req.body);
    res.send("response from user add ");
});

// getall
router.post("/getall",(req,res)=>{
    res.send("response from user getall ");
});

// getbyid
router.post("/getbyid",(req,res)=>{
    res.send("response from user getbyid ");
});

// delete
router.post("/delete",(req,res)=>{
    res.send("response from user delete ");
});

// update
router.post("/update",(req,res)=>{
    res.send("response from user update ");
});

module.exports=router;