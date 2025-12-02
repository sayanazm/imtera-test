export interface IMenuItem {
  icon: string;
  title: string;
  children: IMenuChild[];
}

export interface IMenuChild {
  title: string;
  to: string;
}
