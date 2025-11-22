const express = require("express");
const bodyParser = require("body-parser");
require("dotenv").config();
const whatsappRoutes = require("./routes/whatsapp");

const app = express();
app.use(bodyParser.urlencoded({ extended: false }));

app.use("/", whatsappRoutes);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`PNR WhatsApp bot running on port ${PORT}`);
});
