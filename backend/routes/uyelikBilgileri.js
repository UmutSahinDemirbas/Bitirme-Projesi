const express=require("express");
const uyelikBilgileri = require("../models/uyelikBilgileri.js");
const bcrypt = require("bcryptjs");
const router = express.Router();//route dosyalarını serverdaki işlemlere bağlamak için bu komut satırını yazdık. yani bu js dosyasının aslında bi router dosyası olduğunu belirttik servera bağlanması gerektiğinin anlatan bir kod satırı.

//Kayıt Olmak İçin
router.post("/kayitOl", async (req, res)=> {
    try {
        const {isim, ePosta, soyisim, sicilNo, sifre, bolumId, unvan} = req.body;

        const existingUyelikBilgileri = await uyelikBilgileri.findOne({sicilNo});

        if (existingUyelikBilgileri) {
            return res
            .status(400)
            .json({hata: "Bu Sicil No ile zaten kaydınız bulunmaktadır."})
        }
        const hashedSifre = await bcrypt.hash(sifre, 10);

        const newUyelikBilgileri = new uyelikBilgileri({ isim, soyisim, ePosta, sicilNo, sifre: hashedSifre, bolumId, unvan });    
        await newUyelikBilgileri.save();    

        res.status(201).json(newUyelikBilgileri);
        
    } catch (error) {
        console.log(error);
        res.status(500).json({error: "Server error."});
    }
});

//Giriş Yapmak İçin 
router.post("/giris", async (req, res) =>{
    try {
        const { sicilNo, sifre } = req.body;
        const uye = await uyelikBilgileri.findOne({ sicilNo });
        
        if (!uye) {
            return res.status(401).json({hata: "sicil no veya şifre yanlış." });
        }

        const isPasswordValid = await bcrypt.compare(sifre, uye.sifre);

        if (!isPasswordValid) {
            return res.status(401).json({hata: "Girilen sifre yanlış." });
        }

        res.status(200).json({
            id: uye._id,
            ePosta: uye.ePosta,
            isim: uye.isim,
            soyisim: uye.soyisim,
            unvan: uye.unvan,
            role: uye.role,
            sicilNo: uye.sicilNo,
            bolumId: uye.bolumId,
        });
    } catch (error) {
        console.log(error);
        res.status(500).json({error: "Server error."});
    }
});

//READ-ALL
router.get("/",async(req,res) =>{
    try {
        const uyelikBilgileri = await uyelikBilgileri.find() ;

        res.status(200).json(uyelikBilgileri);
        
    } catch (error) {
        console.log(error);
        res.status(500).json({error: "Server error."});
    }


});

//READ-SINGLE
router.get("/:uyelikBilgileriId", async (req,res) =>{
    try {
        const uyelikBilgileriId = req.params.uyelikBilgileriId;

        try {
        const uyelikBilgileri = await uyelikBilgileri.findById(uyelikBilgileriId);

        res.status(200).json(uyelikBilgileri);
        } catch (error) {
            console.log(error);
            return res.status(404).json({error: "Üyelik Bilgileri Bulunamadı."});
        }
        
               
    } catch (error) {
        console.log(error);
        res.status(500).json({error: "Server error."});
    }
  
});

//UPDATE
router.put("/:uyelikBilgileriId", async (req, res) =>{
    try {
        const uyelikBilgileriId = req.params.uyelikBilgileriId;
        const updates = req.body;

        const existingUyelikBilgileri = await uyelikBilgileri.findById(uyelikBilgileriId);

        if (!existingUyelikBilgileri) {
            return res.status(404).json({error: "Üyelik Bilgisi Bulunamadı."}); 
        }

        const updatedUyelikBilgileri = await uyelikBilgileri.findByIdAndUpdate(
            uyelikBilgileriId, 
            updates,
            {new: true}
        );

      res.status(200).json(updatedUyelikBilgileri);
    } catch (error) {
        console.log(error);
        res.status(500).json({error: "Server error."});
    }
});

//DELETE
router.delete("/:uyelikBilgileriId", async (req, res) => {
    try {
        const uyelikBilgileriId = req.params.uyelikBilgileriId;

        const deletedUyelikBilgileri =await uyelikBilgileri.finByIdAndRemove(uyelikBilgileriId);

        if (!deletedUyelikBilgileri) {
            return res.status(404).json({error: "Başvuru Bilgisi Bulunamadı."});
        }
      res.status(200).json(deletedUyelikBilgileri);
    } catch (error) {
        console.log(error);
        res.status(500).json({error: "Server error."});
    }
});

module.exports = router;