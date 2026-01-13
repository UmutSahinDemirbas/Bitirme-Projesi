const express=require("express");
const router = express.Router();//route dosyalarını serverdaki işlemlere bağlamak için bu komut satırını yazdık. yani bu js dosyasının aslında bi router dosyası olduğunu belirttik servera bağlanması gerektiğinin anlatan bir kod satırı.
const basvuru = require("../models/basvuru.js");

router.post("/", async (req, res)=> {
    try {
        const {ogrenciId, bolumId, gecisTuruId, kayitliOlduguProgram, basvuruPuani} = req.body;

        const newBasvuru = new basvuru({ ogrenciId, bolumId, gecisTuruId, kayitliOlduguProgram, basvuruPuani });    
        await newBasvuru.save();    

        res.status(201).json(newBasvuru);
        
    } catch (error) {
        console.log(error);
    }
});


//READ-ALL
router.get("/",async(req,res) =>{
    try {
        const basvurular = await basvuru.find() ;

        res.status(200).json(basvurular);
        
    } catch (error) {
        console.log(error);
        res.status(500).json({error: "Server error."});
    }


});

//READ-SINGLE
router.get("/:basvuruId", async (req,res) =>{
    try {
        const basvuruId = req.params.basvuruId;

        try {
        const basvuru = await basvuru.findById(basvuruId);

        res.status(200).json(basvuru);
        } catch (error) {
            console.log(error);
            return res.status(404).json({error: "Başvuru Bilgisi Bulunamadı."});
        }
        
               
    } catch (error) {
        console.log(error);
        res.status(500).json({error: "Server error."});
    }
  
});

//UPDATE
router.put("/:basvuruId", async (req, res) =>{
    try {
        const basvuruId = req.params.basvuruId;
        const updates = req.body;

        const existingBasvuru = await basvuru.findById(basvuruId);

        if (!existingBasvuru) {
            return res.status(404).json({error: "Başvuru Bilgisi Bulunamadı."}); 
        }

        const updatedBasvuru = await basvuru.findByIdAndUpdate(
            basvuruId, 
            updates,
            {new: true}
        );

      res.status(200).json(updatedBasvuru);
    } catch (error) {
        console.log(error);
        res.status(500).json({error: "Server error."});
    }
});

//DELETE
router.delete("/:basvuruId", async (req, res) => {
    try {
        const basvuruId = req.params.basvuruId;

        const deletedBasvuru =await basvuru.finByIdAndRemove(basvuruId);

        if (!deletedBasvuru) {
            return res.status(404).json({error: "Başvuru Bilgisi Bulunamadı."});
        }
      res.status(200).json(deletedBasvuru);
    } catch (error) {
        console.log(error);
        res.status(500).json({error: "Server error."});
    }
});


module.exports = router;