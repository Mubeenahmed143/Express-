import mongoose from "mongoose";
const db ="mongodb+srv://Watchhub:aptech123+@aptechzindabad.ytlawcy.mongodb.net/sample_mflix?retryWrites=true&w=majority&appName=Cluster0";
mongoose.set("strictQuery", true, "useNewUrlParser", true);

const connectDB = async () => {
  try {
    await mongoose.connect(db);
    console.log("MongoDB is Connected...");
  } catch (err) {
    console.error(err.message);
    process.exit(1);
  }
};
export default connectDB