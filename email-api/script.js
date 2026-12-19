import { publicKey, serviceId, templateId } from "./config.js";

const form = document.querySelector("#contact-form");
const send = document.querySelector("#send");
const status = document.querySelector("#status");
const connected = Boolean(publicKey && serviceId && templateId);

if (!connected) {
  status.textContent = "Preview mode. Email delivery is waiting for setup.";
  send.firstChild.textContent = "Check form ";
}

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (form.elements.website.value) return;

  if (!form.elements.name.value.trim() || !form.elements.message.value.trim()) {
    status.textContent = "Enter your name and a message.";
    return;
  }

  if (!connected) {
    status.textContent = "The form is valid. No email was sent in preview mode.";
    return;
  }

  send.disabled = true;
  status.textContent = "Sending…";
  try {
    await window.emailjs.sendForm(serviceId, templateId, form, {
      publicKey,
      limitRate: { id: "web-tech-contact", throttle: 5000 }
    });
    form.reset();
    status.textContent = "Message sent.";
  } catch {
    status.textContent = "The message couldn’t be sent. Try again in a moment.";
  } finally {
    send.disabled = false;
  }
});
