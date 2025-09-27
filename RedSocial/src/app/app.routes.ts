import { Routes } from '@angular/router';
import { Login } from './login/login';
import { MuroComponent} from './muro/muro';
import {Perfil} from './perfil/perfil';
import {Detalle} from './detalle/detalle';



export const routes: Routes = [
  { path: 'login', component: Login },
 { path: 'muro', component: MuroComponent },
 {path: 'perfil', component: Perfil },
 {path: 'detalle', component: Detalle }
]