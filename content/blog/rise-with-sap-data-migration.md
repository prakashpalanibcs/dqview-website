---
title: "RISE with SAP Data Migration: What RISE Covers and What Your Team Still Owns"
excerpt: "What RISE with SAP covers for data migration, what SAP's roles and responsibilities document leaves to you, and how to plan the data workstream before you sign."
metaTitle: "RISE with SAP Data Migration: Who Owns What"
metaDescription: "What RISE with SAP covers for data migration, what SAP's roles and responsibilities document leaves to you, and how to plan the data workstream before you sign."
tag: "SAP Transformation"
author: "Prakash Palani"
slug: "rise-with-sap-data-migration"
topic: "sap-transformation"
subtopic: "migration-paths-programmes"
teams: ["programme-leadership"]
publishedAt: "2026-12-23"
---

**The short answer.** RISE with SAP packages S/4HANA Cloud Private Edition with infrastructure and technical operations, but SAP's published roles and responsibilities document does not list data migration as a standard service. SAP builds the landscape, adds a production test run when the set-up is a migration, and refreshes systems, explicitly without masking or scrambling. Anything not purchased or listed as standard is the customer's responsibility. So deciding what data to bring, cleansing, mapping, loading, reconciling, protecting test copies and governing data after go-live stay with your team and your partners. Plan that workstream before you sign.

RISE with SAP changes a lot about how an S/4HANA programme is bought and run. Infrastructure, technical operations and the software subscription come in one contract, and SAP takes on work your basis team used to do. It is easy to assume the data comes along with it.

It does not. SAP publishes a roles and responsibilities document for S/4HANA Cloud Private Edition that sets out which tasks are standard, which are optional extras and which stay with the customer. Reading it with a data lens shows where the work actually sits.

## What SAP's roles and responsibilities document says

The document is long and versioned, and the version attached to your contract is the one that counts. In the 2025 edition we reviewed, the tasks that touch data and migration look like this:

| Activity | Status in SAP's document | What it means for you |
| --- | --- | --- |
| Install the cloud landscape set out in the contract | Standard | SAP provides the systems you will migrate into |
| One additional test run of production when the set-up is a migration | Standard | A technical rehearsal, not data validation |
| Data transfer from cloud storage to the managed server during onboarding | Standard | SAP moves files you have prepared; it does not prepare them |
| Migration-assisted support | Additional service, only where migration partners are engaged | Your partner leads; SAP supports |
| System refreshes by homogeneous copy, up to twelve per system per contract year | Standard | Production data lands in non-production regularly |
| Masking or scrambling during those copies | Explicitly not included | You need your own masking step |
| Tasks not purchased or not provided as part of the standard service | Customer responsibility | Data selection, cleansing, mapping, loading, reconciliation |

The last line is the one that matters most. The document states that tasks and efforts not purchased by the customer or not provided by SAP as part of the standard service are the customer's responsibility. We did not find data migration listed as a standard service, so unless your contract adds it, the data workstream is yours.

## The data work that stays with you

That workstream is the same one any S/4HANA programme needs, whether or not RISE is involved:

- **Scope and selection.** Which company codes, objects, history and records come across, and which are left behind.
- **Cleansing.** Duplicates, incomplete records and inconsistencies fixed before they are loaded, not after.
- **Mapping and transformation.** Old structures to new ones, especially if processes are being redesigned.
- **Loading.** SAP's Migration Cockpit is included with S/4HANA licences, but someone has to prepare the data and run the loads.
- **Validation and reconciliation.** Proof that what arrived matches what left. See [SAP data reconciliation](/blog/sap-data-reconciliation).
- **Test data protection.** Mock migrations and refreshes put real personal data into non-production systems.
- **Governance after go-live.** Advisers such as PwC point out that master data governance sits on the business side of the RISE split, with the customer.

## Why the refresh line deserves attention

Twelve refreshes per system each contract year is useful: testers and trainers get current data. But each refresh copies production into a non-production system, and SAP's document is explicit that masking and scrambling are not part of that service. Under GDPR, India's DPDP Act and similar laws, personal data in a test system is still personal data.

If you plan to use refreshes, plan the masking step that follows each one, and agree who triggers it. Otherwise every refresh quietly widens the number of people who can see salaries, bank details and customer contacts. Our guide to [production data in test environments](/blog/production-data-in-test-environments) covers the options.

## Questions to settle before you sign

| Question | Why it matters |
| --- | --- |
| Which version of the roles and responsibilities document applies to us? | Terms change between editions |
| Which migration services are in our contract, and who delivers them? | Additional services depend on partner involvement |
| Who prepares, cleanses and maps the data? | Usually your team and partner, not SAP |
| Who runs the Migration Cockpit loads and fixes errors? | Load errors need business decisions |
| Who reconciles and signs off each mock migration? | Finance and process owners must sign |
| How will copied data be masked after each refresh? | Not included in SAP's copy service |
| Who owns data quality after go-live? | Quality drifts without ongoing checks |

## How to plan a RISE data workstream

**Start with an assessment.** Profile your ECC and other sources to see how much data is active, how many duplicates exist and what will fail S/4HANA's mandatory checks. Our [S/4HANA migration assessment](/blog/s4hana-migration-assessment) guide lists the nine questions to answer.

**Agree the split of work.** Write down what SAP, your system integrator, your data platform and your business teams each do. The roles and responsibilities document covers SAP; you need the same clarity for everyone else.

**Build rules once.** The validation, transformation and reconciliation rules for the first mock should be the rules for every mock and for cutover, refined each time rather than rewritten.

**Protect every copy.** Mock data, refreshed systems and training clients all need masking that keeps data realistic and consistent across connected systems.

**Keep the rules running.** After go-live, turn migration checks into monitoring so the data you cleaned stays clean.

## RISE for new implementations and conversions

RISE is used for both new implementations and conversions of existing ECC systems. In a new implementation, the data question is mainly selection and transformation: what to load into a clean system. In a conversion, it is mainly preparation: clearing finance inconsistencies, completing business partner conversion and reducing volume before the move. Either way, the work is the customer's unless contracted otherwise. If you are considering SAP's public cloud route instead, see our guide to [GROW with SAP data readiness](/blog/sap-grow-data-readiness).

## Common RISE data mistakes

- **Budgeting the subscription but not the data.** The contract price covers the platform; the cleansing, mapping and reconciliation effort sits in a separate line that is often missing.
- **Leaving business owners out until testing.** Decisions on scope, duplicates and history need process owners from the first mock, not the last.
- **Treating refreshes as harmless.** A refreshed test system holds the same personal data as production until it is masked.

## Where deKorvai fits

deKorvai covers the data workstream that RISE leaves with you, for S/4HANA in the cloud or on premise. It extracts selectively from ECC and other sources, profiles data against your rules, routes invalid records to their owners, transforms and maps to the S/4HANA model, simulates loads in the Migration Cockpit, then loads and reconciles. Production data used in mocks or refreshed systems is scrambled with predefined profiles that keep it realistic and consistent across systems. After go-live, the same rules support post-go-live validation and ongoing monitoring.

## Key takeaways

- **RISE covers platform and technical operations,** not the content of your data.
- **Read the roles and responsibilities version** attached to your own contract.
- **Refreshes are included, masking is not;** plan a masking step after each copy.
- **Budget a data workstream** with owners, tooling and partner scope.

## RISE with SAP data migration, answered

### Does RISE with SAP include data migration?

SAP's published roles and responsibilities document for S/4HANA Cloud Private Edition does not list data migration as a standard service. It states that tasks not purchased or not provided as part of the standard service are the customer's responsibility. Check your own contract for any additional services.

### Who migrates the data in a RISE project?

Usually the customer's team with a system integrator or data partner. SAP provides the landscape and some technical onboarding support, and can provide migration-assisted support as an additional service where migration partners are engaged.

### Are system refreshes in RISE masked?

SAP's document includes up to twelve homogeneous system copies per system per contract year and states that this does not include data masking or scrambling. You need your own masking step after each refresh.

### Is the SAP Migration Cockpit included with RISE?

The Migration Cockpit is embedded in S/4HANA and included in its licences. Preparing data, running loads and fixing errors are still project tasks.

### What should we ask SAP before signing RISE?

Which version of the roles and responsibilities document applies, which migration services are in the contract, who reconciles and signs off mock migrations, and how refreshed data will be masked.
