import express from 'express';
import { configDotenv } from 'dotenv';
import mongoose from 'mongoose';
import { log } from "console";

configDotenv();
const app = express();
const PORT = process.env.PORT || 4000;




(async () => {

  try {

    await mongoose.connect(process.env.MONGO_URL);
    const state = await mongoose.connection.readyState;

    if (state == 0) {
      log("DB connection disconnected");
    } else if (state == 1) {
      log("MongoDB is Connected!");
    } else if (state == 2) {
      log("MongoDB is Connecting...");
    } else if (state == 3) {
      log("MongoDB is disconnecting...");
    } else if (state == 99) {
      log("MongoDB Connection is uninitialized");
    }

    app.listen(PORT, () => {
      log(`Application Successfully Running on ${PORT}....`);

    });

  } catch (error) {
    log("Error occur while connecting with database");
    log(error);
  }

})();
