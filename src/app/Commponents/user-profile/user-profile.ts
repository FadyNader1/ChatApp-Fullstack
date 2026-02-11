import { Component, OnInit } from '@angular/core';
import { ICurrentUserResponse } from '../../Interfaces/icurrent-user-response';
import { ChatService } from '../../Services/chat-service';
import { NgIf } from '@angular/common';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-user-profile',
  imports: [NgIf,RouterLink],
  templateUrl: './user-profile.html',
  styleUrl: './user-profile.css',
})
export class UserProfile implements OnInit {

  user!:ICurrentUserResponse | null;
  constructor(private chat:ChatService,private router:Router){
    
  }

  ngOnInit(): void {
    this.chat.UserSelected.subscribe(user=>this.user=user);
  }

  goToChat(){
    this.chat.UserSelected.next(this.user);
        this.router.navigate(['/chat']);


  }

}
