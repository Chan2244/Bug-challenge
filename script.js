// make sure these match the HTML element names for the ID then class.
let input = document.querySelector("#name");
let display = document.querySelector(".display");
console.log(input)
// This code should be working
input.addEventListener("input", function () {
    const name = input.value;
  display.textContent = name;
});

// add the missing function
function simpleMath(a, b) {
  return a + b;
}
let result = simpleMath (5,3);

// you should see 5 in the output of your console
console.log(simpleMath(2, 3));