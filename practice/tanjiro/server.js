const dotenv = require("dotenv");
const connectDatabase = require("./src/config/database");
const app = require("./src/app");

dotenv.config();
connectDatabase();


app.listen(3000, () => {
  console.log("Server is running on port 3000");
});
