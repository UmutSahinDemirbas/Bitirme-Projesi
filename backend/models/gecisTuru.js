const mongoose = require("mongoose");

const gecisTuruSchema = mongoose.Schema(
    {
        gecisTuruId:[
            {type: mongoose.Schema.Types.ObjectId, ref:'gecisTuru'}
        ],
        gecisTuruIsmi: { type: String, required: true},
        
        sartlarYonetmelik: { type: String, required: true},
       
        
    },
    { timestamps: true}
);

const gecisTuru = mongoose.model('gecisTuru', gecisTuruSchema);
module.exports = gecisTuru;