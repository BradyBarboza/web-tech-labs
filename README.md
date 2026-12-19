# Web Technology 3 Labs

- [JSON Lab](https://bradybarboza.github.io/web-tech-labs/json/)
- [Email API Lab](https://bradybarboza.github.io/web-tech-labs/email-api/)

## JSON

Track Starters reads a list of beat ideas from a JSON file using `fetch()`. The button picks a random idea without repeating the previous one.

## Email API

The contact form uses EmailJS with a Gmail service and one contact template. Add the service ID, template ID and public key to `email-api/config.js`. Set the template recipient in the EmailJS dashboard. The form fields are `name`, `email` and `message`. Use the sender’s email only for Reply To.

The form runs in preview mode until the three values are set. Preview checks the form without sending mail.

## Run locally

From this folder, run `python3 -m http.server 8000`. Open `http://localhost:8000`.

[EmailJS sendForm reference](https://www.emailjs.com/docs/sdk/send-form/)
