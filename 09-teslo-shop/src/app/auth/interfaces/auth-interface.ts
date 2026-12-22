export enum UserRoles {
  User = 'user',
  Super = 'super',
  Admin = 'admin',
}

export interface User {
  id: string;
  email: string;
  fullName: string;
  isActive: boolean;
  roles: UserRoles[];
}

export enum AuthStatus {
  Checking = 'checking',
  Authenticated = 'authenticated',
  NotAuthenticated = 'not-authenticated',
}

export interface AuthResponse {
  user: User;
  token: string;
}
