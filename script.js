function load_data(){
    fetch('data2.json') // Charge le fichierJSON
    .then(response=>response.json()) // Convertit la réponse format JSON
    .then(data => {
        const students = data.std; // recupère le tableau des étudiants
        const studentList = document.getElementById('studentList'); //ul
        studentList.innerHTML=''; // vide la liste avant de l'afficher


        // Pracours du tableau des étudiants
        students.forEach(student => {
            const listItem = document.createElement('li');
            listItem.textContext = student.id; // Affiche le nom de l'étudiant
            studentList.appendChild(listItem); // Ajoute l'élément à la liste
})
})
.catch(error=> console.error('Erreur:',error)); //Gestion des erreurs
}