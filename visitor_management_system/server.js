// IMPORT REQUIRED MODULES

const express = require('express'); //TO CREATE SERVER AND APIs
const morgan = require('morgan'); //SHOW LOGS OF HTTP REQUESTS IN THE CONSOLE
const dotenv = require('dotenv'); //READ SECRET KEYS FROM .ENV FILE
const mySqlPool = require('./config/db');

//LOAD ENVIRONMENT VARIABLES (PORT) FROM .ENV FILE
dotenv.config();


//CREATE EXPRESS APPLICATION
const app = express();

// MIDDLEWARE


// TO READ JSON DATA FROM INCOMING REQUESTS
app.use(express.json());

// LOGS REQUEST DETAILS ( METHOD, URL, TIME ) IN THE CONSOLE
app.use(morgan('dev'));


// ROUTES

app.use("/api/v1/visitor", require("./routes/visitorRoutes")); //1
app.use("/api/v1/department", require("./routes/departmentRoutes"));
app.use("/api/v1/rfid", require("./routes/rfidTokenRoutes"));
app.use("/api/v1/checkInOut", require("./routes/checkInOutRoutes"));
app.use("/api/v1/appointment", require("./routes/appointmentRoutes"));  //5
app.use("/api/v1/notification", require("./routes/notificationRoutes"));
app.use("/api/v1/blacklist", require("./routes/blacklistRoutes"));
app.use("/api/v1/restrictedAccessAttempt", require("./routes/restrictedAccessAttemptRoutes"));
app.use("/api/v1/visitorRestriction", require("./routes/visitorRestrictionRoutes"));
app.use("/api/v1/restrictedNotification", require("./routes/restrictedNotificationRoutes"));  //10
app.use("/api/v1/blacklistVisitor", require("./routes/blacklistVisitorRoutes"));




//  TO CHECK WHETHER SERVER IS WORKING
app.get('/test',  (req, res) => {
    res.status(200).send('Hello World')
});


const PORT = process.env.PORT || 8080;


// CHECK IF DATABASE IS CONNECTED

mySqlPool.query('SELECT 1').then(() => {

    console.log('My SQL DB is connected!');

    app.listen(PORT, () => {
        console.log(`Server started on port ${process.env.PORT}`);
    });
}).catch((err) => {
    console.log(err);
})

