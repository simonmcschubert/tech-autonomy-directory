# Affiliate links + independence disclosure (#7)

Separate track from the scoring-accuracy roadmap (`working/scoring-improvements.md`).
Goal: monetize via affiliate links **without** compromising the trust thesis —
commercial relationships must never influence ranking or scoring, and that must
be visible to the reader.

## Blocked on (need from owner)
- The actual commercial policy: which vendors (if any) have affiliate/referral
  programs, current contractual terms, and whether any sponsorship exists today.
- Confirmation of the editorial firewall stance (scores are not pay-to-play).

## A. Affiliate links

1. **Data model** — extend `src/_data/disclosures/` (the schema already exists:
   `id, entity_type, entity_id, disclosure_type, status`) and/or add an
   `affiliate` block to the vendor/tool record: `{ program, affiliate_url,
   relationship: affiliate|referral|sponsor|none, since }`. Keep commercial data
   **separate from the scorecard** (validator already treats scores and
   disclosures as different entities — preserve that).
2. **Link rendering** — when a tool has an affiliate URL, the outbound CTA uses
   it with `rel="sponsored nofollow"` and a visible "affiliate link" marker.
   Non-affiliate tools keep plain `homepage_url`. No cloaking.
3. **Validation** — `validate-data.js`: affiliate_url must be a real URL;
   `relationship` from a fixed set; a disclosure record must exist for any tool
   with a commercial relationship (fail the build otherwise, so money and
   disclosure can never drift apart).
4. **Per-page disclosure** — any page with an affiliate link shows an inline
   disclosure near the link, not just in the footer.

## B. Independence disclosure (#7)

1. Add an **Independence & disclosures** section to the methodology hub
   (`src/methodology/index.njk`) — currently a one-line "Disclosures" stub.
   State: how tools are selected, that scoring is rubric-driven and
   formula-derived (link `/methodology/scoring-rubrics/`), that commercial
   relationships never affect scores or ranking, and where affiliate links are
   marked.
2. If affiliate links ship, the disclosure must name the relationship types in
   use and link to the per-tool markers.
3. AEO/SEO: a clear, citable "Is this directory independent / how does it make
   money?" answer block.

## Acceptance
- A reader can tell, on any page, whether a link is monetized.
- No scorecard field depends on commercial status; calibration/#6 unaffected.
- Methodology hub states the editorial firewall in plain language.
