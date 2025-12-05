prenom= "Sara";
age= 22;
//affichage de la phrase on utgilisz la concatenation
phrase= "Je m'appelle " + prenom + " et j'ai " + age + " ans.";
console.log(phrase);
age = 23;
//affichage de la phrase en utilisant la template  
phrase = `Je m'appelle ${prenom} et j'ai  ${age} ans.`;
console.log(phrase);
