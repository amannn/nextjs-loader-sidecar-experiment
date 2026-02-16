import NextIntlClientProvider from '@/components/NextIntlClientProvider';

export default function Home() {
  return (
    <NextIntlClientProvider>
      <Home />
    </NextIntlClientProvider>
  );
}
