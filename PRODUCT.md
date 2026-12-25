# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

**Primary: official verifiers.** Authorities, partners, banks and online platforms checking that the foundation is real and registered. They arrive with a specific fact to confirm (legal name, registration number, address, phone, certificate) and may read Arabic or English.

The site also speaks to young people with project ideas, supporters, and people interested in the programs. These are secondary.

## Product Purpose

The official website of مؤسسة سنبلة الحياة للخدمات العامة والصحية (SUNBULAT AL-HAYAT FOUNDATION FOR PUBLIC AND HEALTH SERVICES), a non-governmental organization registered in Iraq. It presents the foundation, its programs, its values and its legal details.

Success means the visitor leaves trusting that the foundation is real, registered and transparent.

## Positioning

People run their own projects inside the foundation, which gives them its organizational and logistical framework. Each project is led by its own team.

## Operating Context

- Verifiers compare the site with official documents, so names, numbers and the address must match the registration certificate.
- `/privacy.html` is a static page that must stay readable without JavaScript. `/app/privacy` redirects to it because that address is already published.
- `index.html` repeats the legal details in a `noscript` block for visitors and crawlers that do not run JavaScript.

## Capabilities and Constraints

- Vue 3 and Vite single-page site with hash routes, deployed to GitHub Pages at sunbulatalhayat.org.
- Arabic, right to left, is the main language. Legal and contact details also appear in English. There is no language switch.
- Programs: القرض الحسن (interest-free loans), منصة سنبلة (petition app on Google Play and the App Store), حوكمة التبرع الصحي and الوصية الإلكترونية. The site describes the last two as still in preparation, so they must not be presented as available.
- Petition pages (`/petition/:id`) depend on an API at `sunbla.azurewebsites.net`. That host did not resolve when checked on 2026-12-25, so petitions cannot load.
- Undecided: whether the petition service will return, and at what address.

## Brand Commitments

Do not change any of these without asking:

- The wheat logo and its green, gold and blue, with the calligraphic name (`public/name.svg`) beside it in the header.
- The grey and black impossible triangle on the home page (`public/triangle.png`). A version in brand colours was tried and rejected.
- The small gold labels above the home page section headings, in the bright brand gold. Removing them and darkening them were both tried and rejected. The label on the gold section is dark so that it stays visible.
- Legal and registration text in both languages.
- Quran and hadith wording and references on the القرض الحسن page.

## Evidence on Hand

- Registration certificate: `public/certificate.jpg` (No. 1ML2112001, Ref 5092, issued 2021-12-05).
- Registered address, phone and email, shown on the contact and about pages and in the footer.
- An introductory video on YouTube, embedded on the about page.
- App screenshots: `public/screen1.png` to `public/screen4.png`, and `public/app.png`.
- Not available, so never invent: impact figures, beneficiary numbers, testimonials, partner names, financial reports.

## Product Principles

1. Verifiable facts come first: make the registration, address and certificate easy to find and check.
2. Legal details read the same everywhere they appear.
3. Claim only what is true today, and say plainly when a program is still in preparation.
4. Arabic leads, and English gives verifiers what they need.
