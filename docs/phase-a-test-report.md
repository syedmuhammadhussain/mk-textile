# Phase A Test Report (Website)

Date: 2026-11-28. Environment: local build (`node build.mjs`), checked in Chrome on desktop and in a 375px mobile viewport. Not deployed.

| Area | Item | Result |
|---|---|---|
| Services | Six inspection service pages plus Factory Assessment, with the agreed names only | Pass |
| Services | Each page: introduction, when required, scope, checkpoints, procedure, deliverables, rate, Request a Quotation | Pass |
| Services | Fabric & Material, Home Textile and Garment pages removed; old URLs redirect (vercel.json) | Pass (redirects take effect after deploy) |
| Services | Obsolete names absent (Pre-Production, Initial Production, Pre-Shipment, Re-Inspection, In-Line, Final Random) | Pass |
| Services | "Quality Audit" absent | Pass |
| Rates | US$100 fixed (Sample Picking), US$200/man-day (5 services), US$300/man-day (Factory Assessment) on the overview and each page | Pass |
| Rates | Rate note uses the agreed wording | Pass |
| Navigation | Home, About Us, Inspection Services, Factory Assessment, How It Works, Knowledge Centre, Get in Touch, Client Login | Pass |
| Navigation | Header fits from 1280px; mobile menu below 1280px shows Client Login | Pass |
| Navigation | Sample Reports removed from menus, footer, pages and form | Pass |
| Links | Every internal link points to an existing page | Pass |
| Contact | WhatsApp +92 320 2308768 / wa.me/923202308768 everywhere; old number absent | Pass |
| Enquiry form | Seven service options exactly; preselected from service pages | Pass |
| Enquiry form | Required fields validated (name, company, email, country, service, city) | Pass |
| Enquiry form | Reference generated (MK-YYMMDD-XXXX), in email subject, acknowledgement and confirmation | Pass (tested with a stubbed send) |
| Enquiry form | Duplicate submission within 10 minutes blocked | Pass |
| Enquiry form | Real email to MK and customer acknowledgement | Pending: needs a live test after deploy and FormSubmit activation |
| Enquiry form | Save in Admin Portal, statuses | Pending: Phase B |
| Languages | Only English, Spanish, Italian, French, German, Arabic, Simplified Chinese | Pass |
| Languages | Arabic switches to right-to-left; no horizontal overflow on 9 pages checked | Pass |
| Client Portal | Header link and homepage promotion | Pass |
| Client Portal | Login, reports, admin | Pending: Phase B (client-login page explains accounts are issued by MK) |
| Knowledge Centre | Fabric and Four-Point guides removed; services, AQL, defects, production monitoring, defect sorting, home textile, container and factory guides | Pass |
| SEO | Titles, descriptions, structured data and sitemap updated; removed pages absent from sitemap | Pass |
| Mobile | 19 pages fit a 375px screen without horizontal scroll | Pass |
