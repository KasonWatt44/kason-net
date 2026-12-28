// ==========================================
// KASON.NET - CERTIFICATION ARCHIVE
// ==========================================

// Certification data
const certifications = [
    {
        name: "AWS Certified Developer - Associate",
        vendor: "Amazon Web Services",
        issued: "November 2026",
        expires: "November 2029",
        color: "#FF9900"
    },
    {
        name: "AWS Certified Solutions Architect - Associate",
        vendor: "Amazon Web Services",
        issued: "September 2026",
        expires: "September 2029",
        color: "#FF9900"
    },
    {
        name: "HashiCorp Terraform Associate",
        vendor: "HashiCorp",
        issued: "August 2026",
        expires: "August 2028",
        color: "#844FBA"
    },
    {
        name: "Cisco Certified Network Associate",
        vendor: "Cisco",
        issued: "July 2026",
        expires: "July 2029",
        color: "#049FD9"
    },
    {
        name: "Google Cloud Associate Cloud Engineer",
        vendor: "Google Cloud",
        issued: "March 2026",
        expires: "March 2029",
        color: "#4285F4"
    },
    {
        name: "CompTIA Network+",
        vendor: "CompTIA",
        issued: "October 2025",
        expires: "October 2028",
        color: "#E4002B"
    },
    {
        name: "ITIL Foundation",
        vendor: "PeopleCert",
        issued: "June 2025",
        expires: "June 2028",
        color: "#F15A24"
    },
    {
        name: "CompTIA A+",
        vendor: "CompTIA",
        issued: "March 2025",
        expires: "March 2028",
        color: "#E4002B"
    }
];

// ==========================================
// GENERATE CERTIFICATION CARDS
// ==========================================

const certGrid = document.getElementById("certGrid");

if (certGrid) {

    certifications.forEach((cert, index) => {

        // Create card
        const card = document.createElement("article");

        card.className = "cert-card";

        // Vendor-specific accent color
        card.style.borderTopColor = cert.color;

        // Card content
        card.innerHTML = `
            <div class="cert-number">
                CERTIFICATE ${String(index + 1).padStart(3, "0")}
            </div>

            <div class="cert-vendor">
                ${cert.vendor.toUpperCase()}
            </div>

            <h3>${cert.name}</h3>

            <p>ISSUED: ${cert.issued}</p>
            <p>EXPIRES: ${cert.expires}</p>

            <div class="cert-status">
                CREDENTIAL ON FILE
            </div>
        `;

        // Add card to grid
        certGrid.appendChild(card);

    });

}

// ==========================================
// CERTIFICATION CARD INTERACTIONS
// ==========================================

// Respect accessibility preferences
const motionPreference = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
);

// Select all generated cards
const cards = document.querySelectorAll(".cert-card");

cards.forEach((card) => {

    // Mouse movement
    card.addEventListener("pointermove", (event) => {

        // Disable motion if requested
        if (motionPreference.matches) return;

        // Only respond to a mouse
        if (event.pointerType !== "mouse") return;

        // Get card dimensions
        const rect = card.getBoundingClientRect();

        // Mouse position inside card
        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;

        // Normalize mouse position
        const centerX = x / rect.width;
        const centerY = y / rect.height;

        // Calculate card rotation
        const rotateY = (centerX - 0.5) * 24;
        const rotateX = (0.5 - centerY) * 24;

        // Apply 3D tilt
        card.style.transform = `
            perspective(650px)
            rotateX(${rotateX}deg)
            rotateY(${rotateY}deg)
            scale(1.05)
        `;

        // Move reflective highlight
        card.style.setProperty(
            "--mouse-x",
            `${centerX * 100}%`
        );

        card.style.setProperty(
            "--mouse-y",
            `${centerY * 100}%`
        );

    });

    // Reset when mouse leaves
    card.addEventListener("pointerleave", () => {

        card.style.transform = "";

        card.style.setProperty("--mouse-x", "50%");
        card.style.setProperty("--mouse-y", "50%");

    });

});