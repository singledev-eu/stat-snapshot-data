# stat-snapshot-data

Public archive of official statistics for Portugal, as published, every night.
It is built by **Stat snapshot** (singledev.eu), a small service that fetches a set of
indicators once a day, keeps every version of every value, and flags **silent revisions**:
past values that change after publication, or that are recalculated with a new method.

Archived since **2026-11-20**. Revisions published before that date cannot be seen here:
the first stored value of each period is the value as it stood on the first fetch.

## What is in this repo
- `data/<series-id>.csv`: the full version history of each series, one CSV per series,
  committed every night. The git history of this repo is the public, timestamped timeline.
- The website at <https://stats.singledev.eu> (GitHub Pages, served from `main`): revision
  tables, vintage charts, methodology-change notices, CSV downloads and the SHA-256 of every
  stored raw payload, so the archive can be checked against the sources.

## Sources and licences
The data belongs to its publishers. This repo republishes it unchanged, with attribution:
- **Eurostat** (European Commission). Reuse is allowed under the
  [Eurostat copyright and reuse policy](https://ec.europa.eu/eurostat/about-us/policies/copyright)
  (Commission Decision 2011/833/EU; CC BY 4.0). Source: Eurostat.
- **INE, Statistics Portugal** (Instituto Nacional de Estatística). Licensed under
  [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Source: INE.
- **Banco de Portugal** (BPstat). Reused under the
  [Banco de Portugal terms of use](https://bpstat.bportugal.pt/). Source: Banco de Portugal.

Stat snapshot is not affiliated with or endorsed by any of these institutions. Values are
copied as published; any errors in processing are ours, not theirs.

<!-- digests -->
## Daily digests: how to verify
`digests/YYYY-MM-DD.txt` lists every check made that night, failed ones included, with the SHA-256 of what the source
sent. A digest never changes. A second run on the same day gets its own file, `YYYY-MM-DD-addendum-1.txt`.

1. **Chain.** Each file has a line `prev:` with the SHA-256 of the file before it (`sha256sum digests/<file>.txt`). The first
   file has zeros there. Changing or removing an old file breaks every later `prev:` line.
2. **Time.** `<file>.txt.ots` is an [OpenTimestamps](https://opentimestamps.org) proof that the file existed at that time,
   anchored in the Bitcoin blockchain. Drop both files on opentimestamps.org, or run
   `pip install opentimestamps-client && ots verify <file>.txt.ots` (a full check needs a Bitcoin node).
   A new proof is "pending" for some hours and is completed on a later night.
3. **Content.** The hash after the HTTP status in a `fetch` line is the SHA-256 of the raw response. The responses that
   were stored are listed in `data/<series>.payloads.csv`; `n` at the end of a line means the content that counts
   did not change, so no new copy was kept.
