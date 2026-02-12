let count = 0;

const counter = document.getElementById("counter");
const increaseBtn = document.getElementById("increase");
const decreaseBtn = document.getElementById("decrease");
const resetBtn = document.getElementById("set");

increaseBtn.addEventListener("click", function() {
    count++;
    counter.textContent = count;
});

decreaseBtn.addEventListener("click", function() {
    count--;
    counter.textContent = count;
});

resetBtn.addEventListener("click", function() {
    count = 0;
    counter.textContent = count;
});