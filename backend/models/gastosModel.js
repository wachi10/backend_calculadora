const mongoose = require('mongoose')

const gastosSchema = mongoose.Schema({
    descripcion: {
        type: String,
        required: [true, "Descripcion"]
    },
    importe: {
        type: Number,
        required: [true, "Importe"]
    },
},{
    timestamps: true
})

module.exports = mongoose.model('Gasto', gastosSchema)