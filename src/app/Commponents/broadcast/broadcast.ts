import { NgClass, NgFor, NgIf } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

import { ICurrentUserResponse } from '../../Interfaces/icurrent-user-response';
import { AuthService } from '../../Services/auth-service';
import { ChatService } from '../../Services/chat-service';
import { ShareService } from '../../Services/share-service';

@Component({
  selector: 'app-broadcast',
  standalone: true,
  imports: [NgFor, FormsModule, NgIf, NgClass],
  templateUrl: './broadcast.html',
  styleUrls: ['./broadcast.css'],
})
export class Broadcast implements OnInit {
  AllUsers: ICurrentUserResponse[] = [];
  UsersSelected: ICurrentUserResponse[] = [];
  UserIds: string[] = [];
  currentuser!: ICurrentUserResponse;
  searchValue = '';

  constructor(
    private auth: AuthService,
    private chat: ChatService,
    private router: Router,
    private share: ShareService
  ) {}

  ngOnInit(): void {
    // Only allow this page if we're in broadcast mode
    if (!this.share.SelectNewBroadcast) {
      this.router.navigate(['/chat']);
      return;
    }

    this.auth.CurrentUser().subscribe(user => {
      this.currentuser = user;
      this.loadUsers();
    });
  }

  loadUsers() {
    this.auth.GetAllUsers().subscribe(res => {
      this.AllUsers = res.filter(u => u.userId !== this.currentuser.userId);
    });
  }

  isClick(user: ICurrentUserResponse) {
    if (this.UsersSelected.includes(user)) {
      // Deselect
      const index = this.UsersSelected.indexOf(user);
      this.UsersSelected.splice(index, 1);
      this.UserIds.splice(index, 1);
    } else {
      // Select
      this.UsersSelected.push(user);
      this.UserIds.push(user.userId);
    }

    // Sync with ChatService for broadcast
    this.chat.UserSelectedIdBroadcast.next(this.UserIds);
    this.chat.SelectedUsersBroadcast.next(this.UsersSelected);
  }

  SearchUsers(val?: string): void {
    if (!val || val.trim() === '') {
      this.loadUsers();
      return;
    }

    this.auth.GetAllUsers(val).subscribe(res => {
      this.AllUsers = res.filter(u => u.userId !== this.currentuser.userId);
    });
  }

  add() {
    if (this.UsersSelected.length === 0) {
      return;
    }

    this.chat.SelectedUsersBroadcast.next(this.UsersSelected);
    this.router.navigate(['/send-to-broadcast']);
  }

  exit() {
    this.chat.SelectedUsersBroadcast.next([]);
    this.chat.UserSelectedIdBroadcast.next([]);
    this.router.navigate(['/chat']);
  }

  // Helper for template
  get selectedCount(): number {
    return this.UsersSelected.length;
  }
}