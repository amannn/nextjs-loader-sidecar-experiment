import NextIntlClientProvider from '@/components/NextIntlClientProvider';
import Home from './Home';

export default function Page() {
  return (
    <NextIntlClientProvider>
      <Home />
    </NextIntlClientProvider>
  );
}
