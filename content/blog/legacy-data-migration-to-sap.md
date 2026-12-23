---
title: "Legacy Data Migration to SAP S/4HANA: Moving Non-SAP Data Without Surprises"
excerpt: "How to move data from a non-SAP legacy system into SAP S/4HANA: what to bring, how it loads, how to map and validate it, and how to prove it arrived."
metaTitle: "Legacy Data Migration to SAP S/4HANA"
metaDescription: "How to move data from a non-SAP legacy system into SAP S/4HANA: what to bring, how it loads, how to map and validate it, and how to prove it arrived."
tag: "SAP Transformation"
author: "Prakash Palani"
slug: "legacy-data-migration-to-sap"
topic: "sap-transformation"
subtopic: "migration-paths-programmes"
teams: ["programme-leadership"]
publishedAt: "2026-12-23"
---

**The short answer.** Moving from a non-SAP legacy system into SAP S/4HANA is a data project first and a load project second. SAP's Migration Cockpit can take data from any legacy source, but only through file templates or staging tables; direct transfer works only from SAP ERP. Bring master data, open items and balances, and keep detailed history in an archive. Profile the legacy data before mapping, let business owners decide value mappings for things like units, payment terms and organisational codes, route invalid records back to them for correction, and reconcile counts and balances before go-live.

Most S/4HANA advice assumes you are leaving SAP ECC. Plenty of programmes are not. They are replacing a homegrown ERP, a regional system from an acquisition, or an industry package that served one business unit for twenty years. For them, S/4HANA is a new implementation, and the data has to be rebuilt in SAP's terms.

That is a different kind of migration. There is no customer vendor integration to run and no conversion to rehearse. Instead, every field in the old system needs a home in the new one, and many of those homes do not exist until the business decides what they should be.

## Why legacy to SAP is different

- **No shared structures.** A legacy system has its own idea of a customer, a product or a plant. S/4HANA has business partners, material views and organisational units that the old system never had.
- **No direct path.** SAP's direct transfer option connects only to SAP ERP systems. Non-SAP data arrives through files or staging tables.
- **Unknown quality.** Data that worked for the old system's checks may fail S/4HANA's mandatory fields and validations.
- **Lost knowledge.** The people who understood why a field was used a certain way may have moved on. Profiling the data often reveals rules nobody wrote down.

## How legacy data gets into S/4HANA

SAP's Migration Cockpit is the standard route, and SAP describes it as able to migrate from as many legacy systems, SAP or non-SAP, as needed. It offers three methods:

| Method | How it works | Fits non-SAP sources? |
| --- | --- | --- |
| File templates | Download XML or CSV templates per migration object, fill them, upload | Yes; most common, slower at large volumes |
| Staging tables | Tables in a separate SAP HANA schema filled by an ETL tool or other process | Yes; better for large volumes and repeat loads |
| Direct transfer | RFC connection from a compatible SAP ERP system | No; SAP sources only |

For anything beyond a small business unit, staging tables are usually the practical choice. They let the same extraction and transformation run for every mock load and for cutover, instead of rebuilding spreadsheets each time. Our guide to the [SAP Migration Cockpit](/blog/sap-migration-cockpit) explains the methods in more detail.

## What to bring across

| Data | Typical approach |
| --- | --- |
| Customers, suppliers, materials, assets | Migrate active records, cleansed and mapped to S/4HANA structures |
| Open items: orders, invoices, payables, receivables | Migrate what is open at cutover so processes continue |
| Balances: general ledger, inventory, assets | Migrate as of the cutover date, reconciled to the legacy books |
| Closed transactions and detailed history | Usually left in a read-only archive for reference and audit |

The history question deserves a firm answer early. Loading years of closed transactions from a non-SAP system means mapping them to structures they were never designed for. Most programmes keep detailed history in an accessible archive and migrate opening balances, but finance, audit and legal should agree this before the mapping starts.

## Mapping is a business job

Field mapping says where data goes. Value mapping says what it becomes. A legacy payment term "N30" becomes an SAP payment term key. A unit of measure "EA" or "PCS" becomes an SAP unit. A legacy branch code becomes a company code, plant or sales organisation, depending on how the new structure is designed.

These are business decisions, and they should be owned by the people who will live with the result: finance for accounts and payment terms, supply chain for units and plants, sales for customer groupings. Keep the value mapping tables in one controlled place, versioned across mock loads, so a change made in mock two is not lost in mock three. Our guide to [SAP data migration mapping](/blog/sap-data-migration-mapping) covers the structure.

## Profile before you map

Profiling the legacy data first saves rework. It shows which fields are actually populated, which values occur and how often, where formats are inconsistent and where duplicates hide. A field the specification calls mandatory may be empty in a third of records. A "country" field may contain free text in five languages. Knowing that before mapping lets the business decide how to handle it once, instead of discovering it in every load.

Duplicates matter especially when several legacy systems feed one S/4HANA system. The same supplier may exist in each, under slightly different names. Fuzzy matching on names and addresses finds them, and the business decides which record survives.

## Close the loop with the business

The fastest legacy migrations treat invalid records as a workflow, not a report. When a record fails a rule, it goes to the person who can fix it, with the reason, and the corrected record comes back into the next load automatically. A spreadsheet of 4,000 errors emailed to a project mailbox does not get fixed. Forty records sent to each of the people who own them usually does.

## Reconcile before you switch off the old system

When the legacy system is replaced, it usually stops being updated and is later retired. That makes reconciliation at cutover the last chance to prove that what was migrated matches. Compare counts by object, balances by account and key values such as open order quantities between the legacy system and S/4HANA. Finance should sign balances; process owners should sign master data and open items. Our guide to [SAP data reconciliation](/blog/sap-data-reconciliation) explains the method.

## Plan the cutover delta

The legacy system keeps running while you rehearse. Orders are created, invoices posted and suppliers added right up to cutover. Decide early which objects will be loaded in full at cutover and which can be loaded ahead and topped up with the changes since, and agree a short freeze on master data changes before go-live. The rehearsals should time each step so the cutover window is based on measured durations, not estimates.

## How long it takes

Timelines depend on the number of sources, objects and mock loads, and on how quickly the business makes mapping decisions. The pattern that keeps them short is repeatable automation: the same extraction, rules, transformation and loading for every mock, improving each time. GRT Ethanol used this approach in its S/4HANA programme on GROW with SAP and met a three-month target for its legacy data loads. If you are moving to SAP's public cloud edition, our guide to [GROW with SAP data readiness](/blog/sap-grow-data-readiness) covers the specifics.

## Where deKorvai fits

deKorvai connects to legacy sources including Oracle, SQL Server and other relational databases, and reads files and other formats such as CSV, Excel, JSON and Parquet, with rule-based selective extraction. It profiles the data, applies your business and technical rules, and emails invalid records to the responsible user, who returns a corrected file. Transformation rules map legacy values to the S/4HANA model, and valid records are loaded into Migration Cockpit staging tables, simulated and then migrated. The result is reconciled against the source, with every step logged for audit.

## Key takeaways

- **Non-SAP sources load through files or staging tables,** not direct transfer.
- **Migrate active master data, open items and balances;** archive detailed history.
- **Value mapping is a business decision,** owned and versioned in one place.
- **Profile first and route failures to owners** to shorten every load cycle.

## Legacy data migration to SAP, answered

### Can the SAP Migration Cockpit load data from non-SAP systems?

Yes. SAP describes the Migration Cockpit as able to migrate from SAP and non-SAP legacy systems. Non-SAP data is loaded through file templates or staging tables; the direct transfer method only works with SAP ERP sources.

### Should we migrate historical transactions from the legacy system?

Usually not in detail. Most programmes migrate active master data, open items and balances, and keep closed transactions in a read-only archive for reference and audit. Agree this with finance, audit and legal early.

### Files or staging tables for legacy data?

File templates work for small volumes. Staging tables suit larger volumes and repeated mock loads, because an ETL process can refill them consistently each time.

### Who should own value mapping?

The business owners who will use the result: finance for accounts and payment terms, supply chain for units and plants, sales for customer groupings. Keep the mappings in one versioned place.

### How long does a legacy to S/4HANA data migration take?

It depends on sources, objects and decision speed. Repeatable automation of extraction, validation and loading shortens it; GRT Ethanol met a three-month target for its legacy data loads on GROW with SAP.
