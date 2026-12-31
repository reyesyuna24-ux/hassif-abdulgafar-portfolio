import 'react';

// Allow CSS custom properties and animation delays in inline `style` props.
declare module 'react' {
  interface CSSProperties {
    [key: `--${string}`]: string | number | undefined;
  }
}
