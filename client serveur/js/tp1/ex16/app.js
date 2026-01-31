// Déclaration d un tableau vide
let languages=[];

//ajoute d elements dans le tableau avec in méthode push
languages.push("HTML");
languages.push("css");
languages.push("javascript");
console.log(languages);//afichage du tableau aprés les ajouts
console.table(languages);


/**
 * utilisateur de la méthode splice
 * elle permet de modifier le contenu d un tableau
 * retirant remplacent au ajoutant des élements
 * a des position specifique
 */

/** 
 * syntax :splice(index, howMany, item1,...,itemN)
 * - index : position où commencer les modifications
 * - howMany (facultatif) : nombre d élements a summprimer a partir de l index
 */
//supression du dexudiéme élements du tableau 
languages.splice(1, 1); // supprime "css" a l index 1
console.table(languages);