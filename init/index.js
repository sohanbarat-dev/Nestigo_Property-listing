const mongoose = require("mongoose");
const initData = require("./data.js");
const Listing = require("../Models/listing.js");

const mongo_URL = "mongodb://127.0.0.1:27017/Nestigo";

const initdb = async () => {
    try {
        await Listing.deleteMany({});
        await Listing.insertMany(initData.data);
        console.log("data was initialized.");
    } catch (e) {
        console.log("Error during initdb:", e);
    }
};

async function main() {
    try {
        await mongoose.connect(mongo_URL);
        console.log("connected to db.");
        await initdb();
        mongoose.connection.close(); // Optional: close after done
    } catch (err) {
        console.log("DB connection error:", err);
    }
}

main();
