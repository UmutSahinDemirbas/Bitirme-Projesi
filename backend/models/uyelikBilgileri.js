const mongoose = require("mongoose");

const uyelikBilgileriSchema = mongoose.Schema(
    {
        uyelikBilgileriId:[
            {type: mongoose.Schema.Types.ObjectId, ref:'uyelikBilgileri'}
        ],
  
       isim: { type: String, required: true},

       soyisim: { type: String, required: true},

       ePosta: { type: String, required: false},

       sicilNo: { type: Number, reuired: true},

       sifre: {type: String, required: true},

       bolumId:[
        {type: mongoose.Schema.Types.ObjectId, ref: 'bolum'}
       ],

       unvan: { type: String, required: false},
       
       role: {type: String, default:"user", enum: ["user", "admin"]},
    },
    { timestamps: true}
);

const uyelikBilgileri = mongoose.model('uyelikBilgileri', uyelikBilgileriSchema);
module.exports = uyelikBilgileri;