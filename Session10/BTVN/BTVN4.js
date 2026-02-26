const players = [
  { name: "Messi", years: 18, salary: 100 },
  { name: "Ronaldo", years: 20, salary: 95 },
  { name: "Neymar", years: 12, salary: 90 },
  { name: "Mbappe", years: 7, salary: 85 },
  { name: "Haaland", years: 5, salary: 80 },
  { name: "Modric", years: 22, salary: 70 },
  { name: "Benzema", years: 19, salary: 75 }
];
const analyzeSalary = (minYears, teamPlayers) =>{
    let filterYears = teamPlayers.filter((player) =>{
       return(players.years >= minYears); 
    });
    let totalSalary = filterYears.reduce((sum, player) =>{
        return( sum + player.salary);
    },0);
};
console.log(analyzeSalary(10, players));
console.log(analyzeSalary(30, players));