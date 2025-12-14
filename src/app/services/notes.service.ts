import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class NotesService {

  constructor() { }

  getNotes() {
    return [
      { matiere: 'Mathématiques', cours: 15, tp: 18, miniProjet: 16, moyenne: 16.3 },
      { matiere: 'Physique', cours: 14, tp: 13, miniProjet: 15, moyenne: 14.0 },
      { matiere: 'Informatique', cours: 17, tp: 16, miniProjet: 18, moyenne: 17.0 },
      { matiere: 'Chimie', cours: 12, tp: 14, miniProjet: 13, moyenne: 13.0 },
      { matiere: 'Électronique', cours: 16, tp: 15, miniProjet: 17, moyenne: 16.0 },
    ];
  }
}
