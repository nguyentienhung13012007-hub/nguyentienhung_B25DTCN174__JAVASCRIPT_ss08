const players=[
"Messi - Forward",

"Ronaldo - Forward",

"Neymar - Forward",

"De Bruyne - Midfielder",

"Kante - Midfielder",

"Van Dijk - Defender",

"Alisson - Goalkeeper",
];

const filterPlayersByPosition = (position, players) => {
    return players.filter((item) => {
        const [name, playerPosition] = item.split(" - ");
        return playerPosition === position;
    });
};
console.log(filterPlayersByPosition("Midfielder", players));