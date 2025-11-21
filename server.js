import express from "express";
import { config } from "dotenv";
import twilio from "twilio";

config();
const app = express();

// Twilio client
const client = twilio(process.env.TWILIO_SID, process.env.TWILIO_TOKEN);

app.get("/send", async (req, res) => {
  try {
    await client.messages.create({
      from: `whatsapp:${process.env.TWILIO_WHATSAPP}`,  // twilio number
      to: `whatsapp:${process.env.MY_NUMBER}`,          // your number
      body: "🔔 Daily interview reminder: Message ChatGPT now!",
    });

    res.send("Message sent!");git 
  } catch (err) {
    console.error(err);
    res.status(500).send("Error sending message");
  }
});

// Start server
app.listen(3000, () => console.log("Bot running on port 3000"));
