const newQuoteBtnEl = document.getElementById("new-quote-btn");
const saveQuoteBtnEl = document.getElementById("save-quote-btn");

const currentQuoteTextEl = document.getElementById("current-quote-text");
const currentQuoteAuthorEl = document.getElementById("current-quote-author");
const statusMessageEl = document.getElementById("status-message");

let currentQuote = null;

async function getQuote() {
  // 1. Show loading state before waiting on the network
  statusMessageEl.textContent = "Loading quote...";
  newQuoteBtnEl.disabled = true;

  try {
    // 2. Ask the API URL for data and wait for the response
    const response = await fetch(
      "https://jsonplaceholder.typicode.com/posts/1",
      // "https://jsonplaceholder.typicode.com/posts/999999",
    );

    // 3. Check if the HTTP status is OK (e.g., 200-299, not 404 or 500)
    if (!response.ok) {
      throw new Error(`HTTP error: ${response.status}`);
    }

    // 4. Parse the JSON body into a JS object/array
    const result = await response.json();

    console.log(result);

    // Clear status message on success
    statusMessageEl.textContent = "";
  } catch (error) {
    // Runs if there's no internet, DNS/CORS failure, or we threw an error above
    console.log(error);
    statusMessageEl.textContent = "Could not load a quote. Try again.";
  } finally {
    // Runs whether it succeeded or failed-re-enable the button
    newQuoteBtnEl.disabled = false;
  }
}

newQuoteBtnEl.addEventListener("click", getQuote);
