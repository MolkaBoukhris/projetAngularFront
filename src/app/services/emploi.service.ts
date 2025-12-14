import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class EmploiService {

  private emploiDuTemps = [
    { heure: '08:00 - 09:30', lundi: 'Mathématiques', mardi: 'Physique', mercredi: 'Informatique', jeudi: 'Chimie', vendredi: 'Français' },
    { heure: '09:45 - 11:15', lundi: 'TP Informatique', mardi: 'Mini Projet', mercredi: 'Mécanique', jeudi: 'Électronique', vendredi: 'Anglais' },
    { heure: '11:30 - 13:00', lundi: 'Physique', mardi: 'Mathématiques', mercredi: 'Chimie', jeudi: 'Programmation', vendredi: 'Réseaux' },
    { heure: '14:00 - 15:30', lundi: 'Informatique', mardi: 'Anglais', mercredi: 'Français', jeudi: 'Mécanique', vendredi: 'Mini Projet' }
  ];

  constructor() { }

  getEmploi() {
    return this.emploiDuTemps;
  }
}
