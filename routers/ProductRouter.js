const expess= require("express");

const router= expess();

router.get("/add",(req,res)=>{
    res.send("response from product add ");
});

// getall
router.get("/getall",(req,res)=>{
    res.send("response from product getall ");
});

// getbyid
router.get("/getbyid",(req,res)=>{
    res.send("response from product getbyid ");
});

// delete
router.get("/delete",(req,res)=>{
    res.send("response from product delete ");
});

// update
router.get("/update",(req,res)=>{
    res.send("response from product update ");
});

module.exports=router;