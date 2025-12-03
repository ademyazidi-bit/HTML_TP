jour =  parseInt(prompt("donner le jour"))
if(isNaN(jour) || jour <1 || jour >12 ){
    alert("veillez saisir un jour entre 1 et 12")
   }   else  {  
tj = [ 1,2,3,4,5,6,7,8,9,10,11,12] 


   }
   tm = ["jav" , "fev" , "mar"  , "avr" , "may" , "juin" , "juill","aout","sep" , "oct" , "nov" ,"dec"]
   document.getElementById("res").innerHTML = "le jour est : " + tm[jour - 1]