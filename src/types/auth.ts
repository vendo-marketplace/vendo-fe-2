export interface AuthResponse {
  'access-token': string;
  'refresh-token': string;
}

export interface AuthRequest {
  email: string;
  password?: string;
}

export interface RefreshRequest {
  refreshToken: string;
}

export interface GoogleAuthRequest {
  idToken: string;
}

export interface CompleteRequest {
  fullName: string;
  birthDate: string;
}

export interface ResetPasswordRequest {
  password?: string;
}

