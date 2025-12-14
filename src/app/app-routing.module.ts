import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { DetailComponent } from './absances/detail/detail.component';
import { AbsanceComponent } from './absances/absance/absance.component'
import { ReclamationComponent } from './absances/reclamation/reclamation.component';
import { MenuComponent } from './absances/menu/menu.component';
import { EmploiComponent } from './absances/emploi/emploi.component';
import { NotesComponent } from './absances/notes/notes.component';
import { ProfilComponent } from './absances/profil/profil.component';

const routes: Routes = [
  { path: 'detail', component: DetailComponent },
  { path: 'reclamation', component: ReclamationComponent  },
  { path: 'absance', component: AbsanceComponent  },
  { path: 'menu', component: MenuComponent  },
  { path: 'emploi', component: EmploiComponent },
  { path: 'notes', component: NotesComponent },
  { path: 'profil', component: ProfilComponent },

];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }

