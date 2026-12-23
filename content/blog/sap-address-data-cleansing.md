---
title: "SAP Address Data Cleansing: Fix Customer and Vendor Addresses Before Go-Live"
excerpt: "How to cleanse customer and supplier addresses in SAP before S/4HANA: the common problems, what they cost in deliveries, payments and tax, and who fixes them."
metaTitle: "SAP Address Data Cleansing Before Go-Live"
metaDescription: "How to cleanse customer and supplier addresses in SAP before S/4HANA: the common problems, what they cost in deliveries, payments and tax, and who fixes them."
tag: "Data Quality"
author: "Prakash Palani"
slug: "sap-address-data-cleansing"
topic: "sap-transformation"
subtopic: "data-preparation"
teams: ["finance", "procurement", "sales"]
publishedAt: "2026-12-23"
---

**The short answer.** SAP address data cleansing fixes customer and supplier addresses before they move into S/4HANA business partners. The usual problems are incomplete fields, free text in the wrong place, inconsistent country and region codes, postal codes in the wrong format, outdated addresses and the same company stored twice with slightly different addresses. They cost failed deliveries, returned payments, wrong tax and missed duplicates. Profile addresses by country, standardise formats, complete mandatory fields, use address similarity to find duplicates, and route records the data team cannot fix to the owners in sales, procurement and logistics.

Nobody budgets for addresses. They are entered once when a customer or supplier is created, updated occasionally when someone remembers, and otherwise left alone for years. Then a migration to S/4HANA arrives, business partners need complete and consistent data, and the address field turns out to hold everything from a full postal address to "see email from John".

Cleaning addresses before the move is one of the most practical data tasks in a migration. The work is concrete, the owners are clear, and the benefits show up quickly in deliveries, payments and reporting.

## Why addresses matter more than they look

| Where addresses are used | What goes wrong with bad data |
| --- | --- |
| Deliveries and logistics | Goods sent to old sites, carriers reject incomplete addresses, returns pile up |
| Invoicing and dunning | Invoices and reminders do not reach the customer; payment is delayed |
| Supplier payments | Remittance and correspondence go astray; bank queries increase |
| Tax determination | Where tax depends on location, a wrong address can mean wrong tax |
| Duplicate detection | The same company with two address versions is hard to recognise as one record |
| Compliance screening | Screening customers and suppliers against lists relies on accurate names and addresses |

## The common address problems in SAP

- **Incomplete fields.** Missing postal codes, cities or house numbers.
- **Wrong fields.** Street, building and district crammed into one line, or a contact name in the street field.
- **Inconsistent codes.** Country and region codes that do not match the city, or regions left blank.
- **Format errors.** Postal codes with the wrong length or pattern for the country.
- **Outdated addresses.** Customers and suppliers that moved years ago.
- **Abbreviations and spelling variants.** "St", "Str.", "Street" and "Strasse" for the same thing, which hide duplicates.
- **Free-text notes.** Delivery instructions or comments stored in address fields.

## How to cleanse addresses before go-live

1. **Profile by country.** Address rules differ by country, so measure completeness and format per country, not globally. A single "postal code present" rate hides the country where half of them are wrong.
2. **Agree rules with owners.** Which fields are mandatory, which formats apply per country, how to treat post office boxes and delivery instructions.
3. **Standardise.** Apply consistent casing, abbreviations and field usage. Move information that is in the wrong field to the right one where the rule is clear. See [data standardization](/blog/data-standardization).
4. **Validate formats.** Check postal code patterns, country and region combinations and mandatory fields against the rules.
5. **Complete and correct.** Records that cannot be fixed by rule go to the owner who knows the customer or supplier.
6. **Find duplicates.** Use name and address similarity together to find the same company stored more than once.
7. **Re-check before each load.** Addresses keep changing while ECC runs.

## An example rule set

| Rule | Example check | Owner |
| --- | --- | --- |
| Mandatory fields | Street, city, postal code and country filled for every active partner | Data team, with sales and procurement |
| Country format | Postal code matches the pattern for its country | Data team |
| Region consistency | Region code exists for the country and fits the city | Data team |
| Field usage | No contact names or instructions in street fields | Data team |
| Currency of data | Partners with returned mail or failed deliveries reviewed | Sales, procurement, logistics |
| Duplicates | Same name and similar address flagged for review | Owners decide survivor |

Start with a handful of rules like these, measure them per country and add more only where the results show a real problem. A short rule set that owners understand achieves more than a long one nobody reads.

## Measure progress

Report the share of active partners passing all address rules, per country and per owner, before every mock load. Owners respond to a number that is theirs and visibly moving, far more than to a generic request to "clean up the addresses".

## Format checks versus address verification

Format checks confirm that an address is complete and correctly structured: the postal code has the right pattern, the region exists in that country, the mandatory fields are filled. They cannot confirm that the address actually exists or that the company is still there. For that, organisations use specialist address verification services with postal reference data, or confirm with the customer or supplier directly. For most migrations, rigorous format checks plus owner confirmation for important accounts gets most of the benefit; decide where full verification is worth the cost.

## Who owns address quality

| Partner type | Owner | Typical decisions |
| --- | --- | --- |
| Customers | Sales operations or credit management | Which address is current; which accounts are inactive |
| Suppliers | Procurement or accounts payable | Which address receives orders and payments |
| Ship-to and delivery points | Logistics | Delivery details and site changes |

The data team can measure and standardise, but only owners can say which of two addresses is correct, or whether a customer has moved. Send each owner only the records they are responsible for, with the specific problem stated, and track the fixes.

## Addresses and the business partner

In S/4HANA, customers and suppliers become business partners. If one company is both your customer and your supplier, its two ECC records can become one business partner, which only works if their names and addresses can be recognised as the same organisation. Clean, standardised addresses make that matching reliable and reduce the manual review in [business partner conversion](/blog/business-partner-conversion-s4hana).

## Keep addresses clean after go-live

Apply the same format rules at the point of entry so new business partners are created correctly, run the checks regularly on existing records, and give owners a simple scorecard of address quality for their accounts. Address quality decays steadily as companies move, merge and close, so the goal is to catch changes early rather than cleanse again at the next project.

## Common mistakes

- **Fixing addresses in the target only.** Cleansing in ECC before extraction means every mock load benefits.
- **One rule for all countries.** Address formats vary too much for a single pattern.
- **Overwriting without evidence.** Automatic corrections should be logged, so owners can see what changed.
- **Ignoring inactive accounts.** Decide whether they migrate at all before spending effort cleaning them.

## Where deKorvai fits

deKorvai extracts supplier and customer data including address, tax and bank details, and profiles it against configurable rules for completeness, format and consistency, including mandatory field checks. Cleansing and standardisation run as part of the ETL workflow, with quality gates before load. Records that fail are emailed to the responsible user with the reason, and the corrected file comes back into the next run. Fuzzy matching helps find duplicate partners, and scorecards show owners how address quality improves before go-live.

## Key takeaways

- **Addresses drive deliveries, payments, tax and duplicate detection.**
- **Profile and set rules per country,** not with one global measure.
- **Standardise by rule, then route the rest to owners** who know the account.
- **Use name and address together** to find duplicate partners.

## SAP address data cleansing, answered

### What is address data cleansing in SAP?

It is checking and correcting customer and supplier addresses so they are complete, correctly structured for their country, current and free of duplicates, usually before migrating them to S/4HANA business partners.

### What are the most common address problems?

Missing postal codes or cities, information in the wrong fields, inconsistent country and region codes, wrong postal code formats, outdated addresses, abbreviation variants and free-text notes in address fields.

### Do we need an address verification service?

Format checks confirm structure and completeness. Verification against postal reference data confirms the address exists. Many migrations use rigorous format checks plus owner confirmation, and verification for selected accounts.

### Who should fix customer and supplier addresses?

Owners who know the accounts: sales operations or credit for customers, procurement or accounts payable for suppliers and logistics for delivery points. The data team measures, standardises and routes the rest.

### Why do addresses matter for business partner conversion?

When one company is both customer and supplier, matching its records into one business partner depends on recognising the same name and address. Clean addresses make that matching reliable.
