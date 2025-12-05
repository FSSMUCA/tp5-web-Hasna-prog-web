//1 ére méthode : Boucle.
 function sommeIterative(n) {
    let somme = 0;
    for (let i = 1; i <= n; i++) {
        somme += i;
    }
    return somme;
}
//2 éme méthode : Récursive.
function sommeRecursive(n) {
    // CAS DE BASE : condition d'arrêt
    if (n === 1) {
        return 1;
    }
    // CAS RÉCURSIF : appel à soi-même
    return n + sommeRecursive(n - 1);
}
console.log("Somme itérative de 1 à 5 : " + sommeIterative(5)); // 1 + 2 + 3 + 4 + 5 = 15
console.log("Somme récursive de 1 à 5 : " + sommeRecursive(5)); // 1 + 2 + 3 + 4 + 5 = 151