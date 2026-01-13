const express=require("express");
const degerlendirme = require("../models/degerlendirme.js");
const router = express.Router();//route dosyalarını serverdaki işlemlere bağlamak için bu komut satırını yazdık. yani bu js dosyasının aslında bi router dosyası olduğunu belirttik servera bağlanması gerektiğinin anlatan bir kod satırı.

router.post("/", async (req, res)=> {
    try {
        const {basvuruId, sonuc, yorumlar, onayred} = req.body;

        const newDegerlendirme = new degerlendirme({ basvuruId, sonuc, yorumlar, onayred });    
        await newDegerlendirme.save();    

        res.status(201).json(newDegerlendirme);
        
    } catch (error) {
        console.log(error);
    }
});


//READ-ALL
router.get("/",async(req,res) =>{
    try {
        const degerlendirmeler = await degerlendirme.find() ;

        res.status(200).json(degerlendirmeler);
        
    } catch (error) {
        console.log(error);
        res.status(500).json({error: "Server error."})
    }


});

//READ-SINGLE
router.get("/:degerlendirmeId", async (req,res) =>{
    try {
        const degerlendirmeId = req.params.degerlendirmeId;

        try {
        const degerlendirme = await degerlendirme.findById(degerlendirmeId);

        res.status(200).json(degerlendirme);
        } catch (error) {
            console.log(error);
            return res.status(404).json({error: "Degerlendirme Bilgisi Bulunamadı."});
        }
        
               
    } catch (error) {
        console.log(error);
        res.status(500).json({error: "Server error."});
    }
  
});

//UPDATE
router.put("/:degerlendirmeId", async (req, res) =>{
    try {
        const degerlendirmeId = req.params.degerlendirmeId;
        const updates = req.body;

        const existingDegerlendirme = await degerlendirme.findById(degerlendirmeId);

        if (!existingDegerlendirme) {
            return res.status(404).json({error: "Değerlendirme Bilgisi Bulunamadı."}); 
        }

        const updatedDegerlendirme = await degerlendirme.findByIdAndUpdate(
            degerlendirmeId, 
            updates,
            {new: true}
        );

      res.status(200).json(updatedDegerlendirme);
    } catch (error) {
        console.log(error);
        res.status(500).json({error: "Server error."});
    }
});

//DELETE
router.delete("/:degerlendirmeId", async (req, res) => {
    try {
        const degerlendirmeId = req.params.degerlendirmeId;

        const deletedDegerlendirme =await degerlendirme.finByIdAndRemove(degerlendirmeId);

        if (!deletedDegerlendirme) {
            return res.status(404).json({error: "Değerlendirme Bilgisi Bulunamadı."});
        }
      res.status(200).json(deletedDegerlendirme);
    } catch (error) {
        console.log(error);
        res.status(500).json({error: "Server error."});
    }
});

module.exports = router;