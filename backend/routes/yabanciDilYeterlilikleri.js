const express=require("express");
const yabanciDilYeterlilik = require("../models/yabanciDilYeterlilik.js");
const router = express.Router();//route dosyalarını serverdaki işlemlere bağlamak için bu komut satırını yazdık. yani bu js dosyasının aslında bi router dosyası olduğunu belirttik servera bağlanması gerektiğinin anlatan bir kod satırı.

//CREATE
router.post("/", async (req, res)=> {
    try {
        const {ogrenciId, muafiyetDurumu, sinavSonucu, sinavTuru, yeterlilikSonucu} = req.body;

        const newYabanciDilYeterlilik = new yabanciDilYeterlilik({ ogrenciId, muafiyetDurumu, sinavSonucu, sinavTuru, yeterlilikSonucu });    
        await newYabanciDilYeterlilik.save();    

        res.status(201).json(newYabanciDilYeterlilik);
        
    } catch (error) {
        console.log(error);
    }
});


//Read- All
router.get("/",async(req,res) =>{
    try {
        const yabanciDilYeterlilikleri = await yabanciDilYeterlilik.find() ;

        res.status(200).json(yabanciDilYeterlilikleri);
        
    } catch (error) {
        console.log(error);
        res.status(500).json({error: "Server error."})
    }

});

//READ-SINGLE
router.get("/:yabanciDilYeterlilikId", async (req,res) =>{
    try {
        const yabanciDilYeterlilikId = req.params.yabanciDilYeterlilikId;

        try {
        const yabanciDilYeterlilik = await yabanciDilYeterlilik.findById(yabanciDilYeterlilikId);

        res.status(200).json(yabanciDilYeterlilik);
        } catch (error) {
            console.log(error);
            return res.status(404).json({error: "Yabancı Dil Yeterlilik Bilgisi Bulunamadı."});
        }
        
               
    } catch (error) {
        console.log(error);
        res.status(500).json({error: "Server error."});
    }
  
});

//UPDATE
router.put("/:yabanciDilYeterlilikId", async (req, res) =>{
    try {
        const yabanciDilYeterlilikId = req.params.yabanciDilYeterlilikId;
        const updates = req.body;

        const existingYabanciDilYeterlilik = await yabanciDilYeterlilik.findById(yabanciDilYeterlilikId);

        if (!existingYabanciDilYeterlilik) {
            return res.status(404).json({error: "Yabanci Dil Yeterlilik Bilgisi Bulunamadı."}); 
        }

        const updatedYabanciDilYeterlilik = await yabanciDilYeterlilik.findByIdAndUpdate(
            yabanciDilYeterlilikId, 
            updates,
            {new: true}
        );

      res.status(200).json(updatedYabanciDilYeterlilik);
    } catch (error) {
        console.log(error);
        res.status(500).json({error: "Server error."});
    }
});

//DELETE
router.delete("/:yabanciDilYeterlilikId", async (req, res) => {
    try {
        const yabanciDilYeterlilikId = req.params.yabanciDilYeterlilikId;

        const deletedYabanciDilYeterlilik =await yabanciDilYeterlilik.finByIdAndRemove(yabanciDilYeterlilikId);

        if (!deletedYabanciDilYeterlilik) {
            return res.status(404).json({error: "Başvuru Bilgisi Bulunamadı."});
        }
      res.status(200).json(deletedYabanciDilYeterlilik);
    } catch (error) {
        console.log(error);
        res.status(500).json({error: "Server error."});
    }
});


module.exports = router;