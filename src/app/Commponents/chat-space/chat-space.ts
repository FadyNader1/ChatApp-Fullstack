import { Component, OnDestroy, OnInit } from '@angular/core';
import { NgIf, NgFor, NgClass, DatePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Subscription } from 'rxjs';

import { ChatService } from '../../Services/chat-service';
import { AuthService } from '../../Services/auth-service';
import { IMessage } from '../../Interfaces/imessage';
import { ICurrentUserResponse } from '../../Interfaces/icurrent-user-response';
import { Router } from '@angular/router';

@Component({
  selector: 'app-chat-space',
  standalone: true,
  imports: [NgIf, NgFor, NgClass, DatePipe, FormsModule],
  templateUrl: './chat-space.html',
  styleUrl: './chat-space.css',
})
export class ChatSpace implements OnInit, OnDestroy {
  user: ICurrentUserResponse | null = null;
  messageThread: IMessage[] = [];
  messageInput = '';
  currentUserId = '';
  receiverId = '';
userisSelected:Boolean=false

  private sub = new Subscription();

  constructor(
    private chatService: ChatService,
    private authService: AuthService,
    private router: Router
  ) {}

  ngOnInit(): void {
    // جلب ID اليوزر الحالي مرة واحدة
    this.sub.add(
      this.authService.CurrentUser().subscribe(u => {
        this.currentUserId = u.userId;
      })
    );

    // الاستماع للرسائل الجديدة
    this.sub.add(
      this.chatService.messageThreadSource.subscribe(msgs => {
        this.messageThread = msgs;
      })
    );
    // عند اختيار يوزر جديد للشات الخاص
    this.sub.add(
      this.chatService.UserSelected.subscribe(selectedUser => {
        if (selectedUser) {
          this.user = selectedUser;
          this.userisSelected = true;

          this.receiverId = selectedUser.userId;

          // تنظيف الرسائل القديمة وإعادة الاتصال
          this.chatService.clearMessageThread();
          this.reconnectHub(selectedUser.userId);
        }
      })
    );
  }

  private reconnectHub(recipientId: string) {
    const token = localStorage.getItem('token');
    if (token) {
      this.chatService.stopHubConnection();
      this.chatService.createHubConnection(token, recipientId);
    }
  }

  sendMessage(): void {
    if (!this.messageInput.trim() || !this.receiverId) return;

    this.chatService.sendMessage(this.receiverId, this.messageInput)
      .then(() => {
        this.messageInput = '';
      })
      .catch(err => {
        console.error('Failed to send message:', err);
      });
  }

  exit(): void {
    this.chatService.stopHubConnection();
    this.user = null;
    this.receiverId = '';
    this.chatService.UserSelected.next(null);
    this.chatService.clearMessageThread();
    this.userisSelected=false
  }

  ngOnDestroy(): void {
    this.sub.unsubscribe();
    this.chatService.stopHubConnection();
  }

  GoToUserProfile(user: ICurrentUserResponse) {
    this.router.navigate(['/user_profile']);
    // أو لو عايز تمرر الـ userId:
    // this.router.navigate(['/user_profile', user.userId]);
  }
}