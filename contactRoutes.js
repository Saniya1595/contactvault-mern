const express = require("express");
const router = express.Router();
const Contact = require("../models/Contact");

router.post("/", async(req,res)=>{
  const contact = await Contact.create(req.body);
  res.json(contact);
});

router.get("/", async(req,res)=>{
  const contacts = await Contact.find().sort({createdAt:-1});
  res.json(contacts);
});

router.delete("/:id", async(req,res)=>{
  await Contact.findByIdAndDelete(req.params.id);
  res.json({msg:"Deleted"});
});

module.exports = router;
