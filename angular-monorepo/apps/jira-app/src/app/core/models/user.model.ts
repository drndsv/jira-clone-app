export type UserRole = 'member' | 'teamlead' | 'admin';

export type User = {
  id: string;
  role: UserRole;
  fullName: string;
};
