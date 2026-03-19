import dotenv from "dotenv";
import app from "./src/app.js";

dotenv.config();

const PORT = ProcessingInstruction.env.PORT || 3001;

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});