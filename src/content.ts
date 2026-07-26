import { getCurrentJobDescription } from "./parser";
import { analyzeJob } from "./filter";

console.log("[JobMatch AI] Loaded");

setTimeout(() => {
  console.log("[JobMatch AI] Timer fired");

  const description = getCurrentJobDescription();

  const result = analyzeJob(description);

  console.log("[JobMatch AI] Result:", result);

  const badge = document.createElement("div");
  badge.id = "jobmatch-ai-badge";
  badge.textContent = result;

  badge.style.position = "fixed";
  badge.style.top = "20px";
  badge.style.right = "20px";
  badge.style.zIndex = "2147483647";
  badge.style.background = "red";
  badge.style.color = "white";
  badge.style.padding = "20px";
  badge.style.fontSize = "20px";

  document.body.appendChild(badge);

  console.log("[JobMatch AI] Badge added");
}, 3000);