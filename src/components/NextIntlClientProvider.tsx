import type {ReactNode} from 'react';

type Props = {
  children: ReactNode;
};

export default function NextIntlClientProvider({
  children
}: Props) {
  return <>{children}</>;
}
