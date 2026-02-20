/**
 * @typedef Freelancer
 * @property {string} name
 * @property {string} occupation
 * @property {number} rate
 */

// === Constants ===
const NAMES = ["Alice", "Bob", "Carol", "Dave", "Eve"];
const OCCUPATIONS = ["Writer", "Teacher", "Programmer", "Designer", "Engineer"];
const PRICE_RANGE = { min: 20, max: 200 };
const NUM_FREELANCERS = 100;


 // 1. Generates a random freelancer 
function generateRandomFreelancer() {

  const name = NAMES[Math.floor(Math.random() * NAMES.length)];
  
  const occupation = OCCUPATIONS[Math.floor(Math.random() * OCCUPATIONS.length)];
  
  const rate = Math.floor(Math.random() * (PRICE_RANGE.max - PRICE_RANGE.min + 1)) + PRICE_RANGE.min;

  return { name, occupation, rate };
}

//2. Generates an array of freelancers
const freelancers = Array.from({ length: NUM_FREELANCERS }, generateRandomFreelancer);

//3. Returns the average rate of all freelancers
function calculateAverageRate(freelancerArray) {

  const totalSum = freelancerArray.reduce((acc, freelancer) => acc + freelancer.rate, 0);
  
  const average = totalSum / freelancerArray.length;
  
  return Number(average.toFixed(2));
}

//4. Initialize a state variable for the average rate.
const averageRate = calculateAverageRate(freelancers);

//5. Component function for a single freelancer (Table Row).
function FreelancerRow(freelancer) {
  const $tr = document.createElement("tr");

  $tr.innerHTML = `
    <td>${freelancer.name}</td>
    <td>${freelancer.occupation}</td>
    <td>$${freelancer.rate}</td>
  `;

  return $tr;
}

//6. Component function for an array of freelancers.
function FreelancerList(freelancerArray) {
  const $tbody = document.createElement("tbody");
  $tbody.id = "FreelancerRows";

  const rows = freelancerArray.map((freelancer) => FreelancerRow(freelancer));

  $tbody.replaceChildren(...rows);

  return $tbody;
}

// 7. Component function for the average rate.
function AverageRateDisplay(rate) {
  const $p = document.createElement("p");
  
  $p.innerHTML = `The average hourly rate is <strong>$${rate}</strong>.`;
  
  return $p;
}

// 8. Render function to mount the application.
function render() {
  const $app = document.querySelector("#app");

  $app.innerHTML = `
    <h1>Freelancer Marketplace</h1>
    <div id="AverageRate"></div>
    <table>
      <thead>
        <tr>
          <th>Name</th>
          <th>Occupation</th>
          <th>Hourly Rate</th>
        </tr>
      </thead>
      <tbody id="FreelancerRows"></tbody>
    </table>
  `;

  $app.querySelector("#AverageRate").replaceWith(AverageRateDisplay(averageRate));
  $app.querySelector("#FreelancerRows").replaceWith(FreelancerList(freelancers));
}

render();