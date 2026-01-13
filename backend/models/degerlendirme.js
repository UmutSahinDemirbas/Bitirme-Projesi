const mongoose = require("mongoose");

const degerlendirmeSchema = mongoose.Schema(
    {
        degerlendirmeId:[
            {type: mongoose.Schema.Types.ObjectId, ref:'degerlendirme'}
        ],
        basvuruId: {type: mongoose.Schema.Types.ObjectId, ref: 'basvuru'}, 

        eksikBelgeId:{type: mongoose.Schema.Types.ObjectId, ref: 'eksikBelge'},

        sonuc: { type: String, required: true},

        yorumlar: { type: String, required: true},

        onayRed: { type: String, required: true},
    },
    { timestamps: true}
);

const degerlendirme = mongoose.model('degerlendirme', degerlendirmeSchema);
module.exports = degerlendirme;