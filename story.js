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
