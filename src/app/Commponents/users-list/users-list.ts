import { Component, OnInit, OnDestroy } from '@angular/core';
import { NgFor, NgIf, NgClass } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { Subscription, switchMap } from 'rxjs';

import { AuthService } from '../../Services/auth-service';
import { ChatService } from '../../Services/chat-service';
import { ICurrentUserResponse } from '../../Interfaces/icurrent-user-response';
import { ShareService } from '../../Services/share-service';

@Component({
  selector: 'app-users-list',
  standalone: true,
  imports: [NgFor, NgIf, FormsModule],
  templateUrl: './users-list.html',
  styleUrl: './users-list.css',
})
export class UsersList implements OnInit, OnDestroy {
  isLogin = false;
  searchValue = '';
  AllUsers: ICurrentUserResponse[] = [];
  open = false;

  private sub = new Subscription();

  constructor(
    private auth: AuthService,
    private chat: ChatService,
    private router: Router,
    private share: ShareService
  ) {}

  ngOnInit(): void {
    this.sub.add(
      this.auth.UserIsLogin.subscribe(res => {
        this.isLogin = res;
      })
    );

    if (localStorage.getItem('token')) {
      this.sub.add(
        this.auth.CurrentUser().pipe(
          switchMap(user => {
            this.auth.CurrentUserId.next(user.userId);
            return this.auth.GetAllUsers();
          })
        ).subscribe({
          next: res => {
            this.AllUsers = res.filter(
              u => u.userId !== this.auth.CurrentUserId.value &&
                   u.userId !== '00000000-0000-0000-0000-000000000000'
            );
          },
          error: err => console.error('Error loading users:', err)
        })
      );
    }
  }

  ngOnDestroy(): void {
    this.sub.unsubscribe();
  }

  selectUser(user: ICurrentUserResponse): void {
    this.chat.stopHubConnection();
    this.chat.UserSelected.next(user);
    this.chat.UserSelectedId.next(user.userId);
  }

  SearchUsers(val?: string): void {
    if (!val || val.trim() === '') {
      this.auth.GetAllUsers().subscribe(res => {
        this.AllUsers = res.filter(
          u => u.userId !== this.auth.CurrentUserId.value &&
               u.userId !== '00000000-0000-0000-0000-000000000000'
        );
      });
      return;
    }

    this.sub.add(
      this.auth.GetAllUsers(val).subscribe({
        next: res => {
          this.AllUsers = res.filter(
            u => u.userId !== this.auth.CurrentUserId.value &&
                 u.userId !== '00000000-0000-0000-0000-000000000000'
          );
        },
        error: err => console.error('Search error:', err)
      })
    );
  }

  toggle(): void {
    this.open = !this.open;
  }

  GoToProfile(): void {
    this.router.navigate(['/profile']);
  }

  GoToUserProfile(user: ICurrentUserResponse): void {
    this.chat.stopHubConnection();
    this.sub.add(
      this.auth.GetUserById(user.userId).subscribe({
        next: res => {
          this.chat.UserSelected.next(res);
          this.router.navigate(['/user_profile']);
        },
        error: err => console.error(err)
      })
    );
  }

  logout(): void {
    this.sub.add(
      this.auth.logout().subscribe({
        next: () => {
          this.chat.stopHubConnection();
          localStorage.removeItem('token');
          this.auth.UserIsLogin.next(false);
          this.router.navigate(['/login']);
        },
        error: err => console.error('Logout error:', err)
      })
    );
  }

  GoToBroadcast() {
    this.chat.stopHubConnection();
    this.share.SelectNewBroadcast = true;
    this.router.navigate(['/broadcast']);
  }
}