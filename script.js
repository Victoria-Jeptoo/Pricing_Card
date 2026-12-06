
document.addEventListener("DOMContentLoaded", function () {

  // Find the toggle and all prices
  const toggle = document.getElementById("billing-toggle");
  const prices = document.querySelectorAll(".price");

  //  Check that they were found
  console.log("Toggle found:", toggle);
  console.log("Prices found:", prices.length); 

  // Stop here if the toggle is missing
  if (!toggle) {
    console.error("Toggle not found. Check that id=\"billing-toggle\" is in your HTML.");
    return;
  }

  // Run every time the switch is clicked
  toggle.addEventListener("change", function () {
    const isYearly = toggle.checked; // true = Yearly
    console.log("Yearly?", isYearly);

    //  Update each card's price
    prices.forEach(function (price) {
      const amount = price.querySelector(".amount");
      const period = price.querySelector(".period");

      if (isYearly) {
        amount.textContent = price.dataset.yearly;
        period.textContent = "/year";
      } else {
        amount.textContent = price.dataset.monthly;
        period.textContent = "/month";
      }
    });
  });

});