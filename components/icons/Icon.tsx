import { LucideIcon } from 'lucide-react';
import { cn } from '@/lib/utils';

interface IconProps {
  icon: LucideIcon;
  size?: 14 | 16 | 20 | 24 | 32 | 64;
  className?: string;
}

export const Icon = ({ icon: IconComponent, size = 20, className }: IconProps) => (
  <IconComponent 
    size={size} 
    strokeWidth={1.5} 
    className={cn(className)} 
  />
);
