const sectionA = ["Anna", "Brian", "Charlie"];
const sectionB = ["Diana", "Ethan"];


const car = {
  brand: "Toyota",
  model: "Corolla",
  year: 2020,
  owner: {
    name: "Alex",
    age: 30,
  },
};

const grades = [75, 80, 90];




const allStudent = [...sectionA,...sectionB, "faith"];

const {brand, mopdel, year} = car;
const {name, age} =car.owner;

const updateGrade = grades.map ((grade) => + 5);


console.log("ALLStudent:",allStudent);

console.log (`car: ${brand} ${model} (${year})`);
console.log ('Owner: ${name}, ${age');

console.log (` UpdateGrade =  [${updateGrade.join(",")}]`);















