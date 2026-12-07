// Note: For connecting Node.js to DB, use Mongoose
const mongoose = require("mongoose");

require("dotenv").config();

const dbConnect = () => {
    return mongoose.connect(process.env.DATABASE_URL)
    .then(() => {
        console.log("Database Connected Successfully");
    })
    .catch((error) => {
        console.log("Database Connection Failed");
        console.error(error.message);
        process.exit(1);
    });
};

module.exports = dbConnect;

// process.exit(1); 
// Node.js का एक built-in method है, जिसका इस्तेमाल running Node.js application को तुरंत बंद (terminate) करने के लिए किया जाता है।