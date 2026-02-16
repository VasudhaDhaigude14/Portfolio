console.log("Portfolio Ready 🚀");
const form = document.getElementById("contact-form");
const status = document.getElementById("form-status");

form.addEventListener("submit", async function (e) {
    e.preventDefault();

    const data = new FormData(form);

    try {
        const response = await fetch("https://formspree.io/f/xpqjrwlz", {
            method: "POST",
            body: data,
            headers: {
                'Accept': 'application/json'
            }
        });

        if (response.ok) {
            status.innerHTML = "✅ Message sent successfully!";
            status.style.color = "white";
            form.reset();
        } else {
            status.innerHTML = "❌ Oops! Something went wrong.";
            status.style.color = "red";
        }

    } catch (error) {
        status.innerHTML = "❌ Network error. Please try again.";
        status.style.color = "red";
    }
});
