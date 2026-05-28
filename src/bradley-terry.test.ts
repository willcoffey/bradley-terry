import { expect, it, test } from "vitest";
import { BradleyTerry } from "./bradley-terry";

/*
 * Check against
 * https://ellakaye.github.io/BradleyTerryScalable/articles/BradleyTerryScalable.html
 */
test("Check against BradleyTerryScalable", () => {
  /** the 'citations' data set from source
   *
   * ##               citing
   * ## cited          Biometrika Comm Statist JASA JRSS-B
   * ##   Biometrika          714          730  498    221
   * ##   Comm Statist         33          425   68     17
   * ##   JASA                320          813 1072    142
   * ##   JRSS-B              284          276  325    188
   */
  const sourceData = {
    labels: ["Biometrika", "Comm Statist", "JASA", "JRSS-B"],
    table: [
      [714, 730, 498, 221],
      [33, 425, 68, 17],
      [320, 813, 1072, 142],
      [284, 276, 325, 188],
    ],
  };

  /**
   * solution from source. Where this is a list of the pairwise probabilities
   * i.e. odds of row beating col
   *
   * ## 4 x 4 sparse Matrix of class "dgCMatrix"
   * ##               citing
   * ## cited              JRSS-B Biometrika       JASA Comm Statist
   * ##   JRSS-B       .           0.5672532 0.67936229    0.9615848
   * ##   Biometrika   0.43274683  .         0.61779270    0.9502388
   * ##   JASA         0.32063771  0.3822073 .             0.9219605
   * ##   Comm Statist 0.03841516  0.0497612 0.07803945    .
   */
  const sourceSolution = {
    labels: ["JRSS-B", "Biometrika", "JASA", "Comm Statist"],
    table: [
      [null, 0.5672532, 0.67936229, 0.9615848],
      [0.43274683, null, 0.61779270, 0.9502388],
      [0.32063771, 0.3822073, null, 0.9219605],
      [0.03841516, 0.0497612, 0.07803945, null],
    ],
  };

  const sourceSolution2 = {
    labels: ["JRSS-B", "Biometrika", "JASA", "Comm Statist"],
    table: [
      [null, 0.565952801932655, 0.677472598451925, 0.960431460156580],
      [0.434047198067345, null, 0.616997534572574, 0.949019728405680],
      [0.322527401548075, 0.383002465427425, null, 0.920354050989200],
      [0.039568539843420, 0.050980271594320, 0.079645949010800, null],
    ],
  };

  const computedStrength = BradleyTerry.compute(sourceData.table);
  // Reorder mySolution into solutions.labels order so the pairwise matrix
  // lines up row-for-row / column-for-column with solutions.table.
  const reordered: number[] = [];
  for (const label of sourceSolution.labels) {
    const i = sourceData.labels.indexOf(label);
    reordered.push(computedStrength[i]);
  }
  const mySolution = makePairwiseStrength(reordered);
  console.log(mySolution);
  console.log(sourceSolution.table);

  /**
   * Check that my solution is within tolerance to the source solution
   */
  comparePairwiseProbabilities(sourceSolution.table, mySolution);
});

/**
 * Check that two matricies of floating points are equal within a tolerance for
 * each cell. If null for cell both cells must be bull.
 *
 * precision is # of decimal places
 *
 * Note that precision = 2 is a fairly low amount of precision, this is most 
 * likely caused by differing normalization strategies for non-strongly 
 * connected graphs. There will also be some minor floating point error, but
 * the majority of the difference is coming from the differing "ficticious games"
 */
function comparePairwiseProbabilities(
  actual: (number | null)[][],
  expected: (number | null)[][],
  precision = 2,
) {
  expect(actual.length).toBe(expected.length);
  for (let i = 0; i < expected.length; i++) {
    expect(actual[i].length).toBe(expected[i].length);
    for (let j = 0; j < expected[i].length; j++) {
      const e = expected[i][j];
      const a = actual[i][j];
      if (e === null) {
        expect(a).toBeNull();
      } else {
        expect(a).toBeCloseTo(e, precision);
      }
    }
  }
}

/**
 * Converts an array of BT strengths into a pairwise win-probability matrix.
 * result[i][j] = strengths[i] / (strengths[i] + strengths[j]); the diagonal
 * (i === j) is `null` since a competitor does not play itself.
 */
function makePairwiseStrength(strengths: number[]): (number | null)[][] {
  const table: (number | null)[][] = [];
  for (let i = 0; i < strengths.length; i++) {
    const row: (number | null)[] = [];
    for (let j = 0; j < strengths.length; j++) {
      row.push(i === j ? null : strengths[i] / (strengths[i] + strengths[j]));
    }
    table.push(row);
  }
  return table;
}
