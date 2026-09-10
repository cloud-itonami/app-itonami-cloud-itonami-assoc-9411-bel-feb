(ns association.facts
  "Industry rule/history catalog for FEB/VBO (Fédération des
  Entreprises de Belgique / Verbond van Belgische Ondernemingen,
  Federation of Enterprises in Belgium) -- a 58th industry-
  association-level source (see cloud-itonami-assoc-9411-sau-fsc,
  -9411-aut-wko, -9411-irl-ibec, -9411-nzl-businessnz, -9411-cze-spcr,
  -9411-ind-cii, -9411-zaf-busa, -9411-bra-cni, -9411-ken-kam,
  -9411-can-chamber, -9411-mex-coparmex, -9411-ita-confindustria,
  -9411-nld-vnoncw, -9411-kor-kcci, -9411-arg-uia for the first
  fifteen) per ADR-2607141700 (cloud-itonami-compliance-fact-
  federation). The SIXTEENTH entry aligned to ISIC 9411 (activities
  of business, employers, and professional membership organizations).
  Fills Belgium's previously-open association-axis gap (one of the
  12-country gap list recorded at tick 150) -- Belgium now has real,
  individually verified facts across ALL THREE axes (country:
  cloud-itonami-iso3166-bel statute.facts; municipality:
  cloud-itonami-municipality-bel-brussels; association: this entry).

  vbo-feb.be's own site (both the English 'about-us' and 'who-we-are'
  pages) render successfully but do not surface founding-history
  detail on the pages checked this tick. Both entries here were
  instead directly WebFetch-verified against fr.wikipedia.org's own
  article, which quotes verbatim: 'Le Comité Central du Travail
  Industriel, fondé en 1895' as 'un organisme de défense de
  l'industrie' (earliest predecessor) and 'En 1973, la Fédération des
  entreprises de Belgique (FEB) est créée, en raison de la nécessité
  d'une conscience patronale collective'. The article also identifies
  two intermediate 20th-century predecessors -- the Fédération des
  Industries Belges (FIB, established 1946) and the Fédération des
  Entreprises Non Industrielles de Belgique (FENIB, created 1957) --
  which merged to form FEB in 1973, matching en.wikipedia.org's
  simpler summary ('founded in 1973 after a merger of the Federation
  of Belgian Industries and the Federation of Non Industrial
  Enterprises of Belgium'). The 1973 date is independently
  corroborated by Wikidata Q3091635's own 'inception' statement. A
  WebSearch summary loosely conflated the 1895 date with 'Federation
  of Belgian Industries' itself, which fr.wikipedia.org's own text
  clarifies is actually the earlier, distinctly-named Comité Central
  du Travail Industriel -- the more precise, directly-quoted
  attribution is used here rather than the looser WebSearch phrasing.

  An association not in `catalog` has NO spec-basis, full stop; never
  fabricate one.")

(def catalog
  "association-slug -> vector of association-rule entries."
  {"feb"
   [{:association-rule/id "feb.predecessor-ccti-1895"
     :association-rule/title "Le Comité Central du Travail Industriel (FEB's earliest predecessor, 'un organisme de défense de l'industrie'), fondé en 1895 (fr.wikipedia.org)"
     :association-rule/association "feb"
     :association-rule/isic "9411"
     :association-rule/country "BEL"
     :association-rule/kind :governance-program
     :association-rule/url "https://fr.wikipedia.org/wiki/F%C3%A9d%C3%A9ration_des_entreprises_de_Belgique"
     :association-rule/url-provenance :wikipedia-corroborated
     :association-rule/established-date "1895"
     :association-rule/retrieved-at "2026-07-17"
     :association-rule/topic #{:governance}}
    {:association-rule/id "feb.founding-1973-merger"
     :association-rule/title "FEB (Fédération des Entreprises de Belgique) created 1973 via merger of the Fédération des Industries Belges (est. 1946) and Fédération des Entreprises Non Industrielles de Belgique (est. 1957) (fr.wikipedia.org and en.wikipedia.org, corroborated by Wikidata Q3091635 inception statement)"
     :association-rule/association "feb"
     :association-rule/isic "9411"
     :association-rule/country "BEL"
     :association-rule/kind :governance-program
     :association-rule/url "https://fr.wikipedia.org/wiki/F%C3%A9d%C3%A9ration_des_entreprises_de_Belgique"
     :association-rule/url-provenance :wikipedia-corroborated
     :association-rule/established-date "1973"
     :association-rule/retrieved-at "2026-07-17"
     :association-rule/topic #{:governance}}]})

(defn spec-basis [association] (get catalog association))

(defn coverage
  ([] (coverage (keys catalog)))
  ([associations]
   (let [have (filter catalog associations)
         missing (remove catalog associations)]
     {:requested (count associations)
      :covered (count have)
      :covered-associations (vec (sort have))
      :missing-associations (vec (sort missing))
      :note (str "cloud-itonami-assoc-9411-bel-feb Wave 0 (ADR-2607141700): "
                 (count (get catalog "feb")) " FEB/VBO entries seeded "
                 "with fr.wikipedia.org + Wikidata Q3091635 corroboration "
                 "(vbo-feb.be's own pages render but lack founding-history text). "
                 "Extend `association.facts/catalog`, never fabricate an id/url.")})))

(defn by-topic [association topic]
  (filterv #(contains? (:association-rule/topic %) topic) (spec-basis association)))
