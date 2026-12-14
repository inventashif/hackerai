const $ = (id) => document.getElementById(id);
let running = false;
let totals;
function update() {
  $("metrics").textContent = [
    "Completed requests   " + totals.count,
    "Failed responses     " + totals.errors,
    "Over one second      " + totals.slow,
    "Mean response time   " +
      Math.round(totals.ms / Math.max(1, totals.timed)) +
      " ms",
    "Decoded content      " + (totals.bytes / 1048576).toFixed(2) + " MB",
  ].join("\n");
  $("save").disabled = !totals.count;
}
function reset() {
  totals = { count: 0, errors: 0, slow: 0, ms: 0, timed: 0, bytes: 0 };
  update();
}
function collect(entry) {
  if (!running) return;
  totals.count++;
  if (!entry.response.status || entry.response.status >= 400) totals.errors++;
  if (entry.time >= 0) {
    totals.timed++;
    totals.ms += entry.time;
  }
  if (entry.time > 1000) totals.slow++;
  totals.bytes += Math.max(0, entry.response.content?.size || 0);
  update();
}
function pause() {
  running = false;
  chrome.devtools.network.onRequestFinished.removeListener(collect);
  $("record").textContent = "Start recording";
  $("state").textContent = "Paused";
}
$("record").onclick = () => {
  if (running) return pause();
  running = true;
  $("record").textContent = "Pause";
  $("state").textContent = "Recording locally";
  chrome.devtools.network.onRequestFinished.addListener(collect);
};
$("reset").onclick = reset;
$("save").onclick = () => {
  const a = document.createElement("a");
  a.href = URL.createObjectURL(
    new Blob([$("metrics").textContent], { type: "text/plain" }),
  );
  a.download = "Inventashif-performance.txt";
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 10000);
};
window.addEventListener("pause-metrics", pause);
chrome.devtools.network.onNavigated.addListener(() => {
  pause();
  reset();
});
reset();
