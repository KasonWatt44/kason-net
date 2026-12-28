// ==========================================
// KASONWATT.COM - CERTIFICATION ARCHIVE
// ==========================================

// Certification data
const certifications = [
    {
        name: "AWS Certified Developer - Associate",
        vendor: "Amazon Web Services",
        issued: "November 2026",
        expires: "November 2029",
        color: "#FF9900",
        image: "assets/certifications/aws-developer.png",
        verificationUrl: "https://cp.certmetrics.com/amazon/en/public/verify/credential/45ea5d2152a24c7891ab525ed630f9b2"
    },
    {
        name: "AWS Certified Solutions Architect - Associate",
        vendor: "Amazon Web Services",
        issued: "September 2026",
        expires: "September 2029",
        color: "#FF9900",
        image: "assets/certifications/aws-solutions-architect.png",
        verificationUrl: "https://cp.certmetrics.com/amazon/en/public/verify/credential/e03d35b63bcc40c6b63da00c7073a6a4"
    },
    {
        name: "HashiCorp Terraform Associate",
        vendor: "HashiCorp",
        issued: "August 2026",
        expires: "August 2028",
        color: "#844FBA",
        image: "assets/certifications/terraform.png",
        verificationUrl: "https://www.credly.com/badges/ecd062cc-ed7b-4d1f-9a37-d3fdc475f73e/public_url"
    },
    {
        name: "Cisco Certified Network Associate",
        vendor: "Cisco",
        issued: "July 2026",
        expires: "July 2029",
        color: "#049FD9",
        image: "assets/certifications/ccna.png",
        verificationUrl: "https://cp.certmetrics.com/cisco/en/public/verify/credential/80dc1ec3221b4cc29c8b96595a84da9b"
    },
    {
        name: "Google Cloud Associate Cloud Engineer",
        vendor: "Google Cloud",
        issued: "March 2026",
        expires: "March 2029",
        color: "#4285F4",
        image: "assets/certifications/google-cloud.png",
        verificationUrl: "https://www.credly.com/badges/1fc8a46c-67eb-4986-932d-e8384e2c7987"
    },
    {
        name: "CompTIA Network+",
        vendor: "CompTIA",
        issued: "October 2025",
        expires: "October 2028",
        color: "#E4002B",
        image: "assets/certifications/network-plus.png",
        verificationUrl: "https://www.credly.com/badges/64cde0e4-fafb-4efd-b4d1-b80036d397f3"
    
    },
    {
        name: "ITIL Foundation",
        vendor: "PeopleCert",
        issued: "June 2025",
        expires: "June 2028",
        color: "#F15A24",
        image: "assets/certifications/itil.png",
        verificationUrl: "https://www.peoplecert.org/for-corporations/certificate-verification-service"
    },
    {
        name: "CompTIA A+",
        vendor: "CompTIA",
        issued: "March 2025",
        expires: "March 2028",
        color: "#E4002B",
        image: "assets/certifications/a-plus.png",
        verificationUrl: "https://www.credly.com/badges/20c1243a-6bb2-409f-91b2-2402a01f7591/linked_in_profile"
    }
];

// ==========================================
// GENERATE CERTIFICATION CARDS
// ==========================================

const certGrid = document.getElementById("certGrid");

if (certGrid) {

    certifications.forEach((cert, index) => {

        // Create card
        const card = document.createElement(
            cert.verificationUrl ? "a" : "article"
        );

        card.className = "cert-card";

        if (cert.verificationUrl) {
            card.href = cert.verificationUrl;
            card.target = "_blank";
             card.rel = "noopener noreferrer";

             card.setAttribute(
                 "aria-label",
                `Verify ${cert.name} certification`
             );
}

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

            <div class="cert-badge">
                 <img src="${cert.image}" alt="${cert.name} certification badge">
            </div>

            <h3>${cert.name}</h3>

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
        const rotateY = (centerX - 0.5) * 12;
        const rotateX = (0.5 - centerY) * 12;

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