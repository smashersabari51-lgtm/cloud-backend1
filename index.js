const express = require("express");
const ProductRoute = require("./routes/productRoute")
const dotenv = require("dotenv");
const connectdb = require("./config/db");
const cors = require("cors");

dotenv.config();
connectdb();
const app = express();

const allowedOrigins = [
    'http://localhost:5173',
    'http://localhost:3000',
    'http://3.108.59.158:3000',
    'http://13.203.232.154:3000',
    'http://3.108.59.158',
    'http://13.203.232.154',
    '*'
];

app.use(cors({
    origin: function(origin, callback) {
        if (!origin || allowedOrigins.includes(origin) || allowedOrigins.includes('*')) {
            callback(null, true);
        } else {
            callback(null, true);
        }
    },
    credentials: true
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/api", ProductRoute);
const PORT = process.env.PORT || 5001;
app.listen(PORT, () => {
    console.log("Server is running on port " + PORT);
});



