---
title: "Oracle to Snowflake Migration: How to Prove Every Table Arrived Intact"
excerpt: "How to prove every table arrived intact in an Oracle to Snowflake migration: the data differences to watch, three levels of validation and business sign-off."
metaTitle: "Oracle to Snowflake Migration: Validate Every Table"
metaDescription: "How to prove every table arrived intact in an Oracle to Snowflake migration: the data differences to watch, three levels of validation and business sign-off."
tag: "Data Integration"
author: "Prakash Palani"
slug: "oracle-to-snowflake-migration"
topic: "data-integration"
subtopic: "data-migration-general"
teams: ["finance", "it-data-engineering"]
publishedAt: "2026-12-23"
---

**The short answer.** An Oracle to Snowflake migration succeeds when you can prove every table arrived intact, not just that the load finished. Watch the differences that change data silently: Oracle treats empty strings as NULL, Oracle DATE values carry a time of day, NUMBER precision and scale may behave differently, and large objects are harder to compare. Snowflake's own guidance uses three validation levels: schema, metrics and row-level. Run schema and metrics checks on every table, row-level checks on the tables that drive financial and regulatory reports, and finish with business reconciliation of key reports before switching Oracle off.

Organisations move from Oracle to Snowflake for many reasons: cost, scale, a cloud strategy, or the need to put analytics and AI on one platform. The technical steps are well documented. Schemas are converted, data is extracted and loaded, code is rewritten.

What decides whether the migration is trusted is simpler and harder: when the finance team opens its month-end report on the new platform, does it show the same number it showed on Oracle? If it does not, nobody cares how fast the load ran. This guide focuses on proving the data arrived intact, and who needs to see that proof.

## Where Oracle and Snowflake treat data differently

A load can complete without errors and still change data. These differences are the usual causes:

| Area | What happens | Why it matters |
| --- | --- | --- |
| Empty strings | Oracle treats an empty string as NULL; Snowflake distinguishes the two | Counts of blanks, filters and joins can change |
| DATE values | Oracle DATE includes a time of day; Snowflake's guidance maps it to a timestamp type | Reports that group by day can shift if time is dropped or zoned |
| Numbers | Snowflake's conversion guidance notes NUMBER columns may not behave identically and sets a default scale | Rounding differences appear in totals |
| Fixed-length text | Trailing spaces in CHAR columns are ignored in Snowflake's comparisons | Keys padded with spaces may match or not match unexpectedly |
| Large objects | Snowflake's validation does not compare metrics for CLOB and limits comparison of binary objects | These columns need their own checks |

None of these are faults in either platform. They are differences in behaviour that a migration has to decide how to handle, field by field, and then test.

## The three levels of validation

Snowflake's own guidance for validating data migrated from Oracle describes three levels, set per table:

- **Schema validation.** Do the tables, columns and data types in Snowflake match what was intended?
- **Metrics validation.** Do column-level measures such as counts, sums, minimums, maximums and distinct values agree between source and target?
- **Row-level validation.** Do individual rows match, compared on their key columns?

Snowflake suggests running schema and metrics validation on all tables and row-level validation on selected tables. That is sensible: row-level comparison is the most expensive, and not every table justifies it.

## Decide the depth by business impact

| Table tier | Examples | Validation depth | Who signs |
| --- | --- | --- | --- |
| Tier 1: financial and regulatory | General ledger, revenue, billing, payroll | Schema, metrics and row-level | Finance controller |
| Tier 2: operational | Orders, inventory, customers, products | Schema and metrics, row-level on samples | Process owner |
| Tier 3: supporting | Logs, staging, reference copies | Schema and counts | Data platform owner |

Agree the tiers with the business before the first test load. It turns "validate everything" into a plan that can be finished.

## Add a fourth level: the business report

Technical validation proves the tables match. Business validation proves the answers match. Pick the reports people actually rely on, such as monthly revenue by region, inventory value, open receivables, and run them on both platforms for the same period. If the totals agree, confidence follows. If they differ, the gap is usually explained by one of the differences above or by logic in the old reports that was not carried across.

## Name the owners early

Technical teams can run validations, but they cannot decide whether a rounding difference of a few rupees or cents is acceptable in a revenue report. Name a business owner for each Tier 1 and Tier 2 domain at the start, agree tolerances with them in writing, and show them results after every test load rather than only at the end.

## Run in parallel, then switch

For important workloads, keep Oracle and Snowflake running side by side for at least one full reporting cycle, loading both and comparing outputs. Month-end is the real test, because that is when finance, audit and management use the numbers. Only switch Oracle off once the owners have signed off the comparison.

## Fix data, or move it as it is?

A migration is a natural moment to look at data quality, because you are reading every table anyway. Profiling the Oracle data before the move shows duplicates, incomplete records and invalid values. The decision is a business one: fix known issues before migrating, fix them in Snowflake afterwards, or carry them deliberately and document why. What matters is that the decision is made consciously, not discovered in a report six months later.

## Common mistakes

- **Counting rows and stopping there.** Row counts can match while values differ.
- **Validating once.** Each test load should be validated the same way, so you can see the gap closing.
- **Leaving finance out until the end.** The people who sign off the numbers should define the reports used for comparison.
- **Copying personal data into test environments unmasked.** Development and test copies of the migration need the same care as production. See [Oracle data masking](/blog/oracle-data-masking).

## Plan for change during the migration

Oracle keeps receiving data while you migrate. Large migrations usually load history first and then apply incremental changes until cutover, which means validation has to cover the increments as well as the initial load. Agree how late changes will be captured, how often increments run during the parallel period and how the final increment is checked before Oracle becomes read-only. A validation that only covers the first bulk load leaves the last few weeks of data unproven, and those are often the weeks finance cares about most.

## Questions to ask your migration partner

- **Which validation levels will you run on which tables,** and who chooses?
- **How will empty strings, dates and numbers be handled** field by field, and where is that written down?
- **How are incremental loads validated,** not just the first bulk load?
- **What evidence do we receive** for each validation run, in a form auditors can read?

## Keep the evidence

Record what was validated, how, when and with what result, and keep it with the sign-offs. Auditors may ask how you know the financial data in Snowflake is complete and accurate. A log of validation runs answers that better than a project status report. Our guide to [data migration testing](/blog/data-migration-testing) covers the wider test approach.

## Where deKorvai fits

Oracle and Snowflake are both listed among deKorvai's integrations. Its ETL engine supports full and incremental extraction, validation before load and overwrite or append loading, and its profiling applies your business and technical rules to find duplicates, missing values and anomalies before data moves. Reconciliation compares source and target, and every operation is logged with a full audit trail. The same rules used for the migration can then keep running in Snowflake as data quality monitoring. Talk to us about your specific Oracle and Snowflake set-up and we will show you how it applies.

## Key takeaways

- **A finished load is not a proven migration;** validate schema, metrics and rows.
- **Watch empty strings, dates, numbers and large objects;** they change data silently.
- **Set validation depth by business impact,** with named owners per tier.
- **Reconcile key reports in parallel** before switching Oracle off.

## Oracle to Snowflake migration, answered

### How do you validate an Oracle to Snowflake migration?

Use three technical levels, as Snowflake's guidance describes: schema validation, metrics validation such as counts and sums per column, and row-level validation on key tables. Then reconcile the business reports people rely on for the same period on both platforms.

### Does Snowflake treat NULL and empty strings like Oracle?

No. Oracle treats an empty string as NULL, while Snowflake distinguishes an empty string from NULL. Decide how to handle this per field and test it, because it can change counts, filters and joins.

### Do Oracle DATE values change in Snowflake?

Oracle DATE values include a time of day, and Snowflake's validation guidance maps them to a timestamp type. Check that time and time zone handling matches what your reports expect.

### Should every table get row-level validation?

Not usually. Snowflake suggests schema and metrics validation on all tables and row-level validation on selected ones. Choose those by business impact, starting with financial and regulatory data.

### When can we switch off Oracle?

After at least one full reporting cycle in parallel, ideally including month-end, with business owners signing off that key reports match on both platforms.
