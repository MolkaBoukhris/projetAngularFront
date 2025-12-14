import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AbsanceService {

  private matieres = [
    { nom: 'Mathématiques', tpAbsences: 2, miniProjetAbsences: 1, coursAbsences: 0 },
    { nom: 'Physique', tpAbsences: 0, miniProjetAbsences: 2, coursAbsences: 3 },
    { nom: 'Informatique', tpAbsences: 1, miniProjetAbsences: 0, coursAbsences: 2 },
    { nom: 'Chimie', tpAbsences: 0, miniProjetAbsences: 1, coursAbsences: 1 },
    { nom: 'Électronique', tpAbsences: 3, miniProjetAbsences: 0, coursAbsences: 2 },
    { nom: 'Mécanique', tpAbsences: 1, miniProjetAbsences: 1, coursAbsences: 1 },
    { nom: 'Programmation', tpAbsences: 0, miniProjetAbsences: 2, coursAbsences: 0 },
    { nom: 'Réseaux', tpAbsences: 2, miniProjetAbsences: 1, coursAbsences: 2 },
    { nom: 'Anglais', tpAbsences: 0, miniProjetAbsences: 0, coursAbsences: 1 },
    { nom: 'Français', tpAbsences: 1, miniProjetAbsences: 0, coursAbsences: 0 }
  ];

  constructor() { }
  
   getMatieres() {
    return this.matieres;
  }
}
