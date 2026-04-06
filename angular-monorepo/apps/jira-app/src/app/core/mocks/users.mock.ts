import { User } from '../models/user.model';

export const USERS_MOCK: readonly User[] = [
  {
    id: '1',
    role: 'admin',
    fullName: 'Никита Жаров',
  },
  {
    id: '2',
    role: 'teamlead',
    fullName: 'Иван Петров',
  },
  {
    id: '3',
    role: 'member',
    fullName: 'Анна Смирнова',
  },
];
