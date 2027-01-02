import { LucideIcon } from 'lucide-react';

export type ServiceCategory = 'audit' | 'accounting' | 'advisory';

export interface Service {
  id?: string;
  category?: ServiceCategory;
  title: string;
  description: string;
  icon?: LucideIcon;
  titleAr?: string;
  descriptionAr?: string;
}
