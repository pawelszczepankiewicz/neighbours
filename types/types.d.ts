interface IqLocation {
  lat: string;
  lon: string;
  address: {
    name: string;
    country: string;
    country_code: string;
  };
  place_id?: string;
  osm_id?: string;
  osm_type?: string;
  licence?: string;
  boundingbox?: string[];
  class?: string;
  type?: string;
  display_name?: string;
  display_place?: string;
  display_address?: string;
}

interface Offer {
  id: string;
  userId: string;
  userName: string;
  comments: OfferComment[];
  title: string;
  description: string;
  location: IqLocation;
  userImg: string;
  createdAt: number;
  archived: boolean;
}

interface OfferComment {
  commentId: number;
  comment: string;
  userName: string;
  userImg: string;
}

interface ProviderData {
  providerId: string;
  uid: string;
  displayName: string;
  email: string;
  phoneNumber: string | null;
  photoURL: string;
}

interface StsTokenManager {
  refreshToken: string;
  accessToken: string;
  expirationTime: number;
}

interface FirebaseUser {
  uid: string;
  email: string;
  emailVerified: boolean;
  displayName: string;
  isAnonymous: boolean;
  photoURL: string;
  providerData: ProviderData[];
  stsTokenManager: StsTokenManager;
  createdAt: string;
  lastLoginAt: string;
  apiKey: string;
  appName: string;
}

export interface NameChangeLimit {
  count: number;
  lastReset: string;
}

export interface Location {
  lat: number;
  lon: number;
  address: {
    name: string;
  };
}
