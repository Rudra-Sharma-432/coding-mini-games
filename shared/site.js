// mini-games shared behavior: copy buttons, copy chips, saved checklists
function copyText(text, el, label) {
  if (!navigator.clipboard) return;
  navigator.clipboard.writeText(text).then(function () {
    var old = el.textContent; el.textContent = label || "Copied";
    setTimeout(function () { el.textContent = old; }, 1400);
  });
}
document.querySelectorAll(".code button").forEach(function (b) {
  b.addEventListener("click", function () { copyText(b.closest(".code").querySelector("pre").innerText, b); });
});
document.querySelectorAll(".chip").forEach(function (c) {
  c.addEventListener("click", function () { copyText(c.dataset.copy || c.textContent, c, "Copied to clipboard"); });
});
document.querySelectorAll(".checklist").forEach(function (list) {
  var boxes = list.querySelectorAll("input");
  var key = "checklist:" + location.pathname;
  var counter = document.getElementById("progress-text");
  var bar = document.querySelector(".progress i");
  var saved = [];
  try { saved = JSON.parse(localStorage.getItem(key)) || []; } catch (e) {}
  function update() {
    var done = 0;
    boxes.forEach(function (b) { if (b.checked) done++; });
    if (counter) counter.textContent = done + " / " + boxes.length + " completed";
    if (bar) bar.style.width = (done / boxes.length * 100) + "%";
    try { localStorage.setItem(key, JSON.stringify(Array.prototype.map.call(boxes, function (b) { return b.checked; }))); } catch (e) {}
  }
  boxes.forEach(function (b, i) { b.checked = !!saved[i]; b.addEventListener("change", update); });
  update();
});