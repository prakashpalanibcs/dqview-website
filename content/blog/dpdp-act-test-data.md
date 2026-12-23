---
title: "DPDP Act Test Data: Mask Personal Data in Non-Production Before May 2027"
excerpt: "India's DPDP Rules name masking as a security safeguard and core duties apply from May 2027. What that means for test, development and training data."
metaTitle: "DPDP Act Test Data: Masking Before May 2027"
metaDescription: "India's DPDP Rules name masking as a security safeguard and core duties apply from May 2027. What that means for test, development and training data."
tag: "Data Security & Privacy"
author: "Prakash Palani"
slug: "dpdp-act-test-data"
topic: "data-security-privacy"
subtopic: "regulation-compliance"
teams: ["security-compliance"]
publishedAt: "2026-12-23"
---

**The short answer.** India's Digital Personal Data Protection Rules, 2025 were notified on 13 November 2025, and most core obligations take effect 18 months later, in May 2027. Rule 6 requires reasonable security safeguards for personal data, including data handled by processors, and names encryption, obfuscation, masking and virtual tokens as measures. Nothing exempts test, development or training copies. Masking personal data before it reaches non-production, consistently across connected systems and after every refresh, is one of the most direct ways to reduce exposure. This is not legal advice; confirm your obligations with counsel.

Ask an Indian enterprise where its customer and employee data lives, and the answer is usually the production ERP, the CRM and the payroll system. Ask where copies of that data live, and the list grows: quality and test systems refreshed from production, development databases, training clients, a vendor's environment for a support project, a spreadsheet extract for a migration rehearsal.

The Digital Personal Data Protection Act and its Rules do not distinguish between the original and the copy. Personal data is personal data wherever it sits. With the main obligations arriving in May 2027, non-production environments are one of the most practical places to start.

## What happens when

| Date | What takes effect |
| --- | --- |
| 13 November 2025 | DPDP Rules, 2025 notified; Data Protection Board provisions start |
| November 2026 | Consent manager registration provisions |
| May 2027 | Most core obligations, including the duties of data fiduciaries and the security safeguards in Rule 6 |

From December 2026, that leaves organisations roughly five months. Masking programmes for large SAP and non-SAP landscapes take time to design and test, so the window is not long.

## What Rule 6 asks for

Rule 6 requires a data fiduciary to protect personal data in its possession or control, including processing carried out by a data processor on its behalf, with reasonable security safeguards. It lists the minimum measures:

| Rule 6 measure | What it means for test data |
| --- | --- |
| Securing data through encryption, obfuscation, masking or virtual tokens | Mask personal fields before copies reach non-production |
| Access control over computer resources | Limit who can open test and development systems |
| Logs and monitoring to detect and investigate unauthorised access | Log access to non-production too |
| Measures for continued processing, such as backups | Plan how masked environments are restored |
| Retaining relevant logs and data for one year | Keep masking and access logs as evidence |
| Security provisions in contracts with data processors | Cover testing and support vendors explicitly |
| Organisational measures to make safeguards effective | Make masking a standard step, not a one-off |

The Act's penalty schedule allows the Data Protection Board to impose up to ₹250 crore for failing to take reasonable security safeguards and up to ₹200 crore for failing to notify a breach. A breach from a test system is still a breach.

## Why non-production is a weak spot

- **More copies.** Each refresh, rehearsal or training client is another place the same data lives.
- **More people.** Testers, developers, consultants and vendor teams often have broad access in non-production.
- **Weaker controls.** Monitoring, access reviews and logging are usually lighter than in production.
- **Longer life.** Old test systems and extracts are forgotten rather than retired.

Masking addresses all four at once: if the copy no longer holds real personal data, the extra people, weaker controls and forgotten extracts carry far less risk. Our guide to [production data in test environments](/blog/production-data-in-test-environments) covers the general case.

## Masking compared with the alternatives

| Approach | What it does | Where it falls short for test data |
| --- | --- | --- |
| Access control only | Restricts who can see non-production | Real data still sits in more places; vendors still need access |
| Encryption | Protects data at rest or in transit | Testers see real values once decrypted |
| Synthetic data | Generates artificial records | Hard to reproduce real edge cases and cross-system links |
| Masking (scrambling) | Replaces real personal values with realistic substitutes | Needs care to keep data consistent across systems |

Most organisations combine them. Masking does the heavy lifting for test data because it keeps the volume and patterns of real data while removing the real identities. For the difference between masked and anonymised data, see [data masking vs anonymization](/blog/data-masking-vs-anonymization).

## What good test data masking looks like

- **Realistic.** Names look like names, account numbers pass format checks, so tests behave as they would in production.
- **Consistent.** The same customer masks to the same value in the ERP, the CRM and the data warehouse, so integrations and reports still reconcile.
- **Field-level.** Only personal fields change; prices, quantities and configuration stay intact.
- **Repeatable.** Every refresh is masked the same way, automatically, before users get access.
- **Evidenced.** Each run is logged, which supports the one-year log retention Rule 6 describes.

## Vendors, processors and cross-border teams

Rule 6 covers personal data processed by a data processor on the fiduciary's behalf and expects security provisions in processor contracts. Testing partners, support vendors and system integrators are typical processors. If they work in your test systems, the data there is your responsibility.

Section 16 of the Act lets the Central Government restrict transfers of personal data to countries it notifies. Teams that support Indian systems from abroad should track those notifications. Sharing masked test data rather than real personal data reduces the exposure either way.

## A plan for the next five months

1. **Inventory.** List every non-production system and regular extract that receives production data.
2. **Classify.** Identify the personal fields in each: names, contacts, government identifiers, bank details, salaries.
3. **Prioritise.** Start with systems that have the widest access or vendor involvement, often SAP quality and training clients and HR systems.
4. **Mask.** Define field-level rules, test them for realism and cross-system consistency, then make masking part of every refresh.
5. **Contract.** Update processor agreements to cover test environments.
6. **Evidence.** Keep logs of masking runs and access, and retain them.

## Questions your board will ask

- **How many systems outside production hold real personal data today?** Few organisations can answer this quickly, which is why the inventory comes first.
- **Which vendors can see that data?** Testing, support and integration partners often have the widest access.
- **What happens after the next refresh?** If masking is manual, the honest answer is often "nothing, until someone remembers".
- **Could we show evidence to the Data Protection Board?** Logs of masking runs and access are what turn a policy into proof.

## Where deKorvai fits

deKorvai scrambles production data for SAP and non-SAP non-production environments with field-level control. Predefined profiles cover customer and vendor master data, business partners, employee and payroll data, and bank and IBAN details, using functions such as scramble, shuffle, character set replacement and constant mapping. Scrambling keeps functional and referential integrity and applies consistent logic across multiple databases, so connected systems still line up. A test mode lets you check results before a full run, and every operation is logged for audit.

Coromandel International uses deKorvai to scramble SAP and non-SAP applications for compliant test environments. deKorvai supports your safeguards; it does not on its own make an organisation compliant with the DPDP Act, and you should confirm your obligations with legal counsel.

## Key takeaways

- **Core DPDP obligations apply from May 2027;** test copies are not exempt.
- **Rule 6 names masking** among the security measures a fiduciary should use.
- **Processors count:** vendor and offshore test environments are your responsibility too.
- **Mask consistently and after every refresh,** and keep the logs.

## DPDP Act and test data, answered

### When do the DPDP Rules take effect?

The Digital Personal Data Protection Rules, 2025 were notified on 13 November 2025. Some provisions applied immediately, consent manager provisions follow after one year, and most core obligations, including Rule 6 security safeguards, take effect after 18 months, in May 2027.

### Does the DPDP Act apply to test and development data?

The Act and Rules do not exempt non-production copies. Personal data in a test, development or training system is still personal data, and Rule 6 safeguards cover data in the fiduciary's possession or control, including data handled by processors.

### Does the DPDP Act require data masking?

Rule 6 lists securing personal data through encryption, obfuscation, masking or the use of virtual tokens among the minimum security measures. It does not prescribe one technique, so organisations choose what is reasonable for each context.

### What are the penalties for weak security safeguards?

The Act's schedule allows penalties of up to ₹250 crore for failing to take reasonable security safeguards to prevent a personal data breach, and up to ₹200 crore for failing to notify a breach.

### Is masked test data still personal data under the DPDP Act?

It depends on whether individuals can still be identified, directly or by combining data. This is a legal question for your counsel; the practical aim of masking is to remove real identities from non-production copies.
