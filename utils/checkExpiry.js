import PantryItem from "../models/PantryItem.js";
import User from "../models/User.js";
import { transporter } from "../config/email.js";
import cron from "node-cron";

export const scheduleExpiryCheck = () => {
  cron.schedule("0 9 * * *", async () => {
    const now = new Date();
    const soon = new Date();
    soon.setDate(now.getDate() + 3);

    const expiring = await PantryItem.find({ expiry: { $lte: soon } }).populate("userId");
    for (const item of expiring) {
      const user = await User.findById(item.userId);
      await transporter.sendMail({
        from: process.env.EMAIL_USER,
        to: user.email,
        subject: "Pantry Item Expiring Soon",
        text: `Hey ${user.name}, your item "${item.name}" is expiring on ${item.expiry.toDateString()}.`
      });
    }

    console.log(`📬 Checked expiries — ${expiring.length} notifications sent.`);
  });
};