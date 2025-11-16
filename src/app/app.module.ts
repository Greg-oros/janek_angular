import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { RecaptchaModule, RecaptchaFormsModule } from 'ng-recaptcha';
import { FormsModule } from '@angular/forms';
import { CaptchaComponent } from './captcha/captcha.component';

import { AppRoutingModule, routingComponents } from './app-routing.module';
import { RouterModule} from '@angular/router';
import { AppComponent } from './app.component';
import { LiteraturaComponent } from './literatura/literatura.component';
import { TeatrComponent } from './teatr/teatr.component';
import { BroadcastComponent } from './broadcast/broadcast.component';
import { OMnieComponent } from './o-mnie/o-mnie.component';
import { MainComponent } from './main/main.component';
import { NawigacjaComponent } from './nawigacja/nawigacja.component';
import { SystemyComponent } from './systemy/systemy.component';
import { PoezjaComponent } from './poezja/poezja.component';




@NgModule({
  declarations: [
    AppComponent,
    LiteraturaComponent,
    TeatrComponent,
    BroadcastComponent,
    OMnieComponent,
    MainComponent,
    SystemyComponent,
    PoezjaComponent,
    
    CaptchaComponent,
    
    routingComponents,
         MainComponent,
         NawigacjaComponent,
         SystemyComponent,
         PoezjaComponent,
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    RecaptchaModule,
    RecaptchaFormsModule,
    FormsModule,
    RouterModule.forRoot([
      
      {path: 'broadcast', component: BroadcastComponent},
      {path: 'o-mnie', component: OMnieComponent},
      {path: 'literatura', component: LiteraturaComponent},
      {path: 'teatr', component: TeatrComponent},
      {path: 'nawigacja', component: NawigacjaComponent},
      {path: 'systemy', component: SystemyComponent},
      {path: 'poezja', component: PoezjaComponent},
      {path: '', component: MainComponent},
      
  
  
    ]),

  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
