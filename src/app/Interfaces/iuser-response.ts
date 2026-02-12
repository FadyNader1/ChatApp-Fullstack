export interface IUserResponse {
  id?: string
  messsage: string
  displayName: string
  email: string
  jwtToken: string
  refreshToken: any
}

export interface RegisterDto {
  name: string;
  bio: string;
  imageUrl: File;
  email: string;
  password: string;
country?:string
city?:string
  gitHubLink?: string;
  facebookLink?: string;
  linkedInLink?: string;
  imageBanner?:File
  isOnline?:boolean


  


}

export interface LoginDto {
  email: string;
  password: string;
}
