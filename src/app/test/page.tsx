import NextIntlClientProvider from '@/components/NextIntlClientProvider';
import Comp from './Comp';

export default function TestPage() {
  return (
    <NextIntlClientProvider>
      <h1>Test Page</h1>
      <Comp />
    </NextIntlClientProvider>
  );
}
