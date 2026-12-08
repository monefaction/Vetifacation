import fs from "node:fs";
import path from "node:path";

const major = Number(process.versions.node.split(".")[0]);
if (major !== 22) {
  console.error(`Vetifaction needs Node.js 22.x for production builds (found ${process.version}).`);
  console.error("Install Node.js 22 and re-open the terminal before running npm run build.");
  process.exit(1);
}

const nextDir = path.join(process.cwd(), ".next");
if (fs.existsSync(nextDir)) {
  try {
    fs.rmSync(nextDir, { recursive: true, force: true, maxRetries: 3, retryDelay: 200 });
    console.log("Removed previous .next build output to prevent stale-manifest/module errors.");
  } catch (error) {
    console.error("Cannot remove the old .next output. Stop any Next.js dev/start servers and retry.");
    console.error(error);
    process.exit(1);
  }
}
console.log("Node.js 22 verified; clean Next.js production build may begin.");
