const player = {
    name: "De Bruyne",
    position: "Midfielder",
    goals: 8,
    assists: 25,
    matchchesPlayed:35,
};
const addPerformanScore = (player) =>{
    console.log(`Name: ${player.name}`);
    console.log(`position: ${player.position}`);
    console.log(`goals: ${player.goals}`);
    console.log(`assists: ${player.assists}`);
    console.log(`matchchesPlayed: ${player.matchchesPlayed}`);

    let performancePerMatch = (player.goals + player.assists) / player.matchchesPlayed;
    console.log(performancePerMatch);
    performancePerMatch = parseInt(performancePerMatch);

    if (performancePerMatch >= 1) {
        console.log(`isKeyPlayer: True`);
        
    } else {
        console.log(`isKeyPlayer: False`);
        
    };

    
};
addPerformanScore(player);
