import localFont from 'next/font/local';

export const halvar = localFont({
  src: [
    { path: '../../public/fonts/HalvarBreitschrift-Light.woff2', weight: '300' },
    { path: '../../public/fonts/HalvarBreitschrift-Regular.woff2', weight: '400' },
    { path: '../../public/fonts/HalvarBreitschrift-Medium.woff2', weight: '500' },
    { path: '../../public/fonts/HalvarBreitschrift-Bold.woff2', weight: '700' },
  ],
  variable: '--font-halvar',
  preload: false,
});

export const stolzl = localFont({
  src: [
    { path: '../../public/fonts/Stolzl-Light.woff2', weight: '300' },
    { path: '../../public/fonts/Stolzl-Regular.woff2', weight: '400' },
  ],
  variable: '--font-stolzl',
  preload: false,
});
