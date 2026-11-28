<div align="center">

# 📈 Outpro.India — Corporate Website

### Measured on numbers, not adjectives

*A fast, statically generated corporate site for an outsourcing and technology consulting firm, built around real proof points: operating metrics and case-study results.*

![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=next.js)
![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3-06B6D4?logo=tailwindcss&logoColor=white)
![SEO](https://img.shields.io/badge/SEO-sitemap_%2B_robots-2ea44f)

</div>

---

## 🏢 What is this?

This is the full website for **Outpro.India**, covering everything a client or job seeker looks for: who the company is, what it does, the work it has delivered, what clients say, open roles and a way to get in touch.

Instead of a generic corporate template, the design is built around **evidence**. The homepage features an "Engagement Ledger" and a "Capability Index", instrument-panel style blocks that show real client metrics such as *"invoice processing cut from 9 days to 14 hours"*.

## ✨ Features

| | Feature | What it means for you |
|---|---|---|
| 🏠 | **Home** | Hero, services overview, Capability Index, featured case studies, testimonials |
| 🧑‍💼 | **About** | Company story, values and leadership |
| 🛠️ | **Services** | Five service lines, each with its own detail page |
| 📂 | **Portfolio** | Case studies with the problem, the approach and measurable results |
| 💬 | **Testimonials** | What clients say about working with Outpro |
| 📰 | **Blog** | Articles with their own pages |
| 💼 | **Careers** | Open roles with a detail page for each |
| ✉️ | **Contact form** | Validated on the server and sent to HubSpot and/or a webhook |
| 🔎 | **SEO ready** | Per-page metadata, generated `sitemap.xml` and `robots.txt` |
| 📊 | **Analytics** | Google Analytics 4, switched on with one environment variable |
| ✏️ | **Easy content edits** | All text lives in typed data files, so no page code needs touching |

### 🛠️ Service lines

* Business Process Outsourcing
* Technology Consulting & Engineering
* Data & Analytics
* Customer Experience Operations
* Talent Augmentation

## 🎨 Design direction

* **Palette:** ink navy, signal teal, paper white, slate and amber, defined as design tokens in `tailwind.config.ts`
* **Type:** Fraunces for headings, Inter for body text and IBM Plex Mono for data and labels, self-hosted with `next/font`
* **Signature element:** the Engagement Ledger and Capability Index panels, which present client results like an instrument readout

## 🧩 How it works

```mermaid
flowchart LR
    A[🧑 Visitor] --> B[⚡ Static pages on a CDN]
    B --> C[📝 Contact form]
    C --> D[⚙️ /api/contact]
    D -- validated lead --> E[🧲 HubSpot]
    D -- validated lead --> F[🔗 Webhook / CRM]
    G[📄 src/lib data files] -- build time --> B
```

1. Every page is **generated at build time** from the data files in `src/lib/`, so it loads instantly from a CDN.
2. The only dynamic part is the **contact form**: the server checks every field, then forwards the lead to HubSpot and/or any webhook you configure.
3. There is no database in this release. Moving to a CMS later only means swapping the data files.

## 📁 Project Structure

```
outpro-website/
├── src/
│   ├── app/            # Pages: home, about, services, portfolio, testimonials, blog, careers, contact
│   │   └── api/contact # Contact form endpoint
│   ├── components/     # Header, footer, cards, home sections, contact form, analytics
│   └── lib/            # Content: services, case studies, testimonials, blog, careers, company
├── public/images/      # Photography and logos
├── docs/               # Architecture, tech stack, database schema, user manual, maintenance plan
└── .env.example        # Analytics, HubSpot, chat and webhook keys
```

## ⚙️ How to Run

1. Clone the repository:

```bash
git clone https://github.com/ekansh2010/Outpro.git
cd Outpro
```

2. Install and start:

```bash
npm install
cp .env.example .env.local     # optional: analytics and contact form keys
npm run dev                    # http://localhost:3000
```

3. Build for production:

```bash
npm run build
npm start
```

## 📚 Documentation

| Document | What's inside |
|---|---|
| [`docs/architecture.md`](docs/architecture.md) | System overview, rendering strategy and hosting |
| [`docs/tech-stack.md`](docs/tech-stack.md) | Every library, why it was chosen, analytics setup |
| [`docs/database-schema.md`](docs/database-schema.md) | Data model for a future CMS or database |
| [`docs/user-manual.md`](docs/user-manual.md) | How to edit content and connect the contact form |
| [`docs/maintenance-plan.md`](docs/maintenance-plan.md) | Updates, backups and monitoring |

## 📝 Before launch

* Replace the illustrative leadership names, team sizes and case-study details in `src/lib/` with the real ones
* Add real photography and client logos (with permission) to `public/images/`
* Set the GA4 Measurement ID and Search Console verification code
* Set `NEXT_PUBLIC_HUBSPOT_*` or `CONTACT_FORM_WEBHOOK_URL` so contact form leads are delivered

---

## 👤 Author

**Ekansh Singh**

* GitHub: [@ekansh2010](https://github.com/ekansh2010)
* LinkedIn: [ekansh-singh](https://www.linkedin.com/in/ekansh-singh-005887289/)
