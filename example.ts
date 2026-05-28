import { BradleyTerry } from "./src/bradley-terry";

const labels = ["Nora", "Tollhouse", "Saffitz", "Pillsbury"];
const wins = [
  [0, 1, 1, 1],
  [0, 0, 2, 1],
  [0, 1, 0, 1],
  [0, 0, 0, 0],
];

const strengths = BradleyTerry.compute(wins);

for (let i = 0; i < labels.length; i++) {
  console.log(`${labels[i]}: ${strengths[i].toFixed(4)}`);
}
