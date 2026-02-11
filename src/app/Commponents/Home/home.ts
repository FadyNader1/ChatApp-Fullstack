import { Component } from '@angular/core';
import { Router } from '@angular/router';
    import { NgxThreeGlobeComponent } from '@omnedia/ngx-three-globe';

@Component({
  selector: 'app-home',
  imports: [NgxThreeGlobeComponent],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {

  islogin!:boolean;
  constructor(private router:Router){
if(localStorage.getItem("token")){
  this.islogin=true;
}else{
  this.islogin=false; 
}

  }

  goToChat(){
    if(!this.islogin){
      this.router.navigate(['login']);
      return;
    } 
    this.router.navigate(['chat']);
    
  }

}
