---
title: "Reading the JCL before the COBOL"
description: "Sample plain article for tuning the layout: a technical post with no artwork, so the field shows the cover generated from its slug."
publishedAt: 2026-11-13
draft: true            # Layout sample. Never published; delete when the article design is settled.
topics: ["automation"]
tags: ["COBOL", "mainframe", "reading code"]
---

A plain article has no `cover` in its front matter. The opening field then carries a pattern of cells generated from the post's slug, in the topic's colour: the same post always gets the same pattern, and no two posts are likely to match. Everything below the field is the same as in an article with artwork.

## Start with what runs

Job control language says what runs, in what order, with which files. Reading it first turns a folder of programs into a sequence:

1. Find the jobs that run on a schedule.
2. List the steps in each job and the program each step calls.
3. Note every dataset a step reads or writes.

```text title="NIGHTLY.jcl"
//NIGHTLY  JOB (ACCT),'BILLING RUN',CLASS=A
//STEP01   EXEC PGM=BILEXTR
//INFILE   DD DSN=PROD.BILLING.MASTER,DISP=SHR
//STEP02   EXEC PGM=BILCALC
```

## Then read the programs

With the order known, each program has a job to do and an input to expect. That makes `BILCALC` a function from one file to another, not a mystery of six thousand lines.
