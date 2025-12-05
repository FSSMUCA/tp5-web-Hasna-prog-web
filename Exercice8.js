function totalAvecRemise(total, remise) {
    let montantRemise = total * remise / 100;
    let totalFinal = total - montantRemise;
    return totalFinal;
}

// Utilisation
let totalHT = Number(prompt("Total HT :"));
let remisePourcent = Number(prompt("Remise (%) :"));

let resultat = totalAvecRemise(totalHT, remisePourcent);
console.log(`Total final : ${resultat}€`);