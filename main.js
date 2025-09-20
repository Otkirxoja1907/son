const inc = document.getElementById("incBtn");
const dec = document.getElementById("decBtn");
const valueEl = document.getElementById("value");
const colorEl = document.getElementById("color");
const send = document.getElementById("sendBtn");
const numInput = document.getElementById("numInput");

let val = 19;

function render() {
  valueEl.textContent = val;
  valueEl.style.color = colorEl.value;
}

inc.addEventListener("click", () => {
  val++;
  render();
});

dec.addEventListener("click", () => {
  val--;
  render();
});

colorEl.addEventListener("input", () => {
  render();
});

send.addEventListener("click", () => {
  const v = parseInt(numInput.value, 10);
  if (!isNaN(v)) {
    val = v;
    render();
  }
});

render();
