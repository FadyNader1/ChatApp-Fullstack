import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, tap } from 'rxjs';
import { ICurrentUserResponse } from '../Interfaces/icurrent-user-response';
import { IUserResponse, LoginDto, RegisterDto } from '../Interfaces/iuser-response';
import { FormGroup } from '@angular/forms';

@Injectable({
  providedIn: 'root',
})
export class AuthService {

  CurrentUserId=new BehaviorSubject<string|null>(null);
  UserIsLogin=new BehaviorSubject<boolean>(false);

  constructor(private http:HttpClient){

    if(localStorage.getItem("token"))
      this.UserIsLogin.next(true);
    else
            this.UserIsLogin.next(false);



  }
   mainUrl:string="https://my-chatapp.runasp.net/api/Auth/";

   //mainUrl:string="https://localhost:7073/api/Auth/";

  //getAllUsers
  GetAllUsers(SearchValue?:string):Observable<ICurrentUserResponse[]>{
   let params = new HttpParams();
params = params.append('SearchName', SearchValue ?? '');

    return this.http.get<ICurrentUserResponse[]>(this.mainUrl+`get-all-users`,{params});
  }

Register(formData: FormData): Observable<any> {
  return this.http.post(`${this.mainUrl}register`, formData);
}

  //login
  Login(user:LoginDto):Observable<IUserResponse>{
    return this.http.post<IUserResponse>(this.mainUrl+`login`,user).pipe(
      tap((res)=>{
        localStorage.setItem('token',res.jwtToken);
        this.UserIsLogin.next(true);
        this.CurrentUserId.next(res.id ?? '');
      })
    )
   
  }

  //current User
  CurrentUser():Observable<ICurrentUserResponse>{
    let token = localStorage.getItem('token');

    return this.http.get<ICurrentUserResponse>(this.mainUrl+`current_user`,{headers:{'Authorization':`Bearer ${token}`}});
  }

 UpdateUserProfile(form: FormGroup): Observable<ICurrentUserResponse> {
  const token = localStorage.getItem('token');

  const formData = new FormData();

  formData.append('DisplayName', form.get('DisplayName')?.value);
  formData.append('Bio', form.get('Bio')?.value || '');
  formData.append('Country', form.get('Country')?.value || '');
  formData.append('City', form.get('City')?.value || '');
  formData.append('GitHubLink', form.get('GitHubLink')?.value || '');
  formData.append('FacebookLink', form.get('FacebookLink')?.value || '');
  formData.append('LinkedInLink', form.get('LinkedInLink')?.value || '');

  const imageUrl = form.get('ImageUrl')?.value;
  if (imageUrl) {
    formData.append('ImageUrl', imageUrl);
  }

  const imageBanner = form.get('ImageBanner')?.value;
  if (imageBanner) {
    formData.append('ImageBanner', imageBanner);
  }

  return this.http.put<ICurrentUserResponse>(
    this.mainUrl + 'update-user',
    formData,
    {
      headers: {
        Authorization: `Bearer ${token}`
        // سيب Content-Type فاضي
      }
    }
  );
}

//get user by id
GetUserById(id: string): Observable<ICurrentUserResponse> {
  const token = localStorage.getItem('token');

  const params = new HttpParams().set('Id', id);

  const headers = new HttpHeaders({
    Authorization: `Bearer ${token}`
  });

  return this.http.get<ICurrentUserResponse>(
    this.mainUrl + 'get-user',
    { params, headers }
  );
}

//logout
logout(): Observable<void> {
  const token = localStorage.getItem('token');

  const headers = new HttpHeaders({
    Authorization: `Bearer ${token}`
  });

  return this.http.post<void>(this.mainUrl + 'logout', null, { headers });
}

}