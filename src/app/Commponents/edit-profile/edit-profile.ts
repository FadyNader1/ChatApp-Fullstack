import { Component, OnInit } from '@angular/core';
import { ICurrentUserResponse, IUserProfile } from '../../Interfaces/icurrent-user-response';
import { FormControl, FormGroup, FormsModule, Validators, ReactiveFormsModule } from '@angular/forms';
import { NgIf } from '@angular/common';
import { AuthService } from '../../Services/auth-service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-edit-profile',
  imports: [FormsModule, ReactiveFormsModule,NgIf],
  templateUrl: './edit-profile.html',
  styleUrl: './edit-profile.css',
})
export class EditProfile implements OnInit {

  avatarPreview: string | null = null;
bannerPreview: string | null = null;
isSaving = false;
CurrentUser!:ICurrentUserResponse
updateUserForn!:FormGroup
// formValid = computed or formGroup valid...
constructor(private auth:AuthService ,private router:Router){
 this.updateUserForn = new FormGroup({
  DisplayName: new FormControl('', [Validators.required, Validators.minLength(2)]),
  Bio:         new FormControl(''),
  Country:     new FormControl(''),
  City:        new FormControl(''),
  GitHubLink:  new FormControl('', Validators.pattern(/^https?:\/\/github\.com\/.+/)),
  FacebookLink:new FormControl('', Validators.pattern(/^https?:\/\/(www\.)?facebook\.com\/.+/)),
  LinkedInLink:new FormControl('', Validators.pattern(/^https?:\/\/(www\.)?linkedin\.com\/.+/)),
 ImageUrl:    new FormControl(''),  
  ImageBanner: new FormControl(''),
});

}


ngOnInit(): void {
this.auth.CurrentUser().subscribe(user => {
  this.CurrentUser = user;
  this.updateUserForn.patchValue({
    DisplayName: user.displayName || '',
    Bio: user.bio || '',
    Country: user.country || '',
    City: user.city || '',
    GitHubLink: user.gitHubLink || '',
    FacebookLink: user.facebookLink || '',
    LinkedInLink: user.linkedInLink || '',
    ImageUrl: user.imageUrl || '',
    ImageBanner: user.imageBanner || '',
    
  });
});

}

onAvatarSelected(event: Event) {
  const file = (event.target as HTMLInputElement).files?.[0];
  if (file) {
    this.avatarPreview = URL.createObjectURL(file);
    this.updateUserForn.patchValue({ ImageUrl: file }); // ✅ مهم
  }
}

onBannerSelected(event: Event) {
  const file = (event.target as HTMLInputElement).files?.[0];
  if (file) {
    this.bannerPreview = URL.createObjectURL(file);
    this.updateUserForn.patchValue({ ImageBanner: file }); // ✅ مهم
  }
}

saveProfile() {
  this.isSaving = true;
  console.log(this.updateUserForn.value);

  this.auth.UpdateUserProfile(this.updateUserForn).subscribe({
    next: (res) =>{
      console.log(res);
      this.router.navigate(['/profile'])

    } ,
    error: () => this.isSaving = false
  });
}

cancel(){
  this.router.navigate(['/profile']);
}

}
