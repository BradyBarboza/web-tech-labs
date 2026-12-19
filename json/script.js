const button = document.querySelector("#next");
const category = document.querySelector("#category");
const prompt = document.querySelector("#prompt");

let prompts = [];
let previous = -1;

// Load the list on the first click and keep it for the next one.
button.addEventListener("click", async () => {
  button.disabled = true;
  try {
    if (!prompts.length) {
      const response = await fetch("./prompts.json");
      if (!response.ok) throw new Error("Could not load prompts");
      const data = await response.json();
      if (!Array.isArray(data)) throw new Error("Expected a list");
      prompts = data.filter(item => item && typeof item.text === "string" && item.text.trim());
      if (!prompts.length) throw new Error("The prompt list is empty");
    }

    // Skip the current prompt so two clicks give different ideas.
    const skipPrevious = previous !== -1 && prompts.length > 1;
    let index = Math.floor(Math.random() * (prompts.length - Number(skipPrevious)));
    if (skipPrevious && index >= previous) index++;
    previous = index;

    category.textContent = prompts[index].category || "Studio prompt";
    prompt.textContent = prompts[index].text;
  } catch {
    category.textContent = "Couldn’t load prompts";
    prompt.textContent = "Try again in a moment.";
  } finally {
    button.disabled = false;
  }
});
