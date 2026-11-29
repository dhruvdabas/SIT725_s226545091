const mongoose = require('mongoose');
const Plant = require('./models/plant');

const mongoUri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/plantCareDB';

const samplePlants = [
    {
        name: "Monstera",
        scientificName: "Monstera deliciosa",
        image: "images/monstera.svg",
        light: "Bright, indirect light",
        waterEveryDays: 7,
        careLevel: "Easy",
        petSafe: false,
        careTip: "Water when the top 5 cm of soil is dry and wipe the big leaves to keep them dust free."
    },
    {
        name: "Snake Plant",
        scientificName: "Dracaena trifasciata",
        image: "images/snake-plant.svg",
        light: "Low to bright light",
        waterEveryDays: 14,
        careLevel: "Easy",
        petSafe: false,
        careTip: "Let the soil dry out fully between waterings and never let it sit in water."
    },
    {
        name: "Aloe Vera",
        scientificName: "Aloe vera",
        image: "images/aloe-vera.svg",
        light: "Bright light with some direct sun",
        waterEveryDays: 14,
        careLevel: "Easy",
        petSafe: false,
        careTip: "Use sandy, fast-draining soil and water deeply but rarely."
    },
    {
        name: "Peace Lily",
        scientificName: "Spathiphyllum wallisii",
        image: "images/peace-lily.svg",
        light: "Medium to low, indirect light",
        waterEveryDays: 7,
        careLevel: "Medium",
        petSafe: false,
        careTip: "Its leaves droop when it is thirsty. Keep the soil lightly moist, not soggy."
    },
    {
        name: "Golden Pothos",
        scientificName: "Epipremnum aureum",
        image: "images/pothos.svg",
        light: "Low to bright, indirect light",
        waterEveryDays: 10,
        careLevel: "Easy",
        petSafe: false,
        careTip: "Trim long vines to keep it bushy. Cuttings root easily in a glass of water."
    },
    {
        name: "Spider Plant",
        scientificName: "Chlorophytum comosum",
        image: "images/spider-plant.svg",
        light: "Bright, indirect light",
        waterEveryDays: 7,
        careLevel: "Easy",
        petSafe: true,
        careTip: "Brown leaf tips often come from tap water. Rainwater or filtered water helps."
    }
];

async function seed() {
    try {
        await mongoose.connect(mongoUri);
        console.log('Connected to MongoDB: ' + mongoose.connection.name);

        const removed = await Plant.deleteMany({});
        console.log(removed.deletedCount + ' old plants removed');

        const inserted = await Plant.insertMany(samplePlants);
        console.log(inserted.length + ' sample plants inserted into the "plants" collection');
    } catch (err) {
        console.error('Seeding failed: ' + err.message);
        process.exitCode = 1;
    } finally {
        await mongoose.disconnect();
    }
}

seed();
