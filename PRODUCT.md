# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Astro (static output), deployed to GitHub Pages at `enzomt2005.github.io` (GitHub user `EnzoMT2005`). Built-in Astro i18n routing with `/es/`, `/ca/`, `/en/`.

## Users

Primary: technical recruiters and hiring engineers screening candidates for AI / Machine Learning engineering roles and internships. They arrive from LinkedIn, a CV or an application, spend a minute or two, and need to answer: who is this, what has he actually built, and how do I contact him or get his CV.

Secondary: peers and the hackathon community looking at projects.

## Product Purpose

Personal portfolio of Enzo Miquel Tarragó, Computer Science student at UPC (Barcelona) on an AI Erasmus at Kristiania University of Applied Sciences (Oslo). It presents education, experience and projects, and lets the visitor download his CV. Success is a recruiter getting in touch or downloading the CV.

## Positioning

A CS student who already has two industry ML internships (computer vision in industrial automation; vision-language models for document extraction in banking) plus a shipped full-stack NASA Space Apps hackathon project built on real Mars terrain data.

## Operating Context

Read on desktop during screening and on phones when opened from LinkedIn. Three languages: Spanish, Catalan and English. The root URL detects the browser language and routes to `/es/`, `/ca/` or `/en/`, falling back to English. Every page has a language switcher.

## Capabilities and Constraints

- Sections: about, experience, education, projects, skills/languages, contact.
- CV download per language (`public/cv/cv-{es,ca,en}.pdf`). Enzo will supply updated PDFs. The current ones (Sep 2025, ES + CA only) are interim placeholders.
- Contact shown on the site: email and LinkedIn only. No phone, no photo.
- Projects must be easy to add later (content collection, one file per project).
- Fully static; no backend, forms or analytics.

## Evidence on Hand

- LinkedIn profile: linkedin.com/in/enzomiquel (source of truth for experience and education).
- Experience: Machine Learning Engineer Intern, Serimag (Mar–Aug 2026, Barcelona, hybrid); Intern, Computer Vision & Industrial Automation, AIS Vision Systems (Nov 2025–Mar 2026, hybrid); Private Tutor, Mathematics, self-employed (Sep 2023–Nov 2025).
- Education: Kristiania University of Applied Sciences, Artificial Intelligence (Aug–Dec 2026); UPC, Bachelor's in Computer Science / Informatics Engineering, Computing specialisation (Sep 2023–Jun 2027); FEP Sant Jaume, scientific Batxillerat (2021–2023), PAU 9.25/10 with distinction. UPC grades on the CV: Programming 1 (9.0), Data Structures & Algorithms (9.1).
- Project: Mars Mission Planner, NASA Space Apps Challenge 2026 (Oslo), github.com/NasaSpaceAppsOslo2026/Mars_Mission_Planner. Route planner over HiRISE terrain of Jezero crater; FastAPI + React/TypeScript/Leaflet + Python data pipeline; Docker deployment and Android APK.
- Languages: Catalan (native), Spanish (native), English (B2, certified).
- No testimonials, awards (beyond PAU distinction), metrics or hackathon placement are confirmed. Do not invent them.

## Product Principles

- Facts first: every claim traces back to LinkedIn, the CV or a repo.
- A recruiter gets name, role focus, CV and contact within the first screen.
- Projects carry the proof: show what was built and with what, linked to the code.
- Three languages are equal citizens; no untranslated fragments.

## Accessibility & Inclusion

WCAG 2.2 AA: semantic headings, keyboard-reachable language switcher, sufficient contrast, `lang` attribute per page, reduced-motion respected.
