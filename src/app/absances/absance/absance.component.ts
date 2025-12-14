import { Component, OnInit } from '@angular/core';
import { AbsanceService } from '../../services/absance.service';

@Component({
  selector: 'app-absance',
  templateUrl: './absance.component.html',
  styleUrls: ['./absance.component.css']
})
export class AbsanceComponent implements OnInit {

  matieres: any[] = [];

  constructor(private absanceService: AbsanceService) {}

  ngOnInit(): void {
    // Charger les matières depuis le service
    this.matieres = this.absanceService.getMatieres();
  }

  getColorClass(count: number) {
    if (count === 0) return 'vert';
    if (count < 3) return 'orange';
    return 'rouge';
  }
}
