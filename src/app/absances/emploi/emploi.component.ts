import { Component, OnInit } from '@angular/core';
import { EmploiService } from '../../services/emploi.service';

@Component({
  selector: 'app-emploi',
  templateUrl: './emploi.component.html',
  styleUrls: ['./emploi.component.css']
})
export class EmploiComponent implements OnInit {
  emploiDuTemps: any[] = [];

  constructor(private emploiService: EmploiService) {}

  ngOnInit(): void {
    this.emploiDuTemps = this.emploiService.getEmploi();
  }
}
