import { DatePipe, NgClass, NgFor, NgIf, SlicePipe } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { ChatService } from '../../Services/chat-service';
import { ICurrentUserResponse } from '../../Interfaces/icurrent-user-response';
import { IMessage } from '../../Interfaces/imessage';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../Services/auth-service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-send-to-broadcast',
  imports: [NgFor,DatePipe,NgClass,NgIf,FormsModule,SlicePipe],
  templateUrl: './send-to-broadcast.html',
  styleUrl: './send-to-broadcast.css',
})
export class SendToBroadcast implements OnInit {

  messageThread: IMessage[] = [];
  UsersSelectedIds:string[]=[];
  messageInput:string='';
  currentUserId:string=''
  UsersSelected:ICurrentUserResponse[]=[]
constructor(private chat:ChatService,private auth:AuthService,private router:Router){
  let token=localStorage.getItem('token');
  if(token){
      this.chat.createHubConnection(token);

  }

}

ngOnInit(): void {
  this.auth.CurrentUserId.subscribe(res=>this.currentUserId=res ?? '');
  this.chat.UserSelectedIdBroadcast.subscribe(res=>this.UsersSelectedIds=res ?? []);
  this.chat.SelectedUsersBroadcast.subscribe(
    res=>{
      this.UsersSelected=res ?? [];
    }
  );
}

back(){
  this.chat.stopHubConnection();
  this.router.navigate(['/broadcast']);



}
 sendMessage(): void {
    if (!this.messageInput.trim()) return;    
 
    this.chat.SendMessageBroadcast(this.messageInput, this.UsersSelectedIds)
      .then(() => {
        this.messageInput = '';
      this.messageThread=this.chat.messageThreadSource.value;
      });
  }
}
  