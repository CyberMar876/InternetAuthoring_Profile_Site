/* Controls button clicks and form submission */

/* Shows alert when button is clicked */
function showAlert() {
  alert("JavaScript is working!");
}

/* Runs after the page finishes loading */
document.addEventListener("DOMContentLoaded", function () {

  // Get the form element
  const form = document.getElementById("surveyForm");

  // Area to display messages
  const output = document.getElementById("surveyessage");

  /* Handle form submission */
  form.addEventListener("submit", function (event) {

    // Stop page refresh
    event.preventDefault();

    // Get user's name
    const name = document.getElementById("name").value.trim();

    // Get selected radio option
    const recommendEl =
      document.querySelector('input[name="recommend"]:checked');

    //validation message
    if (!recommendEl) 
        {
        output.textContent = "Please select Yes, No, or Maybe before submitting.";
        return;
    }

    // Show confirmation message
    if (recommendEl) {
      output.textContent =
        "Thank you, " + name + "! You selected: " + recommendEl.value + ".";
    } else {
      output.textContent =
        "Thank you, " + name + "! Your response was submitted.";
    }

    // Clear the form
    form.reset();
  });
});
