let age =parseInt(prompt("Donner votre age !"));
if(!isNaN(age))
{
    alert("veillez saisir un entier valide !");
}
else if (age <1 || age >120 )
    alert("veillez saisir un age valide !")
else {
    if(age >= 1&& age <= 6)
        alert("vous etes jeune enfant ")
    else if (age >=7 && age <=11)
        alert("vous etes un enfant qui a atteint l'age de la raison")
    else if (age >=12 && age <=17)
        alert("vouss ete un ado")
    else 
        alert("vous etes adulte ")
}
