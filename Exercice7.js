function verifierMotDePasse(mdp) {
    // Condition 1 : Au moins 8 caractères
    let longueurOk = mdp.length >= 8;
    
    // Condition 2 : Contient @
    let contientArobase = mdp.includes("@");
    
    // Les DEUX conditions doivent être vraies
    return longueurOk && contientArobase;
}

// Utilisation
let motDePasse = prompt("Entrez votre mot de passe :");

if (verifierMotDePasse(motDePasse)) {
    console.log("Mot de passe valide");
} else {
    console.log("Mot de passe non valide");
}