---
title: "SAP Client Copy Anonymization: Mask Personal Data After Every Refresh"
excerpt: "A client copy or system refresh puts production personal data into SAP test systems. How to anonymise or mask it after every copy, keep it usable, and prove it."
metaTitle: "SAP Client Copy Anonymization: Mask After Refresh"
metaDescription: "A client copy or system refresh puts production personal data into SAP test systems. How to anonymise or mask it after every copy, keep it usable, and prove it."
tag: "Test Data"
author: "Prakash Palani"
slug: "sap-client-copy-anonymization"
topic: "test-data"
subtopic: "sap-test-data"
teams: ["security-compliance", "qa-testing"]
publishedAt: "2026-12-23"
---

**The short answer.** SAP client copies and system refreshes copy production data, including customer, supplier, employee and bank details, into test, quality and training systems. The copy tools themselves do not anonymise anything, and in RISE with SAP the included system copies explicitly exclude masking and scrambling. Add a masking step after every copy and before users get access: replace personal fields with realistic, consistent substitutes, keep references between records intact, check the result in a test run and log each execution. Note that masked data is often pseudonymised rather than fully anonymised under GDPR, so access controls still matter.

Refreshing a test or quality system from production is routine in SAP landscapes. Testers get current data, defects can be reproduced, training reflects reality. The Basis team runs a client copy or a full system copy, performs the post-copy steps and hands the system back.

What usually is not in that list is the data protection step. The refreshed system now holds the same customer contacts, supplier bank accounts, employee salaries and business partner details as production, available to a wider group of people with fewer controls. This guide covers how to add that step and make it routine.

## How SAP copies data into test

| Method | What it does | Transactions |
| --- | --- | --- |
| Local client copy | Copies a client within the same SAP system | SCCL, or SCCLN from SAP_BASIS 7.54 |
| Remote client copy | Copies a client from another system over an RFC connection | SCC9, or SCC9N |
| Client transport | Exports a client to files and imports it into another system | SCC8 or SCC8N for export; SCC7 or SCC7N for post-processing |
| System copy or refresh | Copies an entire system, usually production to quality or test | Performed by Basis or, in RISE, by SAP as a service |

None of these methods changes the data being copied. That is by design: a copy is meant to be faithful. Protecting personal data is a separate step that has to be added afterwards.

## RISE with SAP makes this more pressing

In SAP's published roles and responsibilities for S/4HANA Cloud Private Edition, homogeneous system copies are a standard service, with up to twelve refreshes per system each contract year. The same document states that this service does not include data masking or scrambling. Twelve refreshes a year is useful for testing, and it also means twelve fresh copies of production personal data unless masking follows each one. Our guide to [RISE with SAP data migration](/blog/rise-with-sap-data-migration) covers the wider split of responsibilities.

## What to mask in a refreshed SAP client

| Data area | Examples of personal fields | Why it matters |
| --- | --- | --- |
| Business partners: customers | Names, addresses, phone, email, tax numbers | External individuals and contacts |
| Business partners: suppliers | Names, addresses, bank accounts | Fraud risk from bank details |
| Employees and payroll | Names, addresses, pay, bank details | Highly confidential; see [payroll data masking](/blog/payroll-data-masking-sap) |
| Bank data | Account numbers, IBANs | Direct financial exposure |
| Free text | Notes, long texts, attachments | Often contain personal data nobody expected |

Start with an inventory of the fields your landscape uses. Custom fields and free texts are the ones most often missed.

## Anonymised or masked: be precise

People often ask for "anonymised" test data. Under GDPR, that word has a specific meaning. The Irish Data Protection Commission explains that fully anonymised data, where individuals can no longer be identified, falls outside data protection law, while pseudonymised data, where the link to the original could still be restored, remains personal data. Most test data masking keeps references and patterns intact so systems still work, which usually places it closer to pseudonymisation. That is fine and useful, but it means access controls on test systems still matter. See [data masking vs anonymization](/blog/data-masking-vs-anonymization) for more.

## Keep the refreshed system usable

A masked system that testers cannot use will be bypassed. Good masking keeps:

- **Realistic formats,** so validations, payment files and address checks still pass.
- **Referential integrity,** so a business partner masked in master data matches the same partner in orders and invoices.
- **Consistency across systems,** so interfaces to CRM, warehouse or banking test systems still line up.
- **Business values,** such as prices, quantities and configuration, which carry no personal data and which tests depend on.

## Make it part of every refresh

1. **Copy:** Basis runs the client or system copy and the technical post-copy steps.
2. **Lock:** the target stays closed to end users until masking completes.
3. **Mask:** the agreed rules run on all personal fields, with the same logic as every previous refresh.
4. **Check:** spot checks confirm no real values remain and key processes still work.
5. **Release:** the system opens to testers, with a log of what was masked and when.

The order matters. Masking that happens "later this week" means a few days in which a refreshed system holds real data with test-level access.

## Who owns the step

Basis owns the copy. Data protection or security owns the standard of protection. Business owners, for customers, suppliers and HR, decide which fields matter for testing and how they may change. Write the masking rules down, have all three groups agree, and review them when new fields, systems or regulations appear.

## Copies, subsets and TDMS

Some organisations reduce what is copied, using subsets of data rather than full clients, which shortens refreshes and limits exposure. Subsetting and masking work well together, but subsetting alone still copies real personal data. If you are reviewing how test systems are built as part of an S/4HANA move, our guide to [SAP TDMS replacement](/blog/sap-tdms-replacement) covers the options.

## Common objections, and answers

**"Masked data will break our tests."** Only if the masking ignores formats and references. Realistic, consistent masking keeps processes running; run the masking in test mode first and let key users try their scenarios before the rules go live.

**"It will make refreshes longer."** It adds a step, which is why it should be automated and timed in the refresh plan. A refresh that is a few hours longer is easier to defend than a breach from a test system.

**"Only our own staff use the test system."** Internal staff, contractors and partners who have no business need to see salaries or customer contacts in production should not see them in test either. Data protection laws do not exempt internal access.

**"We restrict access instead."** Access control is necessary, but test systems tend to collect access over time. Masking limits the damage when access drifts.

## Keep the evidence

Each masking run should leave a record: which system, which client, which rules, when, by whom and with what result. If a regulator, auditor or customer asks how personal data in your test systems is protected, that log answers the question far better than a policy document.

## Where deKorvai fits

deKorvai scrambles production data in sandbox, quality and test clones so they can be used safely. Predefined profiles cover customer and vendor master data, business partners, employee and payroll data, and bank and IBAN details, with field-level control over what changes. Scrambling keeps functional and referential integrity and applies consistent logic across multiple databases, so SAP and connected non-SAP systems still match after a refresh. A test mode lets you verify results before a full run, and every execution is logged for audit.

## Key takeaways

- **Client and system copies never mask data on their own.**
- **RISE system copies exclude masking;** plan your own step after each one.
- **Mask before users get access,** not after someone notices.
- **Masked test data is often pseudonymised,** so keep access controls in place.

## SAP client copy anonymization, answered

### Does an SAP client copy anonymise data?

No. Local, remote and transport-based client copies reproduce the source data faithfully. Protecting personal data requires a separate masking step after the copy.

### Which transactions are used for SAP client copies?

SCCL or SCCLN for local copies, SCC9 or SCC9N for remote copies, and SCC8 or SCC8N to export a client with SCC7 or SCC7N for import post-processing, according to SAP's training material. The N versions apply from SAP_BASIS 7.54.

### Are RISE with SAP system refreshes masked?

SAP's published responsibilities for S/4HANA Cloud Private Edition include up to twelve system copies per system per contract year and state that this does not include data masking or scrambling.

### Is masked SAP test data anonymous under GDPR?

Not necessarily. If individuals could still be re-identified, for example because the original data is retained, regulators such as the Irish Data Protection Commission treat it as pseudonymised, which is still personal data.

### When should masking run after a refresh?

Immediately after the copy and technical post-processing, before end users are given access to the refreshed system.
