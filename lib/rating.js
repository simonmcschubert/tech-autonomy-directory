// The directory_rating roll-up formula. Single source of truth shared by the
// build-time validator (scripts/validate-data.js, which enforces it), the
// recompute script (scripts/recompute-ratings.js, which applies it), and the
// Eleventy data layer (src/_data/rubrics.js, which publishes the weights).
//
// directory_rating is the weighted mean of the ten editorial sub-scores,
// normalized so higher is always better, rounded to a 1-5 integer. Weights
// reflect the EU-SMB, agent-first lens: GDPR conformity and lock-in risk
// (sovereignty) and the four agent dimensions carry the most weight; Modern UI
// the least.
//
// An editor may override the computed value by at most 1 point, but must record
// a directory_rating.override_reason. The validator enforces both the bound and
// the reason; see scripts/validate-data.js.

// Dimensions where a high raw score is a burden/risk, so they are flipped
// (6 - value) before averaging.
const INVERSE_DIMENSIONS = new Set(["complexity", "lock_in_risk", "costs"]);

const WEIGHTS = {
  gdpr_conformity: 3,
  lock_in_risk: 2.5,
  costs: 2,
  agent_readiness: 2,
  agent_governance: 1.5,
  agent_actionability: 1.5,
  agent_recovery: 1.5,
  ease_of_use: 1.5,
  complexity: 1.5,
  modern_ui: 0.5
};

const SUB_DIMENSIONS = Object.keys(WEIGHTS);

// Maximum points an editorial override may move the rating away from the formula.
const OVERRIDE_LIMIT = 1;

// Returns the formula rating (integer 1-5) for a scores object, or null if any
// sub-score is missing (the validator reports missing dimensions separately).
function computeRating(scores) {
  let weightedSum = 0;
  let weightTotal = 0;
  for (const dimension of SUB_DIMENSIONS) {
    const value = scores?.[dimension]?.value;
    if (!Number.isInteger(value)) return null;
    const normalized = INVERSE_DIMENSIONS.has(dimension) ? 6 - value : value;
    weightedSum += normalized * WEIGHTS[dimension];
    weightTotal += WEIGHTS[dimension];
  }
  if (weightTotal === 0) return null;
  return Math.max(1, Math.min(5, Math.round(weightedSum / weightTotal)));
}

module.exports = { INVERSE_DIMENSIONS, WEIGHTS, SUB_DIMENSIONS, OVERRIDE_LIMIT, computeRating };
