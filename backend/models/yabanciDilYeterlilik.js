const mongoose = require("mongoose");

const yabanciDilYeterlilikSchema = mongoose.Schema(
    {
        yabanciDilYeterlilikId:[
            {type: mongoose.Schema.Types.ObjectId, ref:'yabanciDilYeterlilik'}
        ],
        ogrenciId:[
            {type: mongoose.Schema.Types.ObjectId, ref: 'ogrenci'}
        ],  

        muafiyetDurumu: { type: String, required: true},

        sinavSonucu: { type: Number, required: true},

        sinavTuru: { type: String, required: true},

        yeterlilikSonucu: { type: String, required: true},
    },
    { timestamps: true}
);

const yabanciDilYeterlilik = mongoose.model('yabanciDilYeterlilik', yabanciDilYeterlilikSchema);
module.exports = yabanciDilYeterlilik;