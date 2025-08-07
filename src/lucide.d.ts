declare module 'lucide-react' {
  import { FC, SVGProps } from 'react';
  export interface IconProps extends SVGProps<SVGSVGElement> {
    size?: number | string;
    absoluteStrokeWidth?: boolean;
  }
  export const Settings: FC<IconProps>;
  export const BookOpen: FC<IconProps>;
  export const ArrowLeft: FC<IconProps>;
  export const ArrowRight: FC<IconProps>;
  export const UserCircle: FC<IconProps>;
  export const LogOut: FC<IconProps>;
  export const Minus: FC<IconProps>;
  export const Plus: FC<IconProps>;
  export const Home: FC<IconProps>;
  export const Archive: FC<IconProps>;
  export const Users: FC<IconProps>;
  export const Map: FC<IconProps>;
  export const Clock: FC<IconProps>;
}
