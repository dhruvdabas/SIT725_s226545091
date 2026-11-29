const mongoose = require('mongoose');
const Plant = require('./models/plant');

const mongoUri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/plantCareDB';

async function checkDb() {
    try {
        await mongoose.connect(mongoUri);
        const db = mongoose.connection.db;
        const collections = await db.listCollections().toArray();
        console.log('Database: ' + db.databaseName);
        console.log('Collections: ' + collections.map(c => c.name).join(', '));

        const plants = await Plant.find({}).lean();
        console.log('Documents in plants: ' + plants.length);
        console.table(plants.map(p => ({
            _id: String(p._id),
            name: p.name,
            scientificName: p.scientificName,
            waterEveryDays: p.waterEveryDays,
            petSafe: p.petSafe
        })));
    } catch (err) {
        console.error('Check failed: ' + err.message);
        process.exitCode = 1;
    } finally {
        await mongoose.disconnect();
    }
}

checkDb();
