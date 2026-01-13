const express = require("express");
const router = express.Router();
const TabanPuan = require("../models/tabanPuan.js");


router.post("/", async (req, res) => {
    try {
        const { bolumId, bolum, bolumTabanPuani, yil, kontenjan } = req.body;
        
        const existingTabanPuan = await TabanPuan.findOne({ bolum, yil });

        if (existingTabanPuan) {
            // Mevcut bir kayıt varsa, güncelle
            existingTabanPuan.bolumTabanPuani = bolumTabanPuani;
            existingTabanPuan.kontenjan = kontenjan;
            await existingTabanPuan.save();
            
            res.status(200).json(existingTabanPuan); // Güncellenmiş taban puanını döndür
        } else {
            // Mevcut bir kayıt yoksa, yeni kayıt oluştur
            const newTabanPuan = new TabanPuan({ bolumId, bolum, bolumTabanPuani, yil, kontenjan });
            await newTabanPuan.save();
            
            res.status(201).json(newTabanPuan); // Yeni oluşturulan taban puanını döndür
        }
    } catch (error) {
        console.log(error);
        res.status(500).json({ error: "Server error." });
    }
});


router.get("/", async (req, res) => {
    try {
        const tabanPuanlar = await TabanPuan.find();
        res.status(200).json(tabanPuanlar);
    } catch (error) {
        console.log(error);
        res.status(500).json({ error: "Server error." });
    }
});

router.get("/:tabanPuanId", async (req, res) => {
    try {
        const tabanPuanId = req.params.tabanPuanId;
        const tabanPuan = await TabanPuan.findById(tabanPuanId);
        if (!tabanPuan) {
            return res.status(404).json({ error: "Taban Puan bilgisi Bulunamadı." });
        }
        res.status(200).json(tabanPuan);
    } catch (error) {
        console.log(error);
        res.status(500).json({ error: "Server error." });
    }
});

router.get('/:bolum/:yil', async (req, res) => {
    const { bolum, yil } = req.params;
    try {
        const foundTabanPuan = await TabanPuan.findOne({ bolum, yil });
        if (!foundTabanPuan) {
            return res.status(404).json({ message: 'Taban puanı bulunamadı.' });
        }
        res.json(foundTabanPuan);
    } catch (error) {
        console.error('Taban puanını getirirken bir hata oluştu:', error);
        res.status(500).json({ message: 'Taban puanı getirilirken bir hata oluştu.' });
    }
});

router.put("/:tabanPuanId", async (req, res) => {
    try {
        const tabanPuanId = req.params.tabanPuanId;
        const updates = req.body;
        const existingTabanPuan = await TabanPuan.findById(tabanPuanId);
        if (!existingTabanPuan) {
            return res.status(404).json({ error: "Taban Puan Bilgisi Bulunamadı." });
        }
        const updatedTabanPuan = await TabanPuan.findByIdAndUpdate(
            tabanPuanId,
            updates,
            { new: true }
        );
        res.status(200).json(updatedTabanPuan);
    } catch (error) {
        console.log(error);
        res.status(500).json({ error: "Server error." });
    }
});
router.put("/:tabanPuanId", async (req, res) => {
    try {
        const tabanPuanId = req.params.tabanPuanId;
        const updates = req.body;
        
        // Belirtilen taban puan ID'siyle bir kayıt bul
        let existingTabanPuan = await TabanPuan.findById(tabanPuanId);
        
        // Eğer kayıt bulunamazsa, yeni bir taban puan oluştur
        if (!existingTabanPuan) {
            const { bolumId, bolum, bolumTabanPuani, yil, kontenjan } = req.body;
            existingTabanPuan = new TabanPuan({ bolumId, bolum, bolumTabanPuani, yil, kontenjan });
        }

        // Güncelleme yap
        const updatedTabanPuan = await existingTabanPuan.save();
        
        res.status(200).json(updatedTabanPuan);
    } catch (error) {
        console.log(error);
        res.status(500).json({ error: "Server error." });
    }
});


router.delete("/:tabanPuanId", async (req, res) => {
    try {
        const tabanPuanId = req.params.tabanPuanId;
        const deletedTabanPuan = await TabanPuan.findByIdAndRemove(tabanPuanId);
        if (!deletedTabanPuan) {
            return res.status(404).json({ error: "Taban Puan Bilgisi Bulunamadı." });
        }
        res.status(200).json(deletedTabanPuan);
    } catch (error) {
        console.log(error);
        res.status(500).json({ error: "Server error." });
    }
});

module.exports = router;
