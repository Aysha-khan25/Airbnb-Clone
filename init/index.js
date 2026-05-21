require("dotenv").config();
const mongoose = require("mongoose");
const initData = require("./data.js");
const Listing = require("../models/listing.js");
const User = require("../models/user.js");

const MONGO_URL = process.env.ATLASDB_URL;

async function main() {
  await mongoose.connect(MONGO_URL);
  console.log("Connected to DB");
  await initDB();
  mongoose.connection.close();
}

const initDB = async () => {
  await Listing.deleteMany({});

  const user = await User.findOne();

  const seededData = initData.data.map(obj => ({
    ...obj,
    owner: user._id
  }));

  await Listing.insertMany(seededData);
  console.log("Data was initialized");
};

main();