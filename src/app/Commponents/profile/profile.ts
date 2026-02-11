import { Component } from '@angular/core';
import { AuthService } from '../../Services/auth-service';
import { ICurrentUserResponse } from '../../Interfaces/icurrent-user-response';
import { NgIf } from '@angular/common';
  import { Router, RouterLink } from '@angular/router';
import { filter } from 'rxjs';

@Component({
  selector: 'app-profile',
  imports: [NgIf, RouterLink],
templateUrl: './profile.html',
  styleUrl: './profile.css',
})
export class Profile {

  CurrentUser!:ICurrentUserResponse;
  constructor(private auth:AuthService,private router:Router){
    this.auth.CurrentUser().subscribe(user=>this.CurrentUser=user);

  }

  editProfile(){
    this.router.navigate(['edit_profile']);
  }
}
