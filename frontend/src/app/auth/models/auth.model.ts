export interface LoginRequest {
  email: string;
  password: string;
}

export interface LoginResponse {
  encrpytedId: string;
  email: string;
  role: 'STUDENT' | 'PROFESSOR' | 'ADMIN';
  fullName: string;
  token: string;
}
