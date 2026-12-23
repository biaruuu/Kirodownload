'use client';

import { useEffect, useState } from 'react';
import {
  Bell, CalendarDays, Captions, Cloud, Download, Gift, Heart, Languages,
  ListVideo, MessagesSquare, Play, Search, ShieldCheck, SkipForward, Trophy, Users,
} from 'lucide-react';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Cat } from '@/components/logo';
import { PosterWall } from '@/components/poster-wall';

const FEATURES = [
  {
    id: 'watch',
    label: 'Watch',
    items: [
      { icon: Play, title: 'A clean player', text: 'Quality and speed controls, a brightness slider, a screen lock, picture in picture, and HDR when your phone and the video support it.' },
      { icon: SkipForward, title: 'Skip intro and outro', text: 'Skip buttons or auto skip, a next episode prompt, and double tap to jump 10 seconds.' },
      { icon: Captions, title: 'Sub and dub', text: 'Clear outlined captions, with Japanese, English and Filipino audio where it exists.' },
      { icon: Download, title: 'Offline downloads', text: 'Save episodes to your phone. Pause, resume and reorder the queue, or keep it to Wi-Fi only.' },
    ],
  },
  {
    id: 'discover',
    label: 'Discover',
    items: [
      { icon: Search, title: 'Search that filters', text: 'Combine genre, year, season, format and airing status, then sort the results.' },
      { icon: CalendarDays, title: 'Schedule', text: 'This week’s airing anime in your own time zone, with a countdown.' },
      { icon: Bell, title: 'New episode alerts', text: 'A nudge when something in your list airs, with quiet hours.' },
      { icon: ListVideo, title: 'Your library', text: 'History, My List, Completed and Rated, plus your own watch status for each show.' },
    ],
  },
  {
    id: 'together',
    label: 'Together',
    items: [
      { icon: Users, title: 'Watch party', text: 'Share a six letter code and everyone follows the host, with chat and voice.' },
      { icon: MessagesSquare, title: 'Community', text: 'A chat room for signed in Kiro users.' },
      { icon: Heart, title: 'Likes on episodes', text: 'Like or dislike an episode and see how many others did.' },
      { icon: Trophy, title: 'XP, levels and badges', text: 'Earn XP as you watch and see the top watchers on Home.' },
    ],
  },
  {
    id: 'you',
    label: 'Yours',
    items: [
      { icon: Gift, title: 'Kiro Wrapped', text: 'Your year in anime, as a feed you swipe through and share.' },
      { icon: ShieldCheck, title: 'Profiles and ratings', text: 'Separate profiles for the household, with an age rating filter.' },
      { icon: Cloud, title: 'Cloud sync', text: 'Sign in and your list and progress follow you to a new phone.' },
      { icon: Languages, title: 'English and Filipino', text: 'The app speaks both. Pick yours in the settings.' },
    ],
  },
];

const STEPS = [
  { title: 'Download the APK', text: 'Tap the download button on this page from your Android phone.' },
  { title: 'Allow the install', text: 'When Android asks, allow installs from your browser or file manager. You only do this once.' },
  { title: 'Open Kiro', text: 'Sign in to sync your library, or continue as a guest and start watching.' },
];

const QUESTIONS = [
  { q: 'Is Kiro free?', a: 'Yes. There is no subscription and there are no ads.' },
  { q: 'Which phones can run it?', a: 'Android 8 or newer. There is no iPhone version.' },
  { q: 'Why does Android warn me when I install it?', a: 'Kiro is installed from this page instead of the Play Store, so Android asks you to allow it first.' },
  { q: 'How do I update?', a: 'Kiro tells you inside the app when a new version is out, and installs it for you.' },
];

/** The download total, refreshed while the page is open and right after a download starts. */
function useDownloads() {
  const [count, setCount] = useState(null);
  const load = () =>
    fetch('/api/count', { cache: 'no-store' })
      .then((r) => r.json())
      .then((j) => typeof j.count === 'number' && setCount(j.count))
      .catch(() => {});
  useEffect(() => {
    const tick = () => document.hidden || load();
    tick();
    const timer = setInterval(tick, 5000);
    return () => clearInterval(timer);
  }, []);
  return [count, () => setTimeout(load, 2500)];
}

function DownloadButton({ ready, onClick, className }) {
  if (!ready) {
    return (
      <Button size="lg" variant="secondary" disabled className={className}>
        Coming soon
      </Button>
    );
  }
  return (
    <Button asChild size="lg" className={className}>
      <a href="/api/download" onClick={onClick}>
        <Download />
        Download for Android
      </a>
    </Button>
  );
}

function Section({ id, title, children }) {
  return (
    <section id={id} className="mx-auto w-full max-w-5xl scroll-mt-16 px-4 py-12 sm:px-6 sm:py-16">
      <h2 className="mb-6 text-2xl font-bold tracking-tight sm:text-3xl">{title}</h2>
      {children}
    </section>
  );
}

export default function Site({ version, size, ready }) {
  const [downloads, onDownload] = useDownloads();

  return (
    <main id="top" className="min-h-screen pb-24 sm:pb-0">
      <header className="sticky top-0 z-30 border-b bg-black/85 backdrop-blur">
        <nav className="mx-auto flex h-14 max-w-5xl items-center gap-1 px-4 sm:px-6">
          <a href="#top" className="mr-auto flex items-center gap-2 text-xl font-extrabold tracking-tight text-primary">
            <Cat className="size-7" />
            Kiro
          </a>
          <Button asChild variant="ghost" size="sm"><a href="#features">Features</a></Button>
          <Button asChild variant="ghost" size="sm"><a href="#install">Install</a></Button>
          <Button asChild variant="ghost" size="sm" className="hidden sm:inline-flex"><a href="#questions">Questions</a></Button>
        </nav>
      </header>

      <div className="relative isolate">
        <PosterWall />
        <div className="relative mx-auto flex max-w-5xl flex-col items-center px-4 py-20 text-center sm:px-6 sm:py-32">
          <Cat className="size-28 text-primary sm:size-36" />
          <p className="mt-4 text-5xl font-extrabold tracking-tight sm:text-7xl">Kiro</p>
          <h1 className="mt-4 text-xl font-bold sm:text-2xl">Anime on your phone, the way you like it.</h1>
          <p className="mt-3 max-w-md text-sm leading-relaxed text-muted-foreground sm:text-base">
            Find a show, press play, and pick up exactly where you stopped, even offline.
          </p>
          <DownloadButton ready={ready} onClick={onDownload} className="mt-8 w-full max-w-xs" />
          <div className="mt-4 flex flex-wrap justify-center gap-2">
            {version && <Badge>v{version}</Badge>}
            {size && <Badge variant="secondary">{size} MB</Badge>}
            <Badge variant="secondary">Android 8+</Badge>
            <Badge variant="secondary">Free, no ads</Badge>
          </div>
          <p className="mt-3 h-5 text-sm text-muted-foreground" aria-live="polite">
            {downloads === null ? '' : `${downloads.toLocaleString('en-US')} ${downloads === 1 ? 'download' : 'downloads'}`}
          </p>
        </div>
      </div>

      <Section id="features" title="What’s in the app">
        <Tabs defaultValue="watch">
          <TabsList className="gap-4 sm:gap-8">
            {FEATURES.map((group) => (
              <TabsTrigger key={group.id} value={group.id}>{group.label}</TabsTrigger>
            ))}
          </TabsList>
          {FEATURES.map((group) => (
            <TabsContent key={group.id} value={group.id}>
              <div className="grid gap-3 sm:grid-cols-2">
                {group.items.map(({ icon: Icon, title, text }) => (
                  <Card key={title}>
                    <CardHeader>
                      <Icon className="size-6 text-primary" />
                      <CardTitle>{title}</CardTitle>
                      <CardDescription>{text}</CardDescription>
                    </CardHeader>
                  </Card>
                ))}
              </div>
            </TabsContent>
          ))}
        </Tabs>
      </Section>

      <Section id="install" title="Install in three steps">
        <ol className="grid gap-3 md:grid-cols-3">
          {STEPS.map((step, i) => (
            <li key={step.title}>
              <Card className="h-full">
                <CardHeader>
                  <Badge className="size-7 justify-center text-sm">{i + 1}</Badge>
                  <CardTitle>{step.title}</CardTitle>
                  <CardDescription>{step.text}</CardDescription>
                </CardHeader>
              </Card>
            </li>
          ))}
        </ol>
      </Section>

      <Section id="questions" title="Questions">
        <Accordion type="single" collapsible className="border-t">
          {QUESTIONS.map((item) => (
            <AccordionItem key={item.q} value={item.q}>
              <AccordionTrigger>{item.q}</AccordionTrigger>
              <AccordionContent>{item.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </Section>

      <footer className="border-t">
        <p className="mx-auto max-w-5xl px-4 py-8 text-xs leading-relaxed text-muted-foreground sm:px-6">
          Kiro does not host any video. Anime information comes from AniList and TMDB. This product uses
          the TMDB API but is not endorsed or certified by TMDB. Kiro is not affiliated with any studio or
          streaming service.
        </p>
      </footer>

      {ready && (
        <div className="fixed inset-x-0 bottom-0 z-30 border-t bg-black/90 px-4 pb-[calc(0.75rem+env(safe-area-inset-bottom))] pt-3 backdrop-blur sm:hidden">
          <DownloadButton ready={ready} onClick={onDownload} className="w-full" />
        </div>
      )}
    </main>
  );
}
