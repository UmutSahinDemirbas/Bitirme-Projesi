const express=require("express");
const router = express.Router();//route dosyalarını serverdaki işlemlere bağlamak için bu komut satırını yazdık. yani bu js dosyasının aslında bi router dosyası olduğunu belirttik servera bağlanması gerektiğinin anlatan bir kod satırı.
const bolumYabanciDil = require("../models/bolumYabanciDil.js");


router.post("/", async (req, res)=> {
    try {
        const {bolumId, yil, yabanciDilTuru} = req.body;

        const newYabanciDilTuru = new yabanciDilTuru({  bolumId, yil, yabanciDilTuru });    
        await newYabanciDilTuru.save();    

        res.status(201).json(newYabanciDilTuru);
        
    } catch (error) {
        console.log(error);
    }
});


//READ -ALL 
router.get("/",async(req,res) =>{
    try {
        const bolumYabanciDiller = await bolumYabanciDil.find() ;

        res.status(200).json(bolumYabanciDiller);
        
    } catch (error) {
        console.log(error);
        res.status(500).json({error: "Server error."})
    }

});

//READ-SINGLE
router.get("/:bolumYabanciDilId", async (req,res) =>{
    try {
        const bolumYabanciDilId = req.params.bolumYabanciDilId;

        try {
        const bolumYabanciDil = await bolumYabanciDil.findById(bolumYabanciDilId);

        res.status(200).json(bolumYabanciDil);
        } catch (error) {
            console.log(error);
            return res.status(404).json({error: "Bölüm Yabancı Dil Bilgisi Bulunamadı."});
        }
        
               
    } catch (error) {
        console.log(error);
        res.status(500).json({error: "Server error."});
    }
  
});

//UPDATE
router.put("/:bolumYabanciDilId", async (req, res) =>{
    try {
        const bolumYabanciDilId = req.params.bolumYabanciDilId;
        const updates = req.body;

        const existingBolumYabanciDil = await bolumYabanciDil.findById(bolumYabanciDiId);

        if (!existingBolumYabanciDil) {
            return res.status(404).json({error: "Bölüm Yabancı Dil Bilgisi Bulunamadı."}); 
        }

        const updatedBolumYabanciDil = await bolumYabanciDil.findByIdAndUpdate(
            bolumYabanciDilId, 
            updates,
            {new: true}
        );

      res.status(200).json(updatedBolumYabanciDil);
    } catch (error) {
        console.log(error);
        res.status(500).json({error: "Server error."});
    }
});

//DELETE
router.delete("/:bolumYabanciDilId", async (req, res) => {
    try {
        const bolumYabanciDilId = req.params.bolumYabanciDilId;

        const deletedBolumYabanciDil =await bolumYabanciDil.finByIdAndRemove(bolumYabanciDilId);

        if (!deletedBolumYabanciDil) {
            return res.status(404).json({error: "Bölüm Yabancı Dil Bilgisi Bulunamadı."});
        }
      res.status(200).json(deletedBolumYabanciDil);
    } catch (error) {
        console.log(error);
        res.status(500).json({error: "Server error."});
    }
});

module.exports = router; 