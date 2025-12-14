import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class DetailService {

  private details = [
   { nom: 'Mathématiques', tpAbsences: 2, miniProjetAbsences: 1, coursAbsences: 0 , dateabsanceTP:"12/5/2025 || 20/6/2025", dateabsanceMiniprojet:"12/5/2025", dateabsancecours:""},
    { nom: 'Physique', tpAbsences: 0, miniProjetAbsences: 2, coursAbsences: 3, dateabsanceTP:"", dateabsanceMiniprojet:"12/5/2025", dateabsancecours:"12/5/2025" },
    { nom: 'Informatique', tpAbsences: 1, miniProjetAbsences: 0, coursAbsences: 2 , dateabsanceTP:"12/5/2025", dateabsanceMiniprojet:"12/5/2025", dateabsancecours:"12/5/2025"},
    { nom: 'Chimie', tpAbsences: 0, miniProjetAbsences: 1, coursAbsences: 1 , dateabsanceTP:"12/5/2025", dateabsanceMiniprojet:"12/5/2025", dateabsancecours:"12/5/2025"},
    { nom: 'Électronique', tpAbsences: 3, miniProjetAbsences: 0, coursAbsences: 2 , dateabsanceTP:"12/5/2025", dateabsanceMiniprojet:"12/5/2025", dateabsancecours:"12/5/2025"},
    { nom: 'Mécanique', tpAbsences: 1, miniProjetAbsences: 1, coursAbsences: 1, dateabsanceTP:"12/5/2025", dateabsanceMiniprojet:"12/5/2025", dateabsancecours:"12/5/2025" },
    { nom: 'Programmation', tpAbsences: 0, miniProjetAbsences: 2, coursAbsences: 0 , dateabsanceTP:"12/5/2025", dateabsanceMiniprojet:"12/5/2025", dateabsancecours:"12/5/2025"},
    { nom: 'Réseaux', tpAbsences: 2, miniProjetAbsences: 1, coursAbsences: 2 , dateabsanceTP:"12/5/2025", dateabsanceMiniprojet:"12/5/2025", dateabsancecours:"12/5/2025"},
    { nom: 'Anglais', tpAbsences: 0, miniProjetAbsences: 0, coursAbsences: 1, dateabsanceTP:"12/5/2025", dateabsanceMiniprojet:"12/5/2025", dateabsancecours:"12/5/2025" },
    { nom: 'Français', tpAbsences: 1, miniProjetAbsences: 0, coursAbsences: 0 , dateabsanceTP:"12/5/2025", dateabsanceMiniprojet:"12/5/2025", dateabsancecours:"12/5/2025"}
  ];

  constructor() { }

  getDetails() {
    return this.details;
  }
}
