import { Issue } from '../models/issue.model';

export const ISSUES_MOCK: readonly Issue[] = [
  {
    id: '1',
    projectId: 'ABC',
    name: 'Создать страницу списка проектов',
  },
  {
    id: '2',
    projectId: 'ABC',
    name: 'Настроить роутинг',
  },
  {
    id: '1',
    projectId: 'SHOP',
    name: 'Сделать каталог товаров',
  },
  {
    id: '2',
    projectId: 'SHOP',
    name: 'Добавить корзину',
  },
  {
    id: '1',
    projectId: 'CRM',
    name: 'Сверстать страницу клиента',
  },
];
