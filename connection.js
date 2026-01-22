const mongoose = require("mongoose");
mongoose
  .connect(
    "mongodb+srv://varshaharikumar07_db_user:UtHT7ciJlVXNt7uJ@varshaassesment.bgsguy0.mongodb.net/blogapp?retryWrites=true&w=majority"
  )
  .then(() => {
    console.log("Connected to DB");
  })
  .catch((error) => {
    console.log("DB Connection Error:", error);
  });
