import { AfterViewInit, Component } from '@angular/core';
import { UsersList } from '../users-list/users-list';
import { ChatSpace } from '../chat-space/chat-space';
import { NgClass, NgIf } from '@angular/common';
import { ChatService } from '../../Services/chat-service';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../Services/auth-service';

@Component({
  selector: 'app-chat',
  standalone: true,          // ← مهم لو تستخدم standalone components
  imports: [UsersList, ChatSpace, FormsModule],
  templateUrl: './chat.html',
  styleUrl: './chat.css',
})
export class Chat implements AfterViewInit {

  isSidebarOpen = true;   

  constructor(public chatService: ChatService,private auth:AuthService) {
    console.log(this.auth.CurrentUserId.value);
  }

  ngAfterViewInit(): void {
    this.chatService.UserSelected.subscribe(user => {
      // نقفل الـ sidebar على الموبايل فقط بعد اختيار مستخدم
      if (window.innerWidth < 768) {   // md breakpoint في tailwind
        this.isSidebarOpen = false;
      }
    });
  }

  toggleSidebar() {
    this.isSidebarOpen = !this.isSidebarOpen;
  }

  closeSidebar() {
    this.isSidebarOpen = false;
  }
}