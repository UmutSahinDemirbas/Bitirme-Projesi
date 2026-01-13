const mongoose = require("mongoose");
const eksikBelgelerSchema = mongoose.Schema(
    {
       eksikBelgelerId:{type:mongoose.Schema.Types.ObjectId, ref:"eksikBelgeler"},
       
       isim: {type:String, required: true},

       isChecked: { type: Boolean, default: false }
        
    },
    { timestamps: true}
);

const eksikBelgeler = mongoose.model('eksikBelgeler', eksikBelgelerSchema);
module.exports = eksikBelgeler;