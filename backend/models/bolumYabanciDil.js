const mongoose = require("mongoose");

const bolumYabanciDilSchema = mongoose.Schema(
    {
        bolumYabanciDilId:[
            {type: mongoose.Schema.Types.ObjectId, ref:'bolumYabanciDil'}
        ],
        bolumId:[
            {type: mongoose.Schema.Types.ObjectId, ref: 'bolum'}
        ],
        yil:{ type: Number, required: true},

        yabanciDilTuru: { type: String, required: true}, 
    },
    { timestamps: true}
);

const bolumYabanciDil = mongoose.model('bolumYabanciDil', bolumYabanciDilSchema);
module.exports = bolumYabanciDil;