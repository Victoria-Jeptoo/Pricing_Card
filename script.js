// Toggle checkbox and price elements
const toggle= document.getElementById("billing-toggle");
const prices= document.querySelectorAll(".price");

// function that runs when the button is clicked
toggle.addEventListener("change", function())
const isYearly=toggle.checked;

// update the cards
prices.forEach(function(price)){
  const amount= price.querySelector(".amount");
  const period=price.querySelector(".period");

  if (isYearly){
    amount.textContent=price.dataset.yearly;
    period.textContent="/year"
  }else{
    amount.textContent=price.dataset.monthly;
    period.textContent="/month"
  };
};