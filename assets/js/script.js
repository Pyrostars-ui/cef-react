const formulaire = document.querySelector('#formulaire-des-commentaires');

function clickButton(event) {
    event.preventDefault();
    
    const champNom = document.querySelector('#nom');
    const champCommentaire = document.querySelector('#commentaire');
    const paragrapheErreur = document.querySelector('#erreurFormulaire');
    const listeCommentaires = document.querySelector('.section-commentaire__liste');


    if (champNom.value.length < 2) {
        paragrapheErreur.textContent = 'Le nom doit contenir au moins 2 caractères.';
        paragrapheErreur.hidden = false;
        return;
    }
    else if (champCommentaire.value.length < 10) {
        paragrapheErreur.textContent = 'Le commentaire doit contenir au moins 10 caractères.';
        paragrapheErreur.hidden = false;
        return;
    }
    else {
        paragrapheErreur.textContent = '';
        paragrapheErreur.hidden = true;

    }
    const carte = document.createElement('article');
    carte.classList.add('carte-commentaire');

    const titreCarte = document.createElement('h3');
    titreCarte.classList.add('carte-commentaire__auteur');
    titreCarte.textContent = champNom.value.trim();

    const texteCommentaire = document.createElement('p');
    texteCommentaire.classList.add('carte-commentaire__texte');
    texteCommentaire.textContent = champCommentaire.value.trim();

    const btnSupprimer = document.createElement('button');
    btnSupprimer.type = 'button';
    btnSupprimer.classList.add('carte-commentaire__supprimer');
    btnSupprimer.textContent = '🗑️ Supprimer';
    btnSupprimer.addEventListener('click', () => carte.remove());

    carte.appendChild(titreCarte);
    carte.appendChild(texteCommentaire);
    carte.appendChild(btnSupprimer);
    listeCommentaires.prepend(carte);

    formulaire.reset();
}

if (formulaire) {
    formulaire.addEventListener('submit', clickButton);
}