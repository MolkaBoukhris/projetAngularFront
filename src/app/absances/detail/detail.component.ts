import { Component, OnInit } from '@angular/core';
import { DetailService } from '../../services/detail.service';

@Component({
  selector: 'app-detail',
  templateUrl: './detail.component.html',
  styleUrls: ['./detail.component.css']
})
export class DetailComponent implements OnInit {

  details: any[] = []; // <-- variable pour *ngFor

  constructor(private detailService: DetailService) {}

  ngOnInit(): void {
    this.details = this.detailService.getDetails(); // récupère les données du service
  }

}
