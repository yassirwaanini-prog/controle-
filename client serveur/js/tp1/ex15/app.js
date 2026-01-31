const fruits =["orange","pomme","banane","mange","fraise"];
const taille =fruits.length;// taitile du tableau

//utilisateur de la boucle for
console.log("** affichage des fruits avecune boucle for **");
for(let i =0; i < taille; i++){
    console.log(fruits[i]);
}
console.log("*******************************************")

//utilisateur de la boucle while
console.log("** affichage des fruits avecune boucle while **");
 let = j=0; // initialisation
while (j < taille){//condition
    console.log(fruits[j]); 
    j++; // incrémentation
}
console.log("*******************************************")

/** 
 * utilisateur de la boucle  du while...while
 * le bloc de code s exécute au moins une fois
 * avant de vérifier la condition
 */
let k = 0// initialisation
console.log("**boucle do...while **");
do { 
    console.log(fruits[k])
    k++ //incrémentation
} while (k < taille); // condition
console.log("*******************************************")

/**
* utilisateur de la boucle for ... of
* sert a pacourir les elements d un tableau au d une chaise
*/

console.log("**boucle for ...of**");
for (const element of fruits){
    console.log(element);
}
console.log("*******************************************")




