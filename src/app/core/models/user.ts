export interface User {
    id: number;
    first_name: string;
    last_name: string;
    email: string;
    role: UserRole;
    email_verified_at: string;
    password: string;
    is_active: boolean;
    tenant_id: number;
    created_at: string;
    updated_at: string;
}
export interface loginUser {
  email: string;
  password: string;
}
export interface registerUser {
  name: string;
  email: string;
  password: string;
  password_confirmation: string;
}

export enum UserRole {
  SUPER_ADMIN = 'super_admin',
  TENANT_ADMIN = 'tenant_admin',
  VENDOR = 'vendor',
  CUSTOMER = 'customer'
}
