import fs from "fs";

// Simple .env parser
const envContent = fs.readFileSync(".env", "utf8");
envContent.split("\n").forEach((line) => {
  const match = line.match(/^([^=]+)=(.*)$/);
  if (match) {
    const key = match[1].trim();
    const val = match[2].trim().replace(/^"(.*)"$/, "$1");
    process.env[key] = val;
  }
});

import { sendPasswordResetEmail } from "../src/lib/email";

async function main() {
  console.log("Sending test email with RESEND_API_KEY:", process.env.RESEND_API_KEY?.slice(0, 8) + "...");
  const res = await sendPasswordResetEmail({
    to: "moparapairayatbd@gmail.com",
    resetUrl: "http://localhost:3000/reset-password?token=test_verification_token",
  });
  console.log("TEST EMAIL RESULT:", res);
}

main().catch(console.error);
