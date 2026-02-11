export interface ICurrentUserResponse {
  userId: string
  displayName: string
  email: string
  imageUrl: string
  userName: string
  isOnline: boolean
  country: string
  city: string
  gitHubLink: string
  facebookLink: string
  linkedInLink: string
imageBanner:string
bio:string
}

export interface IUserProfile {
  displayName?: string;
  bio?: string | null;
  country?: string | null;
  city?: string | null;
  gitHubLink?: string | null;
  linkedInLink?: string | null;
  facebookLink?: string | null;
  imageUrl?: File;
  imageBanner?: File;
}


