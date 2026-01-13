const express = require("express");
const ogrenci = require("../models/ogrenci.js");
const router = express.Router();

// TC kontrol fonksiyonu
async function checkTcExists(tc) {
    // TC'nin veritabanında var olup olmadığını kontrol etmek için gerekli kod buraya gelecek
    const existingOgrenci = await ogrenci.findOne({ tc: tc });
    return existingOgrenci !== null;
}

router.post("/", async (req, res) => {
    try {
        const { tc, isim, soyisim, kayitliOlduguKurum, kayitliOlduguProgram, kayitliOlduguSinif, 
            yuksekogretimeYerlestigiYil, yerlestirmedeKullanilanPuan, puanTuru, notSistemiTuru, agnoDortluk,agnoYuzluk, 
            basvurduguProgram, basvurduguOgretimTuru, basvurduguSinif, yabanciDilYeterlilikId } = req.body;

        // TC'nin veritabanında var olup olmadığını kontrol et
        const tcExists = await checkTcExists(tc);

        if (tcExists) {
            // TC veritabanında varsa hata döndür
            return res.status(400).json({ error: "Bu TC zaten kayıtlı." });
        }
        let updatedAgnoYuzluk = agnoYuzluk; // Değişiklik olmadığı varsayalım

        // Eğer agnoDortluk değeri varsa ve agnoYuzluk değeri yoksa
        if (agnoDortluk && !agnoYuzluk) {
            updatedAgnoYuzluk = 30 + ((agnoDortluk - 1) * 70 / 3);
        }
        if(agnoDortluk && agnoYuzluk !=30 + ((agnoDortluk - 1) * 70 / 3) ){
            updatedAgnoYuzluk = 30 + ((agnoDortluk - 1) * 70 / 3);
        }

        // TC veritabanında yoksa yeni öğrenciyi kaydet
        const newOgrenci = new ogrenci({ tc, isim, soyisim, kayitliOlduguKurum, kayitliOlduguProgram, kayitliOlduguSinif, 
            yuksekogretimeYerlestigiYil, yerlestirmedeKullanilanPuan, puanTuru, notSistemiTuru, agnoDortluk,  agnoYuzluk: updatedAgnoYuzluk, 
            basvurduguProgram, basvurduguOgretimTuru, basvurduguSinif, yabanciDilYeterlilikId });    
        await newOgrenci.save();    

        res.status(201).json(newOgrenci);
        
    } catch (error) {
        console.log(error);
        res.status(500).json({ error: "Sunucu hatası." });
    }
});

router.get("/", async (req, res) => {
    try {
        const ogrenciler = await ogrenci.find();
        res.status(200).json(ogrenciler);
        
    } catch (error) {
        console.log(error);
        res.status(500).json({ error: "Sunucu hatası." });
    }
});

router.get("/:ogrenciId", async (req, res) => {
    try {
        const ogrenciId = req.params.ogrenciId;
        const ogrenci = await ogrenci.findById(ogrenciId);

        if (!ogrenci) {
            return res.status(404).json({ error: "Öğrenci Bilgisi Bulunamadı." });
        }

        res.status(200).json(ogrenci);
        
    } catch (error) {
        console.log(error);
        res.status(500).json({ error: "Sunucu hatası." });
    }
});

router.put("/:ogrenciId", async (req, res) => {
    try {
        const ogrenciId = req.params.ogrenciId;
        const updates = req.body;

        const existingOgrenci = await ogrenci.findById(ogrenciId);

        if (!existingOgrenci) {
            return res.status(404).json({ error: "Öğrenci Bilgisi Bulunamadı." }); 
        }

        const updatedOgrenci = await ogrenci.findByIdAndUpdate(
            ogrenciId, 
            updates,
            { new: true }
        );

        res.status(200).json(updatedOgrenci);
    } catch (error) {
        console.log(error);
        res.status(500).json({ error: "Sunucu hatası." });
    }
});

router.delete("/", async (req, res) => {
    try {
        const deletedOgrenciler = await ogrenci.deleteMany({});
        
        if (deletedOgrenciler.deletedCount === 0) {
            return res.status(404).json({ error: "Silinecek öğrenci bulunamadı." });
        }

        res.status(200).json({ message: "Tüm öğrenciler başarıyla silindi." });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Sunucu hatası." });
    }
});

router.delete("/:ogrenciId", async (req, res) => {
    try {
        const ogrenciId = req.params.ogrenciId;

        const deletedOgrenci = await ogrenci.findByIdAndDelete(ogrenciId);

        if (!deletedOgrenci) {
            return res.status(404).json({ error: "Öğrenci Bilgisi Bulunamadı." });
        }

        res.status(200).json(deletedOgrenci);
    } catch (error) {
        console.log(error);
        res.status(500).json({ error: "Sunucu hatası." });
    }
});



module.exports = router;
