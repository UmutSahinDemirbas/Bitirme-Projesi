const mongoose = require("mongoose");

const tabanPuanSchema = mongoose.Schema(
    {
        tabanPuanId:[
            {type: mongoose.Schema.Types.ObjectId, ref:'tabanPuan'}
        ],
        bolumId:[
            {type: mongoose.Schema.Types.ObjectId, ref: 'bolum'}
        ],
        bolum: {type:String, required:true},
        bolumTabanPuani: { type: Number, required: true},

        kontenjan: { type: Number, required: false},

        yil: { type: Number, required: true},
    },
    { timestamps: true}
);

const tabanPuan = mongoose.model('tabanPuan', tabanPuanSchema);
module.exports = tabanPuan;