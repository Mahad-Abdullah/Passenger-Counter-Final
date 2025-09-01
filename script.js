let count;
let currentValue;
let button;
let reset;
count = document.getElementById("count");
currentValue = "0";
button = document.getElementById("button");
button.addEventListener("click", () => {
    count.innerHTML = ++currentValue;
} );
reset = document.getElementById("reset");
reset.addEventListener("click", () => {
    currentValue = "0";
    count.innerHTML = "0";
});
