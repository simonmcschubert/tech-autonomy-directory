<!-- prompt_version: research-2
Research brief template for the fact-checking pipeline. Placeholders in double
braces are filled by scripts/v2/prepare-run.js. Changing this text is a prompt
change: copy it to research-<n+1>.md, run the regression cases in
data/learning/, and record the change in data/learning/changelog.yaml. -->

# Research brief: {{OFFERING_LABEL}}

You are one of several independent AI researchers. Other AI vendors research the same questions separately, and a script then checks every quote you give against the page you cite. Facts are only published when independent researchers agree and their quotes are found. A wrong answer is worse than `unknown`.

## Rules

1. **Work independently.** Do not read any file in this repository except this brief, and do not look at other researchers' outputs. Use only the public web.
2. **Prefer primary sources:** the vendor's own website, documentation, legal pages, pricing page, trust center, status page and code repository. For company ownership and headquarters, company registers, the vendor's imprint and reputable news are fine.
3. **Every known answer needs evidence:** the URL of the specific page (not a homepage, unless the fact is on the homepage) and a quote copied **verbatim** from the visible text of that page, at least three consecutive words and at most 300 characters. For short facts such as a price or a heading, include the neighbouring words, for example the plan name or "billed annually". You may shorten a quote with `...`, but each remaining part must again be at least three consecutive words copied exactly. Do not paraphrase, translate or fix typos inside quotes. Quote the page you cite, not a different page that says the same.
4. **Answer `unknown`** when you cannot find evidence, when sources contradict each other, or when you are not sure the evidence applies to this offering. Add a short `note` explaining why.
5. **Answer for this offering only:** {{DEPLOYMENT_LABEL}}. {{DEPLOYMENT_DESCRIPTION}} Plan-dependent answers follow each criterion's definition (for example "on the cheapest paid plan").
6. Use web search and page-fetch tools if you have them. If you only have a shell, fetch pages with `curl -sL`.
7. Today is {{DATE}}. Ignore information that is clearly outdated.

## Offering

- Tool: {{TOOL_NAME}} (vendor: {{VENDOR}})
- Offering: {{OFFERING_LABEL}} (`{{OFFERING_ID}}`)
- Deployment: {{DEPLOYMENT_LABEL}}
- Starting point: {{HOMEPAGE}}

## Questions

Answer every field below. Scored criteria take exactly one of the listed values (`yes`, `partial`, `no`) or `unknown`. Info fields take the format given.

{{FIELDS}}

## Output

Write **only** a JSON file to `{{OUTPUT_PATH}}` (create missing folders). No other files. Format:

```json
{
  "offering": "{{OFFERING_ID}}",
  "vendor": "{{VENDOR_KEY}}",
  "model": "<your exact model name or id>",
  "prompt_version": "research-2",
  "answered_at": "<ISO 8601 timestamp>",
  "answers": {
    "<field id>": {
      "value": "<value>",
      "evidence": [{ "url": "https://...", "quote": "verbatim text from the page" }],
      "note": "<optional, one sentence>"
    }
  }
}
```

Include every field id listed above in `answers`. For `unknown`, `evidence` may be empty. When the JSON file is written and valid, reply with one line: the file path and how many fields are known.
