import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { HttpClientModule } from '@angular/common/http';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { DetailComponent } from './absances/detail/detail.component';
import { AbsanceComponent } from './absances/absance/absance.component';
import { ReclamationComponent } from './absances/reclamation/reclamation.component';
import { MenuComponent } from './absances/menu/menu.component';
import { AbsanceService } from './services/absance.service';
import { EmploiComponent } from './absances/emploi/emploi.component';
import { NotesComponent } from './absances/notes/notes.component';
import { ProfilComponent } from './absances/profil/profil.component';
@NgModule({
  declarations: [
    AppComponent,
    DetailComponent,
    AbsanceComponent,
    ReclamationComponent,
    MenuComponent,
    EmploiComponent,
    NotesComponent,
    ProfilComponent,
    
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    HttpClientModule  
  ],
  providers: [AbsanceService],
  bootstrap: [AppComponent]
})
export class AppModule { }
