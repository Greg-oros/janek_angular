import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AppComponent } from './app.component';
import { MainComponent } from './main/main.component';
import { LiteraturaComponent } from './literatura/literatura.component';
import { TeatrComponent } from './teatr/teatr.component';
import { BroadcastComponent } from './broadcast/broadcast.component';
import { OMnieComponent } from './o-mnie/o-mnie.component';
import { SystemyComponent } from './systemy/systemy.component';
import { PoezjaComponent } from './poezja/poezja.component';


const routes: Routes = [

  {path: 'broadcast', component: BroadcastComponent},
  {path: 'o-mnie', component: OMnieComponent},
  {path: 'literatura', component: LiteraturaComponent},
  {path: 'teatr', component: TeatrComponent},
  {path: 'systemy', component: SystemyComponent},
  {path: 'poezja', component: PoezjaComponent},
  {path: '', component: MainComponent},
 


];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
export const routingComponents = [ 

  AppComponent,
  LiteraturaComponent,
  TeatrComponent,
  BroadcastComponent,
  OMnieComponent,
  MainComponent,
  SystemyComponent,
  PoezjaComponent,
  
]