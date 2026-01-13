const mongoose = require("mongoose");

const ogrenciSchema = mongoose.Schema(
    {
        ogrenciId:[
            {type: mongoose.Schema.Types.ObjectId, ref:'ogrenci'}
        ],
    
        tc: { type: String, required: false},

        isim: { type: String, required: true},

        soyisim: { type: String, required: true},

        kayitliOlduguKurum: { type: String, required: true},

        kayitliOlduguProgram: { type: String, required: true},

        kayitliOlduguSinif: { type: Number, required: true},

        yuksekogretimeYerlestigiYil: { type: Number, required: true},

        yerlestirmedeKullanilanPuan: { type: Number, required: true},

        puanTuru: { type: String, required: true},

        notSistemiTuru: { type: String, required: true},

        agnoDortluk: { type: Number, required: true},

        agnoYuzluk: { type: Number, required: true},

        basvurduguProgram: { type: String, required: true},

        basvurduguOgretimTuru: { type: String, required: true},

        basvurduguSinif: { type: Number, required: true},

        yabanciDilYeterlilikId:[
            {type: mongoose.Schema.Types.ObjectId, ref: 'yabanciDilYeterlilik', required: false}
        ],

    },
    { timestamps: true}
);

const ogrenci = mongoose.model('ogrenci', ogrenciSchema);
module.exports = ogrenci;