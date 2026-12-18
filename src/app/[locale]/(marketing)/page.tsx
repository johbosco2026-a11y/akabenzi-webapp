import type { Metadata } from 'next';
import { setRequestLocale } from 'next-intl/server';
import { AkabenziBBQ } from '@/features/akabenzi/AkabenziBBQ';
import '@/features/akabenzi/restaurant.css';

type IndexProps = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata(props: IndexProps): Promise<Metadata> {
  await props.params;

  return {
    title: 'Akabenzi BBQ — Fire, flavour & good vibes',
    description: 'Akabenzi BBQ — 24 hours of fire, flavour, good drinks, music and good vibes on Ngong–Kiserian Road, Stage 46.',
  };
}

export default async function Index(props: IndexProps) {
  const { locale } = await props.params;
  setRequestLocale(locale);

  return <AkabenziBBQ />;
}
