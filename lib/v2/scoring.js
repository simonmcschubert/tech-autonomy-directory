// Computes area scores from published facts. Nobody types a score.
//
// Area score = sum(weight * value) / sum(weight) over applicable criteria whose
// value is known (yes = 1, partial = 0.5, no = 0). Coverage = known applicable
// criteria / applicable criteria. Unknown never counts as yes.

const KNOWN = new Set(["yes", "partial", "no"]);

function factValue(facts, criterionId) {
  const fact = facts && facts[criterionId];
  return fact ? fact.value : "unknown";
}

function areaScores(method, criteria, deployment, facts) {
  const values = method.values;
  const minCoverage = method.scoring.min_coverage_to_show;
  return method.areas.map((area) => {
    const applicable = criteria.filter((c) => c.area === area.id && c.applies_to.includes(deployment));
    let weighted = 0;
    let weightKnown = 0;
    let known = 0;
    const items = applicable.map((criterion) => {
      const value = factValue(facts, criterion.id);
      if (KNOWN.has(value)) {
        weighted += criterion.weight * values[value];
        weightKnown += criterion.weight;
        known += 1;
      }
      return { id: criterion.id, value, weight: criterion.weight };
    });
    const coverage = applicable.length ? known / applicable.length : 0;
    const score = weightKnown ? weighted / weightKnown : null;
    return {
      area: area.id,
      label: area.label,
      score,
      coverage,
      shown: score !== null && coverage >= minCoverage,
      applicable: applicable.length,
      known,
      items
    };
  });
}

// Reader-weighted fit across areas that are shown. Returns null when no area is shown.
function fit(areaResults, weights) {
  let sum = 0;
  let total = 0;
  for (const result of areaResults) {
    const weight = weights[result.area] ?? 0;
    if (!result.shown || weight <= 0) continue;
    sum += weight * result.score;
    total += weight;
  }
  return total ? sum / total : null;
}

module.exports = { areaScores, fit, factValue };
