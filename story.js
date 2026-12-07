const steps = Array.from(document.querySelectorAll(".step"));
const stage = document.querySelector(".stage");
const stageBody = stage.querySelector(".stage-body");
const progress = stage.querySelector(".stage-marks");
const wide = window.matchMedia("(min-width: 1000px) and (min-height: 700px)");
const markers = steps.map(() => document.createElement("i"));
progress.append(...markers);

let active = null;
let pending = false;

function updateChart() {
  pending = false;
  if (!wide.matches) return;

  const center = window.innerHeight / 2;
  const distance = (step) => {
    const {top, height} = step.getBoundingClientRect();
    return Math.abs(top + height / 2 - center);
  };
  const nearest = steps.reduce((best, step) => distance(best) <= distance(step) ? best : step);
  if (active === nearest) return;

  const sameObservedChart = active && [active.id, nearest.id].every((id) => id === "daylight" || id === "darkness");
  if (!sameObservedChart) {
    stageBody.replaceChildren(nearest.querySelector(".chart").cloneNode(true));
  }
  active = nearest;
  stage.dataset.scene = nearest.id;
  markers.forEach((marker, index) => marker.classList.toggle("current", index === steps.indexOf(nearest)));
}

function scheduleUpdate() {
  if (pending) return;
  pending = true;
  window.requestAnimationFrame(updateChart);
}

document.documentElement.classList.add("enhanced");
scheduleUpdate();
window.addEventListener("scroll", scheduleUpdate, {passive:true});
window.addEventListener("resize", scheduleUpdate);
window.addEventListener("load", scheduleUpdate);
wide.addEventListener("change", scheduleUpdate);

const countyMap = document.querySelector("#county-map");
const countySelect = document.querySelector("#county-select");
const countyOutline = countyMap.querySelector(".county-outline");
const countyName = document.querySelector("#county-name");
const countyShare = document.querySelector("#county-share");
const countyFatal = document.querySelector("#county-fatal");
const countySevere = document.querySelector("#county-severe");
const countySmallSample = document.querySelector("#county-small-sample");
const formatCount = new Intl.NumberFormat("en-US");
const formatShare = new Intl.NumberFormat("en-US", {style:"percent", minimumFractionDigits:1, maximumFractionDigits:1});

function showCounty() {
  const option = countySelect.selectedOptions[0];
  const selected = Boolean(option.value);
  const severe = selected ? Number(option.dataset.severe) : 51741;
  const fatal = selected ? Number(option.dataset.fatal) : 14195;
  countyName.textContent = selected ? option.textContent : "North Carolina";
  countyShare.textContent = formatShare.format(fatal / severe);
  countyFatal.textContent = formatCount.format(fatal);
  countySevere.textContent = formatCount.format(severe);
  countySmallSample.hidden = severe >= 100;
  if (selected) {
    const shape = document.getElementById("county-" + option.value);
    countyOutline.setAttribute("d", shape.getAttribute("d"));
  } else {
    countyOutline.removeAttribute("d");
  }
}

countyMap.addEventListener("click", (event) => {
  const county = event.target.closest("[data-county]");
  if (!county) return;
  countySelect.value = county.dataset.county;
  showCounty();
});
countySelect.addEventListener("change", showCounty);
countySelect.closest(".county-control").hidden = false;
countyMap.classList.add("map-ready");
showCounty();
