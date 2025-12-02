import { IMenuItem } from "@/modules/SidebarMenu/types";
import { RoutePaths } from "@/router/routes";

export const MENU_ITEMS: IMenuItem[] = [
  {
    icon: "icon-repair",
    title: "Отзывы",
    children: [
      { title: "Отзывы", to: RoutePaths.ReviewsPage },
      { title: "Настройка", to: RoutePaths.SettingsPage },
    ],
  },
];
