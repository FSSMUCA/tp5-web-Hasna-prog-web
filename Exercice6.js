sommep=0;
sommei=0;
for (let i=1; i<=50; i++){
    if(i%2 === 0){
        sommep += i; //i est pair   
    }else{
        sommei +=i; //i est impair
    }
}
console.log("La somme des nombres paires de 1 à 50 est : " + sommep);
console.log("La somme des nombres impaires de 1 à 50 est : " + sommei);