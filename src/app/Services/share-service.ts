import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class ShareService {

  SelectNewGroup: boolean = false;
  SelectNewBroadcast: boolean = false;
  
  constructor() {}

  backendUrl:string="https://localhost:7073/api/Chat/";



}
