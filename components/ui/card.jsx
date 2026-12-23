import * as React from 'react';
import { cn } from '@/lib/utils';

const part = (name, base) => {
  const C = React.forwardRef(({ className, ...props }, ref) => <div ref={ref} className={cn(base, className)} {...props} />);
  C.displayName = name;
  return C;
};

export const Card = part('Card', 'rounded-lg border bg-card text-card-foreground');
export const CardHeader = part('CardHeader', 'flex flex-col space-y-2 p-5');
export const CardTitle = part('CardTitle', 'text-base font-bold leading-tight');
export const CardDescription = part('CardDescription', 'text-sm leading-relaxed text-muted-foreground');
export const CardContent = part('CardContent', 'p-5 pt-0');
