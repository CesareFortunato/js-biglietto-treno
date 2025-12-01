// VARIABLES
const ageUser = parseInt(prompt("Inserisci la tua età"));
let agePassenger = ageUser;
const kmNum = parseInt(prompt("Inserisci il numero di km che vuoi fare"));
let kmPassenger = kmNum;
const kmStandardPrice = 0.21;

let finalPrice = kmNum * kmStandardPrice;

const minorDiscount = 20*100;
const oldDiscount = 40*100;


//SYSTEM
if(agePassenger <= 18){
    applyMinorDiscount
}
else if(agePassenger >= 65){
    applyOldDiscount
}
else{
    applyMinorDiscount && applyOldDiscount === 1
}


//OUTPUT

console.log(`ho ${agePassenger} anni, e voglio fare ${kmPassenger} chilometri`);

console.log(`Il prezzo del tuo biglietto è ${finalPrice}`);