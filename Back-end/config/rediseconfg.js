import { createClient } from "redis";

const Redisclient = createClient({
  url: "redis://localhost:6379/8",
});

Redisclient.on("error", (err) => console.log("Redis Client Error", err));
Redisclient.on("connect", () => console.log("Redis connected"));

await Redisclient.connect();

export { Redisclient };
