const express=require("express");
const gecisTuru = require("../models/gecisTuru.js");
const router = express.Router();//route dosyalarını serverdaki işlemlere bağlamak için bu komut satırını yazdık. yani bu js dosyasının aslında bi router dosyası olduğunu belirttik servera bağlanması gerektiğinin anlatan bir kod satırı.


router.post("/", async (req, res)=> {
    try {
        const {sartlarYonetmelik, gecisTuruIsmi} = req.body;

        const newGecisTuru = new gecisTuru({ gecisTuruIsmi, sartlarYonetmelik });    
        await newGecisTuru.save();    

        res.status(201).json(newGecisTuru);
        
    } catch (error) {
        console.log(error);
    }
});


//READ-ALL
router.get("/",async(req,res) =>{
    try {
        const gecisTurleri = await gecisTuru.find() ;

        res.status(200).json(gecisTurleri);
        
    } catch (error) {
        console.log(error);
        res.status(500).json({error: "Server error."})
    }


});

//READ-SINGLE
router.get("/:gecisTuruId", async (req,res) =>{
    try {
        const gecisTuruId = req.params.gecisTuruId;

        try {
        const gecisTuru = await gecisTuru.findById(gecisTuruId);

        res.status(200).json(gecisTuru);
        } catch (error) {
            console.log(error);
            return res.status(404).json({error: "Geçiş Türü Bilgisi Bulunamadı."});
        }
        
               
    } catch (error) {
        console.log(error);
        res.status(500).json({error: "Server error."});
    }
  
});

//UPDATE
router.put("/:gecisTuruId", async (req, res) =>{
    try {
        const gecisTuruId = req.params.gecisTuruId;
        const updates = req.body;

        const existingGecisTuru = await gecisTuru.findById(gecisTuruId);

        if (!existingGecisTuru) {
            return res.status(404).json({error: "Geçiş Türü Bilgisi Bulunamadı."}); 
        }

        const updatedGecisTuru = await gecisTuru.findByIdAndUpdate(
            gecisTuruId, 
            updates,
            {new: true}
        );

      res.status(200).json(updatedGecisTuru);
    } catch (error) {
        console.log(error);
        res.status(500).json({error: "Server error."});
    }
});

//DELETE
router.delete("/:gecisTuruId", async (req, res) => {
    try {
        const gecisTuruId = req.params.gecisTuruId;

        const deletedGecisTuru =await gecisTuru.finByIdAndRemove(gecisTuruId);

        if (!deletedGecisTuru) {
            return res.status(404).json({error: "Geçiş Türü Bilgisi Bulunamadı."});
        }
      res.status(200).json(deletedGecisTuru);
    } catch (error) {
        console.log(error);
        res.status(500).json({error: "Server error."});
    }
});

module.exports = router;