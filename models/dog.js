const mongoose = require("mongoose");

const dogSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },

    breed: {
        type: String,
        required: true
    },

    age: {
        type: Number,
        required: true
    },

    gender: {
        type: String,
        enum: ["Male", "Female"],
        required: true
    },

    description: {
        type: String
    },

    image: {
        type: String
    }
}, {
    timestamps: true
});

module.exports = mongoose.model("Dog", dogSchema);