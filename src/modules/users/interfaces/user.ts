export interface User {
  id: number;
  name: string;
  email: string;
  password: string;
}

export interface Pagination {
  current_page: number;
  total: number;
  page_size: number;
}

export interface Response {
  users: User[];
  pagination: Pagination;
}
