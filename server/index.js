const express = require("express"); //config & parameters
const cors = require("cors");
const app = express();
const port = 3005;
const db = require("./models");

const customerRouter = require("./routes/customer"); //fetch routes
const movieRouter = require("./routes/movie");
const purchaseRouter = require("./routes/purchase");
const purchaseinfoRouter = require("./routes/purchaseinfo");
const rentalRouter = require("./routes/rental");
const rentInfoRouter = require("./routes/rentinfo");

app.use(express.json()); //expressjs node launcher
app.use(cors()); //cors api access

app.use("/api/customer", customerRouter); //link
app.use("/api/movies", movieRouter);
app.use("/api/purchase", purchaseRouter);
app.use("/api/purchase_info", purchaseinfoRouter);
app.use("/api/rental", rentalRouter);
app.use("/api/rent_info", rentInfoRouter);

//test
app.get("/", (req, res) => {
  res.send("Welcome to VidHub, where videos are in the hub");
});

//terminal
db.sequelize.sync().then(() => {
  app.listen(port, () =>
    console.log(`VidHub listening on port http://localhost:${port}`)
  );
});
