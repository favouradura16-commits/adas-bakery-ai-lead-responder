# Ada's Bakery — AI-Powered Lead Responder

An AI-powered customer enquiry website and lead management automation built for a fictional bakery in Lagos, Nigeria.

The project combines a responsive bakery website with an n8n automation workflow to respond to customer enquiries, identify potential customers, store lead information and notify the business owner.

## Project Overview

Ada's Bakery receives enquiries about cakes, cupcakes, doughnuts and small chops.

Instead of manually responding to every message, the system uses Google Gemini through n8n to generate helpful responses and automatically process each enquiry.
## Website Preview

### Homepage
![Ada's Bakery Homepage](homepage.png)

### Product Collection
![Our Collection](collections.png)

### Enquiry Form
![Customer Enquiry Form](forms.png)

### AI-Powered Customer Response
![Gemini AI Response](ai%20response.png)

## Features

- **Responsive Website:** A luxury-inspired bakery website built with HTML, CSS and JavaScript.
- **AI Customer Support:** Google Gemini generates responses to customer enquiries.
- **Automated Lead Capture:** Customer names, phone numbers and messages are sent to n8n.
- **Google Sheets Integration:** Enquiry information and AI responses are saved automatically.
- **Lead Classification:** Enquiries are classified as HOT LEAD or NORMAL.
- **Telegram Notifications:** The bakery owner receives notifications about new enquiries.
- **Form Validation:** Customer details are checked before submission.
- **Instant Website Feedback:** The AI-generated response is displayed on the website.

## Technology Stack

| Technology | Purpose |
|---|---|
| HTML | Website structure |
| CSS | Website styling and responsive design |
| JavaScript | Form validation and webhook requests |
| n8n | Workflow automation |
| Google Gemini | AI-generated customer responses |
| Google Sheets | Lead storage |
| Telegram Bot | Business notifications |

## How It Works

1. A customer visits the bakery website.
2. The customer submits an enquiry through the contact form.
3. JavaScript sends the enquiry to an n8n webhook.
4. Google Gemini generates a response using the bakery's business information.
5. Customer details and the AI response are saved in Google Sheets.
6. An IF node classifies the enquiry as HOT LEAD or NORMAL.
7. Telegram sends the appropriate notification to the bakery owner.
8. n8n returns the AI-generated response to the website.

## Automation Workflow

```text
Customer Website
       |
       v
   n8n Webhook
       |
       v
 Google Gemini AI
       |
       v
  Google Sheets
       |
       v
    IF Node
    /     \
   /       \
HOT LEAD   NORMAL
   |         |
Telegram  Telegram
 Alert    Notification
   \         /
    \       /
   Website Response
```

## Project Structure

```text
adas-bakery-ai-lead-responder/
│
├── index.html
├── style.css
├── script.js
└── README.md
```

## Running the Website Locally

1. Download or clone this repository.
2. Open the project folder in Visual Studio Code.
3. Start your local n8n instance.
4. Configure the required Google Gemini, Google Sheets and Telegram credentials in n8n.
5. Activate the n8n workflow.
6. Confirm that the webhook URL in `script.js` matches your active n8n webhook.
7. Open `index.html` using VS Code Live Server.

**Important:** The current development webhook uses localhost. The local n8n instance must be running on the same computer. Public deployment requires a hosted n8n instance and an updated HTTPS webhook URL.

## Example Customer Enquiry

**Customer message:**

"I want to order a medium birthday cake. How much does it cost?"

**AI response:**

Ada's Bakery informs the customer that a medium birthday cake costs ₦25,000 and asks for their delivery address to confirm the delivery fee.

**Automation result:**

- Customer details saved in Google Sheets.
- Enquiry classified as HOT LEAD.
- Telegram notification sent.
- AI response displayed on the website.

## Project Testing

The following functionality has been tested:

- Customer enquiry submission.
- AI-generated responses.
- Google Sheets lead capture.
- HOT LEAD and NORMAL classification.
- Telegram notifications.
- Website response handling.

## Future Improvements

- WhatsApp Business integration.
- Customer order tracking.
- Online payment integration.
- Admin dashboard for managing leads.
- Hosted website and production webhook deployment.
- Improved lead scoring and analytics.

## About

This is a portfolio demonstration project created to showcase practical skills in web development, AI integration and workflow automation.

**Built with:** HTML, CSS, JavaScript, n8n, Google Gemini, Google Sheets and Telegram.

