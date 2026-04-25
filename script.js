 // portfolio data for dynamic professional grid
    const portfolioData = [
        { title: "Nova Bank — Brand Universe", category: "Branding", icon: "fas fa-charging-station", desc: "Full identity & asset ecosystem" },
        { title: "Flux Dashboard UX", category: "UI/UX", icon: "fas fa-chart-simple", desc: "SaaS analytics platform redesign" },
        { title: "Helix Motion Reel", category: "Motion", icon: "fas fa-play", desc: "3D brand film + social assets" },
        { title: "Bloom Cosmetics", category: "Packaging", icon: "fas fa-leaf", desc: "Luxury visual identity system" },
        { title: "Void AR Experience", category: "Immersive", icon: "fas fa-vr-cardboard", desc: "WebAR product configurator" },
        { title: "Aether Festival", category: "Motion", icon: "fas fa-music", desc: "Title sequence & live visuals" },
    ];

    const portfolioContainer = document.getElementById('portfolioGrid');
    function buildPortfolio() {
        portfolioContainer.innerHTML = portfolioData.map(item => `
            <div class="portfolio-card">
                <div class="portfolio-img"><i class="${item.icon}"></i></div>
                <div class="portfolio-info">
                    <span class="portfolio-tag">${item.category}</span>
                    <h4>${item.title}</h4>
                    <p style="color:#4b5563;">${item.desc}</p>
                </div>
            </div>
        `).join('');
    }
    buildPortfolio();