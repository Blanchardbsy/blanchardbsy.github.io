// Charger les projets depuis le fichier JSON
fetch("projects.json")
  .then(response => {
    if (!response.ok) {
      throw new Error("Erreur lors du chargement du fichier JSON");
    }
    return response.json();
  })
  .then(data => {
    console.log("Projets chargés :", data);
    <section id="projets" class="section"></section>
  })
  .catch(error => {
    console.error("Erreur : ", error);
  });
