function genererPhrase() {
    const nom = document.getElementById('nom').value;
    const prenom = document.getElementById('prenom').value;
    const sexe = document.querySelector('input[name="sexe"]:checked').value;
    const sansEmploi = document.getElementById('sansEmploi').checked;
    const jour = document.getElementById('jour').value;
    const mois = document.getElementById('mois').value;
    const annee = document.getElementById('annee').value;
    const lieu = document.getElementById('lieu').value;
    
    const titre = sexe === 'H' ? 'Monsieur' : 'Madame';
    
    let phrase = `${titre} ${nom} ${prenom}, né le ${jour}/${mois}/${annee} à ${lieu}`;
    
    if (sansEmploi) {
        phrase += ', actuellement sans emploi';
    }
    
    document.getElementById('resultat').textContent = phrase;
}