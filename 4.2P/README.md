# 4.2P – Add a Database (Plant Care Guide)

SIT725 Applied Software Engineering, Task 4.2P.

This task continues my 3.2P **Plant Care Guide**. I followed the approach from the Week 4 practical ("SIT 725 Prac 4 Databases"): **MongoDB** stores the data, **Mongoose** connects to it, and the data and its functions now live on the **Express server**. The page no longer uses a hard-coded array. It reads the plants from the database through a REST API and adds new plants through the API too.

As the task sheet asks, this is my own version, not a copy of the prac code:

| | Prac 4 example | My 4.2P version |
|---|---|---|
| Domain | Kittens / projects | House plants |
| Database | `myprojectDB` | `plantCareDB` |
| Model / collection | `Project` / `projects` | `Plant` / `plants` |
| Fields | `title`, `image`, `link`, `description` | `name`, `scientificName`, `image`, `light`, `waterEveryDays`, `careLevel`, `petSafe`, `careTip` |
| Sample data | Kitten 1–6 | 6 house plants (Monstera, Snake Plant, Aloe Vera, Peace Lily, Golden Pothos, Spider Plant) |
| Routes | `GET /api/projects` | `GET /api/plants` and `POST /api/plants` |

## What changed from 3.2P

- **Database added.** `server.js` connects to MongoDB with `mongoose.connect('mongodb://127.0.0.1:27017/plantCareDB')` and logs `Connected to MongoDB` when it is ready.
- **Schema and model.** `models/plant.js` defines the `Plant` schema. It uses String, Number, Boolean and enum fields, and marks the important ones as required.
- **Functions moved to the server.**
  - `GET /api/plants` replaces the old static `plantList` array with `Plant.find({})` (sorted by name).
  - `POST /api/plants` takes the form data, builds a `Plant` and saves it with `plant.save()`.
- **Seeding.** `seed.js` (run with `npm run seed`) clears the `plants` collection and inserts my 6 sample plants. The prac's optional seed file does the same job.
- **Front end.** The "Add a Plant" modal form sends the new plant to `POST /api/plants`. A toast shows the result and the cards reload from the database. Each card shows the name, scientific name and care level. The card reveal shows light, watering, a pet-safety badge and a care tip.

## REST API

| Method | URL | Body | Response |
|--------|-----|------|----------|
| GET | `/api/plants` | – | `200` `{ statusCode: 200, data: [ ...plants ], message: "Success" }` |
| POST | `/api/plants` | JSON plant object | `201` `{ statusCode: 201, data: plant, message: "Plant added successfully" }`, or `400` with the validation error message |

Example plant document:

```json
{
  "name": "Spider Plant",
  "scientificName": "Chlorophytum comosum",
  "image": "images/spider-plant.svg",
  "light": "Bright, indirect light",
  "waterEveryDays": 7,
  "careLevel": "Easy",
  "petSafe": true,
  "careTip": "Brown leaf tips often come from tap water. Rainwater or filtered water helps."
}
```

## Folder structure

```
4.2P/
├── server.js            Express server, MongoDB connection, GET + POST /api/plants
├── seed.js              inserts the sample plants into plantCareDB.plants
├── check-db.js          prints what is stored in plantCareDB.plants
├── models/
│   └── plant.js         Mongoose schema and model (Plant)
├── package.json         scripts (start, seed) and dependencies (express, mongoose)
├── public/
│   ├── index.html       Materialize page (navbar, banner, Add a Plant modal, cards)
│   ├── css/styles.css   custom styles
│   ├── js/scripts.js    jQuery: GET plants, build cards, POST new plant
│   └── images/          my own SVG plant images
└── screenshots/         evidence of the app running
```

## How to run

You need [Node.js](https://nodejs.org/) and [MongoDB Community Server](https://www.mongodb.com/try/download/community) running locally on port 27017. On Windows, install it as a Windows Service, then check in `services.msc` that **MongoDB** is **Running**.

```bash
cd 4.2P
npm install
npm run seed     # optional: adds the 6 sample plants
npm start
```

On Windows PowerShell, if `npm` is blocked by the script execution policy, use `npm.cmd` instead (for example `npm.cmd start`).

The terminal shows:

```
App listening to: 3000
Connected to MongoDB: plantCareDB
```

Open <http://localhost:3000> for the app, or <http://localhost:3000/api/plants> for the JSON.

To use a different MongoDB (for example Atlas), set the `MONGODB_URI` environment variable before running `npm start` / `npm run seed`.

### Check the data in the database

- **npm script:** `npm run check-db` prints the database name, its collections and every document in `plants`
- **mongosh:** `use plantCareDB` then `db.plants.find().pretty()`
- **MongoDB Compass:** connect to `mongodb://localhost:27017`, open `plantCareDB` → `plants`

## Screenshots

| File | Shows |
|------|-------|
| `01-home-page.jpg` | Home page: navbar, heading, banner |
| `02-cards-from-mongodb.jpg` | "6 plants loaded from MongoDB" and the plant cards built from `GET /api/plants` |
| `03-card-reveal-details.jpg` | Card reveal with light, watering, pet-safety badge and care tip |
| `04-add-plant-form.jpg` | "Add a new plant" modal form filled in |
| `05-plant-saved-to-db.jpg` | After submit: "Plant added successfully" toast and 7 plants loaded |
| `06-persisted-after-restart.jpg` | After restarting the server, the new ZZ Plant is still there (it is stored in MongoDB) |
| `07-get-api-plants-json.jpg` | JSON response of `GET /api/plants` from the database |
| `08-terminal-npm-start.png` | Terminal: `npm start` shows `App listening to: 3000` and `Connected to MongoDB: plantCareDB` |
| `09-mongodb-plants-collection.png` | Terminal: `npm run check-db` lists the 7 documents stored in the `plants` collection |
| `10-git-commit-push.png` | Terminal: `git add`, `git commit` and `git push` of the 4.2P work to GitHub, then `git log` |
| `11-github-4.2P-folder.jpg` | The 4.2P folder on GitHub after the push |
