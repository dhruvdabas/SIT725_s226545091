const mongoose = require('mongoose');

const PlantSchema = new mongoose.Schema({
    name: { type: String, required: true },
    scientificName: { type: String, required: true },
    image: { type: String, default: 'images/default-plant.svg' },
    light: { type: String, required: true },
    waterEveryDays: { type: Number, required: true, min: 1 },
    careLevel: { type: String, enum: ['Easy', 'Medium', 'Hard'], default: 'Easy' },
    petSafe: { type: Boolean, default: false },
    careTip: { type: String, required: true }
});

const Plant = mongoose.model('Plant', PlantSchema);

module.exports = Plant;
