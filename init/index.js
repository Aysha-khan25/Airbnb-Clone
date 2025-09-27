const mongoose = require("mongoose");
const initData = require("./data.js");
const Listing = require("../models/listing.js");

const MONGO_URL ="mongodb://127.0.0.1:27017/AIRBNB";

async function main() {
    try {
        await mongoose.connect(MONGO_URL);
        console.log("connected to DB");
        await initDB();
    } catch (err) {
        console.log(err);
    } finally {
        mongoose.connection.close();
    }
}

const initDB = async () => {
    await Listing.deleteMany({});
    const seededData = initData.data.map(obj => ({
        ...obj,
        owner: "68d6ac741919c7f8c8eec4a9" // make sure this ObjectId exists in User collection
    }));
    await Listing.insertMany(seededData);
    console.log("Data was initialized");
};

main();
