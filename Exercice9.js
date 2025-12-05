function factorielle(n) {
    // CAS DE BASE : condition d'arrêt
    if (n === 0) {
        return 1;
    }
    
    // CAS RÉCURSIF : appel à soi-même
    return n * factorielle(n - 1);
}

console.log(factorielle(5));  // 5 × 4 × 3 × 2 × 1 = 120
