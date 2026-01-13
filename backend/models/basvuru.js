const mongoose = require("mongoose");
// id atamasını mongodb otomatik olarak yapıyor o yüzden tanımlamaya gerk yok.
const basvuruSchema = mongoose.Schema(
    {
        basvuruId:[
            {type: mongoose.Schema.Types.ObjectId, ref:'basvuru'}
        ],
        ogrenciId:{type: mongoose.Schema.Types.ObjectId, ref: 'ogrenci'}, 

        bolumId:{type: mongoose.Schema.Types.ObjectId, ref: 'bolum'},

        gecisTuruId:{type: mongoose.Schema.Types.ObjectId, ref: 'gecisTuru'},
        
        kayitliOlduguProgram: {type: String, required: true},

        basvuruPuani: {type: Number, required: true},
        
    },
    { timestamps: true}
);

const basvuru = mongoose.model('basvuru', basvuruSchema);
module.exports = basvuru;