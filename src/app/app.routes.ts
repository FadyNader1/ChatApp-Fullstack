import { Routes } from '@angular/router';
import { Home } from './Commponents/Home/home';
import { ChatSpace } from './Commponents/chat-space/chat-space';
import { authGuardGuard } from './Guard/auth-guard-guard';

export const routes: Routes = [
   {path:'',redirectTo:'home',pathMatch:'full'},
   {path:'home',component:Home},
   {path:'chat',canActivate:[authGuardGuard],loadComponent:()=>import('./Commponents/chat/chat').then(m=>m.Chat)},
   {path:'chat-space',canActivate:[authGuardGuard],component:ChatSpace},
   {path:'register',loadComponent:()=>import('./Commponents/register/register').then(x=>x.Register)},
   {path:'login',loadComponent:()=>import('./Commponents/login/login').then(x=>x.Login)},
      {path:'profile',canActivate:[authGuardGuard],loadComponent:()=>import('./Commponents/profile/profile').then(x=>x.Profile)},
      {path:'user_profile',canActivate:[authGuardGuard],loadComponent:()=>import('./Commponents/user-profile/user-profile').then(x=>x.UserProfile)},
      {path:'edit_profile',canActivate:[authGuardGuard],loadComponent:()=>import('./Commponents/edit-profile/edit-profile').then(x=>x.EditProfile)},
   {path:"userslist",canActivate:[authGuardGuard],loadComponent:()=>import('./Commponents/users-list/users-list').then(x=>x.UsersList)},
      {path:"send-to-broadcast",canActivate:[authGuardGuard],loadComponent:()=>import('./Commponents/send-to-broadcast/send-to-broadcast').then(x=>x.SendToBroadcast)},
   {path:"broadcast",canActivate:[authGuardGuard],loadComponent:()=>import('./Commponents/broadcast/broadcast').then(x=>x.Broadcast)},

   {path:'**',redirectTo:'home',pathMatch:'full'}

];
