const bank = [];
const $bank = document.getElementById("bankbox");
const $input = document.getElementById("number");
const $add = document.getElementById("addBtn");
const $odds = document.getElementById("oddsbox");
const $evens = document.getElementById("evensbox");
const $sortall = document.getElementById("sortall");
const $sortone = document.getElementById("sortone");
const $moneyImg = document.getElementById("myImage");

//render the bank
function renderBank() {
  $bank.textContent = bank.join(", "); //smoosh array into comma sperated list
}

//sort all nums from bank
function sortAll() {
  if (bank.length === 0) {
    alert("Bank is empty.");
    return;
  }
  while (bank.length > 0) {
    const n = bank.shift();
    if (n % 2 === 0) {
      appendToBox($evens, n);
    } else {
      appendToBox($odds, n);
    }
  }
  bank.length = 0; //make it "destructive"
  renderBank();
}

//sort 1 num from bank

function sortOne() {
  if (bank.length === 0) {
    alert("Bank is empty.");
    return;
  }
  const n = bank.shift();
  if (n % 2 === 0) {
    appendToBox($evens, n);
  } else {
    appendToBox($odds, n);
  }
  renderBank();
}

function appendToBox($el, n) {
  $el.textContent = $el.textContent ? $el.textContent + ", " + n : String(n);
}

//create number flow
function addNum() {
  const raw = $input.value.trim();
  const newNum = Number(raw);

  if (raw === "" || !Number.isFinite(newNum)) {
    alert("Please enter a valid number.");
    $input.focus();
    return;
  }
  bank.push(newNum);
  $input.value = "";
  $input.focus();
  renderBank();
}

//activate buttons
$add.addEventListener("click", addNum);
$sortall.addEventListener("click", sortAll);
$sortone.addEventListener("click", sortOne);
$moneyImg.addEventListener("click", () => {
  alert("Hands off the money pal!");
});
