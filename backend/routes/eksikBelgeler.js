const express = require("express");
const router = express.Router();
const eksikBelgeler = require("../models/eksikBelge.js");

// CREATE
router.post("/", async (req, res) => {
    try {
        const { isim } = req.body;

        const newEksikBelgeler = new eksikBelgeler({ isim });
        await newEksikBelgeler.save();

        res.status(201).json(newEksikBelgeler);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Server error." });
    }
});

// READ-ALL
router.get("/", async (req, res) => {
    try {
        const allEksikBelgeler = await eksikBelgeler.find();
        res.status(200).json(allEksikBelgeler);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Server error." });
    }
});

// READ-SINGLE
router.get("/:id", async (req, res) => {
    try {
        const { id } = req.params;
        const singleEksikBelgeler = await eksikBelgeler.findById(id);
        if (!singleEksikBelgeler) {
            return res.status(404).json({ error: "Eksik Belge Bilgisi Bulunamadı." });
        }
        res.status(200).json(singleEksikBelgeler);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Server error." });
    }
});

// UPDATE
router.put("/:id", async (req, res) => {
    try {
        const { id } = req.params;
        const { isChecked } = req.body;

        const updatedEksikBelgeler = await eksikBelgeler.findByIdAndUpdate(id, { isChecked }, { new: true });

        if (!updatedEksikBelgeler) {
            return res.status(404).json({ error: "Eksik Belge Bilgisi Bulunamadı." });
        }

        res.status(200).json(updatedEksikBelgeler);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Server error." });
    }
});

// DELETE
router.delete("/:id", async (req, res) => {
    try {
        const { id } = req.params;

        const deletedEksikBelgeler = await eksikBelgeler.findByIdAndRemove(id);

        if (!deletedEksikBelgeler) {
            return res.status(404).json({ error: "Eksik Belge Bilgisi Bulunamadı." });
        }

        res.status(200).json(deletedEksikBelgeler);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Server error." });
    }
});

module.exports = router;
