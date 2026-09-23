# cloud-itonami-assoc-9411-bel-feb

Industry rule/history catalog for **FEB/VBO** (Fédération des
Entreprises de Belgique / Verbond van Belgische Ondernemingen,
Federation of Enterprises in Belgium) — the SIXTEENTH entry aligned
to **ISIC 9411** (activities of business, employers, and professional
membership organizations), alongside
[`-9411-sau-fsc`](https://github.com/cloud-itonami/cloud-itonami-assoc-9411-sau-fsc)
(Saudi Arabia),
[`-9411-aut-wko`](https://github.com/cloud-itonami/cloud-itonami-assoc-9411-aut-wko)
(Austria),
[`-9411-irl-ibec`](https://github.com/cloud-itonami/cloud-itonami-assoc-9411-irl-ibec)
(Ireland),
[`-9411-nzl-businessnz`](https://github.com/cloud-itonami/cloud-itonami-assoc-9411-nzl-businessnz)
(New Zealand),
[`-9411-cze-spcr`](https://github.com/cloud-itonami/cloud-itonami-assoc-9411-cze-spcr)
(Czech Republic),
[`-9411-ind-cii`](https://github.com/cloud-itonami/cloud-itonami-assoc-9411-ind-cii)
(India),
[`-9411-zaf-busa`](https://github.com/cloud-itonami/cloud-itonami-assoc-9411-zaf-busa)
(South Africa),
[`-9411-bra-cni`](https://github.com/cloud-itonami/cloud-itonami-assoc-9411-bra-cni)
(Brazil),
[`-9411-ken-kam`](https://github.com/cloud-itonami/cloud-itonami-assoc-9411-ken-kam)
(Kenya),
[`-9411-can-chamber`](https://github.com/cloud-itonami/cloud-itonami-assoc-9411-can-chamber)
(Canada),
[`-9411-mex-coparmex`](https://github.com/cloud-itonami/cloud-itonami-assoc-9411-mex-coparmex)
(Mexico),
[`-9411-ita-confindustria`](https://github.com/cloud-itonami/cloud-itonami-assoc-9411-ita-confindustria)
(Italy),
[`-9411-nld-vnoncw`](https://github.com/cloud-itonami/cloud-itonami-assoc-9411-nld-vnoncw)
(Netherlands),
[`-9411-kor-kcci`](https://github.com/cloud-itonami/cloud-itonami-assoc-9411-kor-kcci)
(South Korea), and
[`-9411-arg-uia`](https://github.com/cloud-itonami/cloud-itonami-assoc-9411-arg-uia)
(Argentina), and later
[`-9411-col-andi`](https://github.com/cloud-itonami/cloud-itonami-assoc-9411-col-andi)
(Colombia), whose checker and generator this repo ports. Part of the
[`cloud-itonami`](https://github.com/cloud-itonami) compliance-fact
family (ADR-2607141700, `cloud-itonami-compliance-fact-federation`,
in `com-junkawasaki/root`).

## Sourcing note

This repo fills Belgium's previously-open association-axis gap (one
of the 12-country gap list recorded at tick 150). Belgium now has
real, individually verified facts across all three axes: country
([`cloud-itonami-iso3166-bel`](https://github.com/cloud-itonami/cloud-itonami-iso3166-bel)),
municipality
([`cloud-itonami-municipality-bel-brussels`](https://github.com/cloud-itonami/cloud-itonami-municipality-bel-brussels)),
and association (this repo).

Thirty-five entries across sixteen distinct sources, each carrying the
page it came from (`:source-article`) and the verbatim span the claim
rests on (`:source-quote`):

- **FEB/VBO's own site, 11** — the Vision & mission 2030, Qui nous
  sommes, interprofessional-concertation, federal/European/international
  and Board pages on `vbo-feb.be`, and the two 2020 statutes PDFs on
  `cdn.vbo-feb.be`.
- **FEB/VBO pages at the Internet Archive, 4** — the 2013 and 2015
  English "About FEB" pages and the 2020 125th-anniversary article,
  which the site no longer serves.
- **Wikipedia, 11** — `fr.wikipedia.org` for the lineage (CCTI 1895 →
  CCI 1913 → FIB 1946 / FENIB 1957 → FEB 1973), `nl.wikipedia.org` for
  the 1973 merger in Dutch, the 1985 CCC attack, the presidency rule and
  the NAR/CRB seats. `en.wikipedia.org` is not cited: its article
  carries an undisclosed-paid-editing banner.
- **Registers and listings, 9** — the Crossroads Bank for Enterprises
  (KBO/BCE public search, enterprise 0476.519.923), GLEIF's LEI API,
  BusinessEurope's member page and LobbyFacts' mirror of the EU
  Transparency Register (47676761061-93). The register's own detail page
  is rendered client-side and serves no text to a non-browser client, so
  the mirror is cited under its own provenance keyword.

The July catalog had two entries, both on `fr.wikipedia.org`, with no
quote; its note said `vbo-feb.be` did "not surface founding-history
text". The site does, in one line — "Notre ADN n'a pas changé depuis
1895" — and that is now cited beside Wikipedia's 1895 and 1973.

### What was fetched and not used

- The 2020 statutes (NL and FR PDFs linked from `vbo-feb.be`) are scans
  of the Moniteur belge annexes. Their only text layer is the running
  header, `Bijlagen bij het Belgisch Staatsblad - 13/10/2020 - Annexes
  du Moniteur belge` (01/12/2020 for the French text); that header is
  cited as the publication date, and no article of the statutes is
  quoted, because none can be checked.
- The EU Transparency Register's own page (client-rendered, no text),
  `ioe-emp.org` (403 to non-browser clients) and `de.wikipedia.org`
  (404 for the one title tried, `Verband_Belgischer_Unternehmen`).
- The KBO/BCE record, the board page, BusinessEurope's page and
  Wikipedia list office-holders by name. They are cited only for
  institutional facts and no span contains a name.
- KBO's French denomination field reads "Federation des enterprises de
  Belgique" (sic). The catalog quotes the abbreviations instead and says
  so in the entry's title. KBO's start date for the entity, 31 January
  2002, is the register's date, not the federation's 1973 founding; the
  entries say that too.

### Reachability is not support

A URL that returns HTTP 200 without the claim reads exactly like one
that carries it, so every entry pins a verbatim span and `--live`
requires that span to still be in the fetched page. Where a page dates
itself away from the claim (the article date of the 2020 anniversary
piece, GLEIF's `initialRegistrationDate`) the entry carries that second
span as `:date-quote`, and the date is checked against it.

The checker builds French, Dutch and English date forms for the date
being checked (`10 avril 1946`, `1er janvier 1973`, `1 mei 1985`,
`05 Feb 2009`) and the Moniteur belge's `13/10/2020`. One form was
learned from a source: fr.wikipedia sets `er` in `<sup>`, so after the
tag strip `1er janvier 1973` reads `1 er janvier 1973`.

The soft-404 control fetches a path that cannot exist on every host
cited. All answer 404 (403 on the CDN) except the KBO public search,
which answers 200 with its search page; its sources are then compared
against that page, and differ.

## Scope

A **read-only reference/archive** catalog — not an Advisor⊣Governor
actuation actor. It proposes or executes nothing on FEB/VBO's behalf.

Coverage is reported honestly (see `association.facts/coverage`): an
association not in `catalog` has **no spec-basis**, full stop — never
fabricate one.

## Data

`data/datascript-tx.edn` is **the only place the facts are
authored**. Both readings are generated from it:

- `data/datascript-tx.edn` — the catalog, source of truth.
- `src/association/facts.kotoba` — the Clojure reading
  (`association.facts`). Generated.
- `src/association_facts.kotoba` — the Kotoba port, which reaches
  the Kotoba oracle, wasm and both native ISAs. Generated.
- `schema/association-rule.edn` — DataScript schema.

Query it alongside other `cloud-itonami`/`etzhayyim` compliance-fact
sources via `com-junkawasaki/root`'s
`scripts/compliance-fact-query.cljs`.

Dates are ISO with `:date-precision` saying how precisely the *source*
dates the fact. An entry with no date says why
(`:date-unknown-because`): current pages that state a standing
arrangement, and archived pages whose only date is the capture
timestamp in the URL.

No personal name of any office-holder is persisted.

## Checking it

```
kbb --backend sci scripts/verify-catalog.cljk          # structural, offline
kbb --backend sci scripts/verify-catalog.cljk --live   # fetch every :url (needs curl +
                                         # pdftotext), require every
                                         # :source-quote and :date-quote to
                                         # still be in it, and run the
                                         # soft-404 control
kbb --backend sci scripts/gen-kotoba-port.cljk --check # both readings match the data
```

Exit codes: `0` clean, `1` findings, `2` REFUSED (could not check —
not a pass).

The parity suite — compile the Kotoba port and compare every field of
every entry with the Clojure reading — is the `:parity` alias in
`deps.edn`, ported from `-col-andi`. Its `:main-opts` are JVM Clojure
and it needs amu's compiler from the git dep, so it runs with the JVM
Clojure CLI (`-M:parity`). `kbb -M:parity` exits 1 with "Unable to
resolve symbol: load-file" on the current JVM-free kbb engine —
measured 2026-09-23 here and on `-col-andi`'s main — and that exit is
not a result of the suite. `kbb -M:test` finds 0 test namespaces since
the 2026-09-10 rename of `.clj`/`.cljc` to `.kotoba`.

## License

AGPL-3.0-or-later (matches the `cloud-itonami-iso3166-*` /
`-municipality-*` / `-assoc-*` / `-lei-*` convention). Policy text
itself remains FEB/VBO's; this repo stores only citation metadata
(id/title/url/dates/verbatim spans), not full text.
