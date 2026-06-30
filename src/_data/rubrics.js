const fs = require("fs");
const path = require("path");
const yaml = require("js-yaml");
const { WEIGHTS, INVERSE_DIMENSIONS, OVERRIDE_LIMIT } = require("../../lib/rating");

const rubrics = yaml.load(
  fs.readFileSync(path.join(__dirname, "rubrics.yaml"), "utf8")
) || {};

// Publish the directory_rating roll-up formula (single source: lib/rating.js)
// so the methodology page renders the real weights instead of a hand-copied list.
rubrics.formula = {
  weights: WEIGHTS,
  inverse: Array.from(INVERSE_DIMENSIONS),
  weightTotal: Object.values(WEIGHTS).reduce((sum, w) => sum + w, 0),
  overrideLimit: OVERRIDE_LIMIT
};

module.exports = rubrics;
