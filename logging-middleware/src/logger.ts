// logger.ts
import fetch from "node-fetch";

const BASE_URL = "http://20.244.56.144/evaluation-service/logs";
const ACCESS_TOKEN = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiJzYWhhbnVhY2hhcnlhQGdtYWlsLmNvbSIsImV4cCI6MTc1NjcwMzI3MSwiaWF0IjoxNzU2NzAyMzcxLCJpc3MiOiJBZmZvcmQgTWVkaWNhbCBUZWNobm9sb2dpZXMgUHJpdmF0ZSBMaW1pdGVkIiwianRpIjoiODIzZGU1ZTgtMmUyZS00MWU4LWIyMTYtZTY1NzkwZDM5Y2RlIiwibG9jYWxlIjoiZW4tSU4iLCJuYW1lIjoic2FoYW5hIG0iLCJzdWIiOiI0OWU3ZDdhYy1mNWNhLTRhZDctYjExZi01YzNjYjM4NWRmNTQifSwiZW1haWwiOiJzYWhhbnVhY2hhcnlhQGdtYWlsLmNvbSIsIm5hbWUiOiJzYWhhbmEgbSIsInJvbGxObyI6InIyMmVmMTc2IiwiYWNjZXNzQ29kZSI6Ik5KTUtEVyIsImNsaWVudElEIjoiNDllN2Q3YWMtZjVjYS00YWQ3LWIxMWYtNWMzY2IzODVkZjU0IiwiY2xpZW50U2VjcmV0IjoiTlRzWmZUYUhYY1dwQ3hRYyJ9.mcrBWd7gaXiAVFWyMCYxJsXIkjj1cE-8-TbCo4LpW1M; // replace with token from /auth

export async function Log(
  stack: "backend" | "frontend",
  level: "debug" | "info" | "warn" | "error" | "fatal",
  pkg: string,
  message: string
) {
  const logPayload = { stack, level, package: pkg, message };

  try {
    const response = await fetch(BASE_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${ACCESS_TOKEN}`,
      },
      body: JSON.stringify(logPayload),
    });

    const data = await response.json();
    console.log("Log response:", data);
  } catch (err) {
    console.error("Failed to send log:", err);
  }
}
