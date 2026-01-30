import app from "./app.js";

const envData = process.env.PORT || 8000;

app.listen(envData, (req, res) => {
  console.log(`Server is running at http://localhost:${envData}`);
});
