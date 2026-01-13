const mongoose = require("mongoose");

const bolumSchema = mongoose.Schema(
    {
        bolumId:[
            {type: mongoose.Schema.Types.ObjectId, ref:'bolum'}
        ],
        isim : {type: String, required: true},   
    },
    { timestamps: true}
);


const bolum = mongoose.model('bolum', bolumSchema);
module.exports = bolum;