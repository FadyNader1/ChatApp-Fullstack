import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { ICurrentUserResponse } from '../Interfaces/icurrent-user-response';
import { HubConnection, HubConnectionBuilder } from '@microsoft/signalr';
import { IMessage } from '../Interfaces/imessage';
import { HttpClient } from '@angular/common/http';
import { ShareService } from './share-service';

@Injectable({
  providedIn: 'root',
})
export class ChatService {
  
  // للشات الخاص
  UserSelected = new BehaviorSubject<ICurrentUserResponse | null>(null);
  UserSelectedId = new BehaviorSubject<string | null>(null);

  // للبث (Broadcast)
  SelectedUsersBroadcast = new BehaviorSubject<ICurrentUserResponse[] | null>(null);
  UserSelectedIdBroadcast = new BehaviorSubject<string[] | null>(null);

  // للجروبات → تم مسحها تمامًا
  // SelectedGroup → مش موجود
  // MembersInGroup → مش موجود

  hubUrl = 'https://my-chatapp.runasp.net/'; 
  private hubConnection?: HubConnection;

  // الخزان اللي بيشيل الرسائل (خاص + بث)
  messageThreadSource = new BehaviorSubject<any[]>([]);
  messageThread$ = this.messageThreadSource.asObservable();

  constructor(private http: HttpClient, private share: ShareService) { }

  // فتح الاتصال
  createHubConnection(token: string, recipientId?: string) {
    this.hubConnection = new HubConnectionBuilder()
      .withUrl(this.hubUrl + 'chat?recipientId=' + (recipientId || ''), {
        accessTokenFactory: () => token 
      })
      .withAutomaticReconnect()
      .build();

    this.hubConnection.start().catch(error => console.log('SignalR Connection Error: ', error));

    // استلام رسالة خاصة
    this.hubConnection.on('ReceiveMessage', (message: IMessage) => {
      this.messageThreadSource.next([...this.messageThreadSource.value, message]);
    });

    // استلام تاريخ الرسائل (History)
    this.hubConnection.on('ReceiveMessageThread', (messages: any[]) => {
      this.messageThreadSource.next(messages); 
      console.log("History loaded:", messages);
    });

    // استلام رسائل البث (Broadcast) ← محتفظ بيه
    this.hubConnection.on('ReceiveBroadcastMessage', (mess) => {
      this.messageThreadSource.next([...this.messageThreadSource.value, mess]);
      console.log("Broadcast message received:", mess);
    });

    // الجروبات → تم مسح كل الـ listeners الخاصة بها
    // ReceiveGroupMessage, CreateGroup, notificationJoinGroup → مش موجودين
  }

  stopHubConnection() {
    if (this.hubConnection) {
      this.hubConnection.stop().catch(error => console.log('Error stopping connection: ', error));
      this.hubConnection = undefined;
    }
  }

  // إرسال رسالة خاصة
  async sendMessage(recipientId: string, content: string) {
    return this.hubConnection?.invoke('SendMessage', { recipientId, content })
      .catch(error => console.log('Send private message error:', error));
  }

  // إرسال رسالة بث (Broadcast) ← محتفظ بيه
  async SendMessageBroadcast(content: string, UsersId: string[]) {
    const payload = {
      content: content,
      recipientIds: UsersId
    };
    return this.hubConnection?.invoke('SendMessageBroacast', payload)
      .catch(error => console.log('Broadcast send error:', error));
  }

  // مسح الشات
  clearMessageThread() {
    this.messageThreadSource.next([]);
  }

  // ================== الدوال الخاصة بالجروبات تم حذفها ==================
  // CreateGroup, GelAllGroupsForCurrentUser, SendMessageToGroup → مش موجودين
}