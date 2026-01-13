const express=require("express");
const bolum = require("../models/bolum.js");
const router = express.Router();//route dosyalarını serverdaki işlemlere bağlamak için bu komut satırını yazdık. yani bu js dosyasının aslında bi router dosyası olduğunu belirttik servera bağlanması gerektiğinin anlatan bir kod satırı.

//CREATE
router.post("/", async (req, res)=> {
    try {
        const {isim} = req.body;

        const newBolum = new bolum({ isim });    
        await newBolum.save();    

        res.status(201).json(newBolum);
        
    } catch (error) {
        console.log(error);
    }
});


//READ-ALL
router.get("/",async(req,res) =>{
    try {
        const bolumler = await bolum.find() ;

        res.status(200).json(bolumler);
        
    } catch (error) {
        console.log(error);
        res.status(500).json({erro: "Server error."})
    }

});

//READ-SINGLE
router.get("/:bolumId", async (req,res) =>{
    try {
        const bolumId = req.params.bolumId;

        try {
        const bolum = await bolum.findById(bolumId);

        res.status(200).json(bolum);
        } catch (error) {
            console.log(error);
            return res.status(404).json({error: "Bölüm Bilgisi Bulunamadı."});
        }
        
               
    } catch (error) {
        console.log(error);
        res.status(500).json({error: "Server error."});
    }
  
});

//UPDATE
router.put("/:bolumId", async (req, res) =>{
    try {
        const bolumId = req.params.bolumId;
        const updates = req.body;

        const existingBolum = await bolum.findById(bolumId);

        if (!existingBolum) {
            return res.status(404).json({error: "Bölüm Bilgisi Bulunamadı."}); 
        }

        const updatedBolum = await bolum.findByIdAndUpdate(
            bolumId, 
            updates,
            {new: true}
        );

      res.status(200).json(updatedBolum);
    } catch (error) {
        console.log(error);
        res.status(500).json({error: "Server error."});
    }
});

//DELETE
router.delete("/:bolumId", async (req, res) => {
    try {
        const bolumId = req.params.bolumId;

        const deletedBolum =await bolum.finByIdAndRemove(bolumId);

        if (!deletedBolum) {
            return res.status(404).json({error: "Bölüm Bilgisi Bulunamadı."});
        }
      res.status(200).json(deletedBolum);
    } catch (error) {
        console.log(error);
        res.status(500).json({error: "Server error."});
    }
});

module.exports = router;