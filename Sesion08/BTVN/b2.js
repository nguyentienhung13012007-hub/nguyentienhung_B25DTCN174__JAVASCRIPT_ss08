const playerNames=[
    "Messi",
    "Ronaldo",
    "Neymar",
    "De bruyne",
    "Kante",
    "Van Dijk",
    "Alisson",
];
const getUpperNames=(listNames)=>{
    listNames.forEach((item,index,array)=>{
        console.log(item.toUpperCase());
        
    });
};
getUpperNames(playerNames);