
// ==========================================
// ADA'S BAKERY — ENQUIRY SYSTEM
// Connected to the existing n8n workflow
// ==========================================

// KEEP THIS WEBHOOK URL CONNECTED TO YOUR N8N WORKFLOW
const WEBHOOK_URL = "http://localhost:5678/webhook/ada-bakery-leads";

// GET FORM ELEMENTS
const enquiryForm = document.getElementById("enquiryForm");
const submitBtn = document.getElementById("submitBtn");
const buttonText = document.getElementById("buttonText");
const responseMessage = document.getElementById("responseMessage");

const nameInput = document.getElementById("name");
const phoneInput = document.getElementById("phone");
const messageInput = document.getElementById("message");

// UPDATE FOOTER YEAR
const currentYear = document.getElementById("currentYear");

if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
}

// DISPLAY STATUS MESSAGES
function showMessage(message, type) {
    if (!responseMessage) return;

    responseMessage.textContent = message;

    const colours = {
        success: "#267a45",
        error: "#b42318",
        loading: "#8a6d3b"
    };

    responseMessage.style.color = colours[type] || "#51483f";
}

// VALIDATE CUSTOMER INFORMATION
function validateEnquiry(name, phone, message) {
    if (!name || !phone || !message) {
        return "Please complete all fields before submitting.";
    }

    if (name.length < 2) {
        return "Please enter a valid name.";
    }

    const cleanPhone = phone.replace(/[\s()-]/g, "");

    // Accept common Nigerian mobile number formats.
    const phonePattern = /^(?:\+234|234|0)[789][01]\d{8}$/;

    if (!phonePattern.test(cleanPhone)) {
        return "Please enter a valid Nigerian phone number.";
    }

    if (message.length < 5) {
        return "Please provide a little more detail about your enquiry.";
    }

    return null;
}

// CHECK THAT THE FORM EXISTS
if (!enquiryForm || !submitBtn || !buttonText ||
    !nameInput || !phoneInput || !messageInput ||
    !responseMessage) {

    console.error("Ada's Bakery: One or more enquiry form elements are missing.");

} else {

    // HANDLE FORM SUBMISSION
    enquiryForm.addEventListener("submit", async function (event) {
        event.preventDefault();

        // GET CUSTOMER DETAILS
        const name = nameInput.value.trim();
        const phone = phoneInput.value.trim();
        const message = messageInput.value.trim();

        // VALIDATE BEFORE SENDING
        const validationError = validateEnquiry(name, phone, message);

        if (validationError) {
            showMessage(validationError, "error");
            return;
        }

        // PREVENT DUPLICATE SUBMISSIONS
        submitBtn.disabled = true;
        buttonText.textContent = "Sending Enquiry...";

        showMessage(
            "Please wait while our assistant prepares your response...",
            "loading"
        );

        try {

            // SEND ENQUIRY TO N8N
            const response = await fetch(WEBHOOK_URL, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    name: name,
                    phone: phone,
                    message: message
                })
            });

            if (!response.ok) {
                throw new Error(`Server error: ${response.status}`);
            }

            // RECEIVE THE AUTOMATION RESPONSE
            const result = await response.json();

            if (!result.success || !result.reply) {
                throw new Error("The automation returned an incomplete response.");
            }

            // DISPLAY GEMINI'S RESPONSE
            showMessage(result.reply, "success");

            // CLEAR FORM AFTER SUCCESS
            enquiryForm.reset();

        } catch (error) {

            console.error("Ada's Bakery enquiry error:", error);

            showMessage(
                "Sorry, we couldn't send your enquiry. Please check your connection and try again.",
                "error"
            );

        } finally {

            // RESTORE BUTTON
            submitBtn.disabled = false;
            buttonText.textContent = "Send Enquiry";

        }
    });
}
