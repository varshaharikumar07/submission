const express = require("express");
const cors = require("cors");
const BlogModel = require("./model");   
require("./connection");                 

const app = express();
const PORT = 3001;

app.use(express.json());
app.use(cors());
app.post("/add", async (req, res) => {
  try {
    const result = await BlogModel(req.body).save();
    res.send({ message: "Blog Added Successfully", data: result });
  } catch (error) {
    console.log(error);
    res.status(500).send("Error saving data");
  }
});
app.get("/get", async (req, res) => {
  try {
    let data = await BlogModel.find();
    res.send(data);
  } catch (error) {
    console.log(error);
    res.status(500).send("Error fetching data");
  }
});
app.delete("/delete/:id", async (req, res) => {
  try {
    const id = req.params.id;
    await BlogModel.findByIdAndDelete(id);
    res.send({ message: "Blog Deleted Successfully" });
  } catch (error) {
    console.log(error);
    res.status(500).send({ message: "Error deleting blog", error });
  }
});
app.put("/update/:id", async (req, res) => {
  try {
    const id = req.params.id;
    await BlogModel.findByIdAndUpdate(id, req.body);
    res.send({ message: "Blog Updated Successfully" });
  } catch (error) {
    console.log(error);
    res.status(500).send({ message: "Error updating blog", error });
  }
});

app.listen(PORT, () => {
  console.log(`${PORT} is up and running`);
});
