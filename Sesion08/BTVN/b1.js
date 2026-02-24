const players=[
"Messi - Forward",

"Ronaldo - Forward",

"Neymar - Forward",

"De Bruyne - Midfielder",

"Kante - Midfielder",

"Van Dijk - Defender",

"Alisson - Goalkeeper",
];

const displayPlayers=(listPlayers)=>{
    listPlayers.forEach((item,index,value)=>{
        console.log(item);
        
    });
};
displayPlayers(players);