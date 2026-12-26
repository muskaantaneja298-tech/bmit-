# B M InfoTech & Telecom — Enterprise IT Hardware Rentals & Managed Solutions

![B M InfoTech & Telecom](assets/bmit-hero-refined.jpg)

> **Official web portal and infrastructure catalog for B M InfoTech & Telecom.**
> Delivering high-reliability enterprise computer rentals, turnkey IT deployment pipelines, and live event infrastructure across India.

---

## 🏢 Corporate Overview

**B M InfoTech & Telecom** is an enterprise technology infrastructure partner established in 2010. We eliminate hardware procurement lag by providing scalable, pre-configured IT equipment on flexible commercial models (Short-Term, Medium-Term, Multi-Year OpEx leases) with guaranteed 4-hour SLA support across all major Indian metro clusters.

* **Founder & Managing Director**: Birendra Taneja
* **Direct Desk**: [+91 9899 215 091](tel:+919899215091)
* **Official RFP Email**: [biren@bmit.co.in](mailto:biren@bmit.co.in)
* **Primary Hubs**: New Delhi & Gurugram (Pan-India delivery across Delhi NCR, Mumbai, Bengaluru, Hyderabad, Pune, Chennai, Kolkata, and major industrial hubs).

---

## 🖥️ Core Hardware Fleet

| Category | Typical Configurations | Key Use Cases |
| :--- | :--- | :--- |
| **Laptops & Workstations** | Intel Core i5/i7/i9, AMD Ryzen Pro, Apple M-Series (16GB–64GB RAM, NVMe SSDs) | Corporate onboarding, remote teams, engineering & data science |
| **Enterprise Servers & Racks** | 1U/2U/4U Dell PowerEdge, HPE ProLiant, Xeon / EPYC, up to 512GB ECC RAM, Hardware RAID | Software testing labs, database staging, private clouds, datacenter bursts |
| **Laser Printers & Copiers** | Heavy-duty A3/A4 Multifunction Laser Copiers (Canon, HP, Ricoh), 35–65+ PPM | High-volume documentation, project sites, automated toner replenishment |
| **4K Commercial Displays & AV** | 55-85 4K UHD LED panels, interactive touchscreens, 5,000–10,000 lumens laser projectors | Corporate boardrooms, annual general meetings (AGMs), exhibition stalls |
| **Enterprise Networking & Wi-Fi** | Cisco Catalyst, Aruba Managed PoE+ switches, dual-WAN firewall gateways, Wi-Fi 6 APs | High-density corporate floorplans, hackathons, temporary event networks |

---

## ⚙️ Turnkey Managed Solutions

1. **Bulk Enterprise Provisioning & OS Staging**: Custom Golden Master disk imaging (Windows 11 Pro, macOS, Ubuntu LTS), VPN configuration, MDM enrollment (Intune/Jamf), serialized asset tagging, and direct doorstep delivery.
2. **Event & Conference IT Logistics**: On-site tech infrastructure for international summits, hackathons, and corporate expos with badge print stations, 4K confidence monitors, and standby systems engineers.
3. **High-Density Network Architecture & Wi-Fi 6**: Multi-SSID VLAN segmentation (Staff, Media, Attendees, POS), bandwidth traffic shaping, and live NOC monitoring.
4. **Managed Print Services (MPS)**: Zero CapEx investment with 100% original consumables, preventive maintenance, and secure badge/PIN print accounting.

---

## 📁 Repository Structure

`	ext
├── assets/                  # High-resolution hardware catalog & hero imagery
├── about.html               # Corporate history, founder profile, and 7-step QA process
├── contact.html             # High-utility Request for Proposal (RFP) & location hubs
├── form-config.js           # Google Sheets webhook & form submission configurations
├── google-apps-script.js    # Client-side Google Apps Script integration handler
├── google-apps-script/      # Google Sheets backend script
│   └── Code.gs              # Serverless webhook script for Google Sheets lead capture
├── GOOGLE_SHEETS_SETUP.md   # Step-by-step instructions for Google Sheets lead sync
├── index.html               # Main corporate homepage with Instant Quote prioritization
├── leads.html               # Internal lead management & inspection dashboard
├── package.json             # Project metadata & npm scripts
├── preview-server.js        # Node.js local & LAN preview server (auto-detects local IP)
├── rentals.html             # Equipment rental catalog & technical specifications
├── services.html            # Turnkey engineering & managed services
├── site.js                  # Global UI scripts (mobile drawer, lead capture, modals)
├── solutions.html           # Comprehensive hardware & solutions overview
└── styles.css               # Unified enterprise design system & responsive media queries
`

---

## 🚀 Getting Started Locally

### Prerequisites
* Node.js (v16 or higher)

### Run the Preview Server
1. Clone the repository:
   `ash
   git clone https://github.com/muskaantaneja298-tech/bmit-.git
   cd bmit-
   `

2. Start the local server:
   `ash
   node preview-server.js
   `

3. Open your browser:
   * Local Machine: http://localhost:4173/
   * Mobile / LAN Testing: http://<YOUR_LOCAL_IP>:4173/ (displayed in server console)

---

## 📱 Responsive & Mobile-First Design System

* **Desktop / Laptop (> 1024px)**: Full multi-column specifications grid, comprehensive technical spec tables, and interactive navigation.
* **Tablet (768px - 1024px)**: Adaptive 2-column layout with complete multi-bullet feature sets.
* **Mobile Phones (< 600px)**:
  * **Instant Quote Prioritization**: The quotation form is hoisted directly beneath the main headline at the top of the mobile viewport.
  * **Concise Turnkey Mode**: Shows compact titles, icons, and 1-line operational summaries to reduce vertical scrolling by >70%.
  * **Touch-Optimized CTAs**: Full-width buttons and direct telephone dialers for fast conversion.

---

## 📄 License & Copyright

© 2010–2026 **B M InfoTech & Telecom**. All rights reserved.
Unauthorized duplication of content, branding, or proprietary infrastructure assets is strictly prohibited.
