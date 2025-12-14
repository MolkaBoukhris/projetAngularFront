import { Component } from '@angular/core';

@Component({
  selector: 'app-reclamation',
  templateUrl: './reclamation.component.html',
  styleUrls: ['./reclamation.component.css']
})
export class ReclamationComponent {
  fichierSelectionne: File | null = null;

  onFileSelected(event: any) {
    const file: File = event.target.files[0];
    if (file) {
      this.fichierSelectionne = file;
    }
  }

 envoyerReclamation(date: string, type: string, description: string) {
  if (!date || !type || !description) {
    this.messageSucces = "⚠️ Veuillez remplir tous les champs obligatoires !";
    return;
  }

  console.log("Réclamation envoyée :", {
    date,
    type,
    fichier: this.fichierSelectionne,
    description
  });

  this.messageSucces = "✅ Réclamation envoyée avec succès !";
}

  messageSucces: string = "";

}
