var express = require("express")
var app = express()
var port = process.env.PORT || 3000
const mongoose = require('mongoose');
const Plant = require('./models/plant');

app.use(express.static(__dirname + '/public'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

const mongoUri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/plantCareDB';

mongoose.connect(mongoUri);

mongoose.connection.on('connected', () => {
    console.log('Connected to MongoDB: ' + mongoose.connection.name);
});

mongoose.connection.on('error', (err) => {
    console.log('MongoDB connection error: ' + err.message);
});

app.get('/api/plants', async (req, res) => {
    try {
        const plants = await Plant.find({}).sort({ name: 1 });
        res.json({ statusCode: 200, data: plants, message: "Success" });
    } catch (err) {
        res.status(500).json({ statusCode: 500, message: err.message });
    }
});

app.post('/api/plants', async (req, res) => {
    try {
        const { name, scientificName, image, light, waterEveryDays, careLevel, petSafe, careTip } = req.body;
        const plant = new Plant({
            name,
            scientificName,
            image: image || undefined,
            light,
            waterEveryDays,
            careLevel,
            petSafe: petSafe === true || petSafe === 'true',
            careTip
        });
        await plant.save();
        console.log("New plant added: " + plant.name);
        res.status(201).json({ statusCode: 201, data: plant, message: "Plant added successfully" });
    } catch (err) {
        res.status(400).json({ statusCode: 400, message: err.message });
    }
});

app.listen(port, () => {
    console.log("App listening to: " + port)
})
