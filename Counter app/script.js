const countEI = document.getElementById("count");
const increaseBtn = document.getElementById("increase");
const decreaseBtn = document.getElementById("decrease");
const resetBtn = document.getElementById("reset");

let count = 0;
increaseBtn.addEventListener("click", () => {
  count++;
  updateCount();
});
decreaseBtn.addEventListener("click", () => {
  count--;
  updateCount();
});
resetBtn.addEventListener("click", () => {
  count = 0;
  updateCount();
});
// update count display
function updateCount() {
  countEI.textContent = count;
  if (count > 0) {
    countEI.style.color = "#0078ff";
  } else if (count < 0) {
    countEI.style.color = "#ff4747";
  } else {
    countEI.style.color = "#333";
  }
}
