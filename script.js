const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", function () {
    navLinks.classList.toggle("active");

    const isOpen = navLinks.classList.contains("active");

    menuToggle.setAttribute("aria-expanded", isOpen);
    menuToggle.textContent = isOpen ? "✕" : "☰";
});

/* GENIUS DIGITAL CONTACT FORM */

const contactForm = document.getElementById("contactForm");

if (contactForm) {
    contactForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const name = document.getElementById("clientName").value;
        const email = document.getElementById("clientEmail").value;
        const service = document.getElementById("clientService").value;
        const message = document.getElementById("clientMessage").value;

        const whatsappMessage =
            `Hello Genius Digital!\n\n` +
            `Name: ${name}\n` +
            `Email: ${email}\n` +
            `Service: ${service}\n\n` +
            `Project Details:\n${message}`;

        const whatsappURL =
            "https://wa.me/254790774787?text=" +
            encodeURIComponent(whatsappMessage);

        window.open(whatsappURL, "_blank");
    });
}

/* AUTOMATIC COPYRIGHT YEAR */

const currentYear = document.getElementById("currentYear");

if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
}
// GENIUS DIGITAL QUOTATION FORM

const quoteForm = document.getElementById("quoteForm");

if (quoteForm) {
    quoteForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const name = document.getElementById("quoteName").value.trim();
        const email = document.getElementById("quoteEmail").value.trim();
        const service = document.getElementById("quoteService").value;
        const budget = document.getElementById("quoteBudget").value;
        const details = document.getElementById("quoteDetails").value.trim();

        const message =
            "Hello Genius Digital! I would like to request a quotation.\n\n" +
            "Name: " + name + "\n" +
            "Email: " + email + "\n" +
            "Service: " + service + "\n" +
            "Budget: " + budget + "\n\n" +
            "Project Details:\n" + details;

        const whatsappURL =
            "https://wa.me/254790774787?text=" +
            encodeURIComponent(message);

        window.open(whatsappURL, "_blank");
    });
}
// GENIUS DIGITAL AUTOMATIC QUOTATION CALCULATOR

const quotationForm = document.getElementById("quotationBuilder");

if (quotationForm) {

    const serviceCheckboxes = document.querySelectorAll(".quote-service");
    const quantityInputs = document.querySelectorAll(".quote-quantity");
    const totalDisplay = document.getElementById("quotationTotal");

    function calculateQuotation() {

        let total = 0;

        serviceCheckboxes.forEach(function(checkbox) {

            const serviceRow = checkbox.closest(".quotation-service");
            const quantityInput = serviceRow.querySelector(".quote-quantity");

            quantityInput.disabled = !checkbox.checked;

            if (checkbox.checked) {

                let quantity = parseInt(quantityInput.value, 10);

                if (!Number.isFinite(quantity) || quantity < 1) {
                    quantity = 1;
                    quantityInput.value = 1;
                }

                const price = Number(checkbox.dataset.price);

                total += price * quantity;
            }
        });

        totalDisplay.textContent =
            "KSh " + total.toLocaleString("en-KE");

        return total;
    }

    serviceCheckboxes.forEach(function(checkbox) {
        checkbox.addEventListener("change", calculateQuotation);
    });

    quantityInputs.forEach(function(input) {
        input.addEventListener("input", calculateQuotation);
        input.addEventListener("change", calculateQuotation);
    });

    calculateQuotation();
}
// GENIUS DIGITAL PDF QUOTATION GENERATOR


// GENIUS DIGITAL - PROFESSIONAL ONE-PAGE QUOTATION


// GENIUS DIGITAL - SIMPLE PROFESSIONAL QUOTATION PDF


// GENIUS DIGITAL - PREMIUM LANDSCAPE QUOTATION

if (quotationForm) {

    quotationForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const selectedServices = [];

        document.querySelectorAll(".quote-service:checked")
            .forEach(function(checkbox) {
                const row = checkbox.closest(".quotation-service");
                const quantity = Math.max(
                    1,
                    Number(row.querySelector(".quote-quantity").value) || 1
                );

                const price = Number(checkbox.dataset.price);

                selectedServices.push({
                    name: checkbox.dataset.name,
                    quantity,
                    price,
                    subtotal: price * quantity
                });
            });

        if (!selectedServices.length) {
            alert("Please select at least one service.");
            return;
        }

        const total = selectedServices.reduce(
            (sum, item) => sum + item.subtotal, 0
        );

        const clientName = document.getElementById("clientFullName").value.trim();
        const business = document.getElementById("clientBusiness").value.trim();
        const phone = document.getElementById("clientContact").value.trim();
        const email = document.getElementById("clientQuoteEmail").value.trim();
        const description = document.getElementById("quoteProjectDescription").value.trim();

        const button = document.getElementById("generateQuotation");
        button.disabled = true;
        button.textContent = "Preparing quotation...";

        try {
            if (!window.jspdf || !window.jspdf.jsPDF) {
                throw new Error("PDF library has not loaded. Refresh the page.");
            }

            const { jsPDF } = window.jspdf;

            // A4 LANDSCAPE
            const pdf = new jsPDF({
                orientation: "landscape",
                unit: "mm",
                format: "a4"
            });

            const money = value =>
                "KSh " + value.toLocaleString("en-KE");

            const reference = "GD-" + Date.now().toString().slice(-8);
            const date = new Date().toLocaleDateString("en-GB");

            // BRAND COLOURS
            const green = [27, 94, 32];
            const lightGreen = [237, 246, 238];
            const dark = [38, 48, 40];
            const grey = [105, 115, 105];

            // PAGE BACKGROUND
            pdf.setFillColor(255, 255, 255);
            pdf.rect(0, 0, 297, 210, "F");

            // HEADER
            pdf.setFillColor(...green);
            pdf.rect(0, 0, 297, 43, "F");

            pdf.setTextColor(255, 255, 255);
            pdf.setFont("helvetica", "bold");
            pdf.setFontSize(22);
            pdf.text("GENIUS DIGITAL", 17, 19);

            pdf.setFont("helvetica", "normal");
            pdf.setFontSize(8);
            pdf.text("CREATIVE & DIGITAL SOLUTIONS", 17, 27);
            pdf.text("Kenya | +254 790 774 787", 17, 34);

            pdf.setFont("helvetica", "bold");
            pdf.setFontSize(21);
            pdf.text("QUOTATION", 280, 20, { align: "right" });

            pdf.setFont("helvetica", "normal");
            pdf.setFontSize(8);
            pdf.text("REFERENCE: " + reference, 280, 29, { align: "right" });
            pdf.text("ISSUED: " + date, 280, 35, { align: "right" });

            // CLIENT DETAILS
            pdf.setTextColor(...green);
            pdf.setFont("helvetica", "bold");
            pdf.setFontSize(9);
            pdf.text("PREPARED FOR", 17, 58);

            pdf.setTextColor(...dark);
            pdf.setFontSize(12);
            pdf.text(clientName.substring(0, 65), 17, 67);

            pdf.setFont("helvetica", "normal");
            pdf.setFontSize(8);
            pdf.setTextColor(...grey);

            pdf.text("Business: " + (business || "Not provided").substring(0, 55), 17, 76);
            pdf.text("Phone: " + phone.substring(0, 40), 17, 83);
            pdf.text("Email: " + (email || "Not provided").substring(0, 55), 17, 90);

            // TABLE INTRODUCTION
            pdf.setTextColor(...green);
            pdf.setFont("helvetica", "bold");
            pdf.setFontSize(10);
            pdf.text("SERVICE BREAKDOWN", 17, 107);

            pdf.setFont("helvetica", "normal");
            pdf.setFontSize(8);
            pdf.setTextColor(...grey);
            pdf.text("Description of requested creative and digital services", 17, 113);

            // TABLE DIMENSIONS
            const tableX = 17;
            const tableY = 120;
            const tableW = 263;
            const rowH = 10;

            const columns = {
                number: 23,
                service: 105,
                quantity: 35,
                unit: 48,
                amount: 52
            };

            // TABLE HEADER
            pdf.setFillColor(...green);
            pdf.roundedRect(tableX, tableY, tableW, 12, 1.5, 1.5, "F");

            pdf.setTextColor(255, 255, 255);
            pdf.setFont("helvetica", "bold");
            pdf.setFontSize(8);

            pdf.text("NO.", tableX + 7, tableY + 8);
            pdf.text("SERVICE DESCRIPTION", tableX + columns.number, tableY + 8);
            pdf.text("QUANTITY", tableX + 155, tableY + 8, { align: "center" });
            pdf.text("UNIT PRICE", tableX + 210, tableY + 8, { align: "right" });
            pdf.text("TOTAL", tableX + tableW - 7, tableY + 8, { align: "right" });

            // TABLE ROWS
            let y = tableY + 12;

            selectedServices.forEach(function(service, index) {

                // Alternating row backgrounds
                if (index % 2 === 0) {
                    pdf.setFillColor(246, 249, 246);
                } else {
                    pdf.setFillColor(255, 255, 255);
                }

                pdf.rect(tableX, y, tableW, rowH, "F");

                pdf.setTextColor(...dark);
                pdf.setFont("helvetica", "normal");
                pdf.setFontSize(8.5);

                pdf.text(String(index + 1).padStart(2, "0"), tableX + 7, y + 6.5);
                pdf.text(service.name.substring(0, 55), tableX + columns.number, y + 6.5);
                pdf.text(String(service.quantity), tableX + 155, y + 6.5, { align: "center" });
                pdf.text(money(service.price), tableX + 210, y + 6.5, { align: "right" });
                pdf.text(money(service.subtotal), tableX + tableW - 7, y + 6.5, { align: "right" });

                pdf.setDrawColor(225, 232, 225);
                pdf.line(tableX, y + rowH, tableX + tableW, y + rowH);

                y += rowH;
            });

            // TOTAL PANEL
            const totalY = y + 9;

            pdf.setFillColor(...lightGreen);
            pdf.roundedRect(177, totalY, 103, 20, 2, 2, "F");

            pdf.setTextColor(...green);
            pdf.setFont("helvetica", "bold");
            pdf.setFontSize(9);
            pdf.text("GRAND TOTAL", 184, totalY + 12);

            pdf.setFontSize(14);
            pdf.text(money(total), 273, totalY + 12, { align: "right" });

            // PROJECT REQUIREMENTS
            const requirementY = totalY + 31;

            pdf.setTextColor(...green);
            pdf.setFont("helvetica", "bold");
            pdf.setFontSize(8);
            pdf.text("PROJECT REQUIREMENTS", 17, requirementY);

            pdf.setTextColor(...dark);
            pdf.setFont("helvetica", "normal");
            pdf.setFontSize(8);

            const requirementLines = pdf.splitTextToSize(
                description || "No additional requirements provided.",
                250
            ).slice(0, 2);

            pdf.text(requirementLines, 17, requirementY + 7);

            // TERMS AND CONDITIONS
            pdf.setDrawColor(220, 228, 220);
            pdf.line(17, 184, 280, 184);

            pdf.setTextColor(...green);
            pdf.setFont("helvetica", "bold");
            pdf.setFontSize(7.5);
            pdf.text("TERMS & CONDITIONS", 17, 191);

            pdf.setTextColor(...grey);
            pdf.setFont("helvetica", "normal");
            pdf.setFontSize(7);

            pdf.text(
                "Indicative quotation based on selected services. Final scope and pricing are subject to project confirmation. Valid for 14 days.",
                17, 197
            );

            // FOOTER
            pdf.setFillColor(...green);
            pdf.rect(0, 202, 297, 8, "F");

            pdf.setTextColor(255, 255, 255);
            pdf.setFontSize(7);
            pdf.text(
                "GENIUS DIGITAL  |  geniusdigitalcreatives@gmail.com  |  Kenya",
                148.5, 207,
                { align: "center" }
            );

            // DOWNLOAD
            pdf.save(reference + "-Genius-Digital-Quotation.pdf");

        } catch (error) {
            console.error("Quotation PDF error:", error);
            alert("Unable to generate quotation: " + error.message);

        } finally {
            button.disabled = false;
            button.textContent = "Generate My Quotation PDF ↗";
        }
    });
}

/* GENIUS DIGITAL SMOOTH SECTION ANIMATION */

document.addEventListener("DOMContentLoaded", function () {

    const sections = document.querySelectorAll("section[id]");

    const observer = new IntersectionObserver(function (entries) {

        entries.forEach(function (entry) {

            if (entry.isIntersecting) {
                entry.target.classList.add("is-visible");
            }

        });

    }, {
        threshold: 0.12
    });

    sections.forEach(function (section) {
        observer.observe(section);
    });

});

