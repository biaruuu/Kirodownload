'use client';

import { useEffect, useRef, useState } from 'react';
import {
  Bell, CalendarDays, Captions, Check, ChevronLeft, ChevronRight, Cloud, Download, Gift, Heart, Languages,
  ListVideo, MessagesSquare, Play, Search, Share2, ShieldCheck, SkipForward, Trophy, Users,
} from 'lucide-react';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Dialog, DialogContent, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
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

const SCREENS = [
  { src: '/screens/home.webp', w: 718, h: 1462, name: 'Home' },
  { src: '/screens/browse.webp', w: 720, h: 1461, name: 'Browse' },
  { src: '/screens/welcome.webp', w: 719, h: 1472, name: 'Sign in' },
];

const STEPS = [
  { title: 'Download the APK', text: 'Tap Install on this page from your Android phone.' },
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

function InstallButton({ ready, onClick, className, size = 'lg' }) {
  if (!ready) {
    return (
      <Button size={size} variant="secondary" disabled className={className}>
        Coming soon
      </Button>
    );
  }
  return (
    <Button asChild size={size} className={className}>
      <a href="/api/download" onClick={onClick}>
        <Download />
        Install
      </a>
    </Button>
  );
}

function ShareButton() {
  const [copied, setCopied] = useState(false);
  const share = async () => {
    const data = { title: 'Kiro', text: 'Kiro, an anime app for Android', url: window.location.origin };
    try {
      if (navigator.share) return await navigator.share(data);
      await navigator.clipboard.writeText(data.url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (e) {
      /* closed the share sheet, or no clipboard */
    }
  };
  return (
    <Button variant="outline" size="icon" onClick={share} aria-label={copied ? 'Link copied' : 'Share'}>
      {copied ? <Check /> : <Share2 />}
    </Button>
  );
}

function Section({ id, title, children }) {
  return (
    <section id={id} className="scroll-mt-20 border-t py-8">
      <h2 className="mb-4 text-xl font-bold tracking-tight">{title}</h2>
      {children}
    </section>
  );
}

/** A side-scrolling row of screenshots; tap one to see it large. */
function Screenshots() {
  const rail = useRef(null);
  const move = (by) => rail.current?.scrollBy({ left: by * rail.current.clientWidth * 0.8, behavior: 'smooth' });
  return (
    <div className="relative">
      <div ref={rail} className="no-scrollbar -mx-4 flex snap-x snap-mandatory scroll-px-4 gap-3 overflow-x-auto px-4 sm:mx-0 sm:scroll-px-0 sm:px-0">
        {SCREENS.map((screen) => (
          <Dialog key={screen.src}>
            <DialogTrigger className="w-[62vw] max-w-[230px] shrink-0 snap-start overflow-hidden rounded-lg border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
              <img src={screen.src} width={screen.w} height={screen.h} alt={`Kiro ${screen.name} screen`} className="h-auto w-full" />
            </DialogTrigger>
            <DialogContent className="w-max">
              <DialogTitle className="sr-only">{screen.name}</DialogTitle>
              <img src={screen.src} alt={`Kiro ${screen.name} screen`} className="max-h-[90dvh] w-auto max-w-[92vw] rounded-lg" />
            </DialogContent>
          </Dialog>
        ))}
      </div>
      {[[-1, ChevronLeft, 'Previous screenshots', 'left-1'], [1, ChevronRight, 'Next screenshots', 'right-1']].map(([by, Icon, label, side]) => (
        <Button key={label} variant="secondary" size="icon" aria-label={label} onClick={() => move(by)}
          className={`absolute top-1/2 hidden size-10 -translate-y-1/2 shadow-lg md:inline-flex lg:hidden ${side}`}>
          <Icon />
        </Button>
      ))}
    </div>
  );
}

export default function Site({ version, size, updated, notes, ready }) {
  const [downloads, onDownload] = useDownloads();
  // The top bar picks up the icon and Install button once the big one has scrolled away.
  const install = useRef(null);
  const [pinned, setPinned] = useState(false);
  useEffect(() => {
    const seen = new IntersectionObserver(([entry]) => setPinned(!entry.isIntersecting && entry.boundingClientRect.top < 80), { rootMargin: '-56px 0px 0px 0px' });
    if (install.current) seen.observe(install.current);
    return () => seen.disconnect();
  }, []);

  const stats = [
    version && { value: version, label: 'Version' },
    size && { value: `${size} MB`, label: 'Size' },
    downloads !== null && { value: downloads.toLocaleString('en-US'), label: downloads === 1 ? 'Download' : 'Downloads' },
    { value: '8.0+', label: 'Android' },
    { value: 'Free', label: 'No ads' },
  ].filter(Boolean);

  const info = [
    version && ['Version', version],
    updated && ['Updated', updated],
    size && ['Download size', `${size} MB`],
    ['Requires', 'Android 8.0 or newer'],
    ['Price', 'Free'],
    ['Ads', 'None'],
    ['Languages', 'English, Filipino'],
    ['Category', 'Entertainment'],
  ].filter(Boolean);

  return (
    <main id="top" className="min-h-screen">
      <header className="sticky top-0 z-30 border-b bg-black/90 backdrop-blur">
        <div className="mx-auto flex h-14 max-w-5xl items-center gap-3 px-4 sm:px-6">
          <a href="#top" className="mr-auto flex items-center gap-2 text-lg font-extrabold tracking-tight">
            <Cat className="size-8 text-primary" />
            Kiro
          </a>
          {pinned ? (
            <InstallButton ready={ready} onClick={onDownload} size="sm" />
          ) : (
            <>
              <Button asChild variant="ghost" size="sm"><a href="#about">About</a></Button>
              <Button asChild variant="ghost" size="sm"><a href="#install">Help</a></Button>
            </>
          )}
        </div>
      </header>

      <div className="relative mx-auto h-36 max-w-5xl overflow-hidden sm:mt-4 sm:h-52 sm:rounded-lg">
        <PosterWall />
      </div>

      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="relative -mt-10 flex items-end gap-4">
          <div className="grid size-24 shrink-0 place-items-center rounded-[22px] bg-primary shadow-xl sm:size-32 sm:rounded-[28px]">
            <Cat className="w-3/4 text-white" />
          </div>
          <div className="min-w-0 pb-1">
            <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">Kiro</h1>
            <p className="text-sm font-bold text-primary">Your anime, all in one place</p>
          </div>
        </div>

        <ul className="no-scrollbar -mx-4 mt-5 flex overflow-x-auto px-4 sm:mx-0 sm:px-0">
          {stats.map((stat) => (
            <li key={stat.label} className="flex min-w-[84px] flex-1 flex-col items-center border-l px-3 first:border-l-0 sm:flex-none sm:px-8">
              <b className="whitespace-nowrap text-sm">{stat.value}</b>
              <span className="whitespace-nowrap text-xs text-muted-foreground">{stat.label}</span>
            </li>
          ))}
        </ul>

        <div ref={install} className="mt-5 flex gap-3 sm:max-w-sm">
          <InstallButton ready={ready} onClick={onDownload} className="flex-1" />
          <ShareButton />
        </div>
        <p className="mt-2 text-xs text-muted-foreground">APK for Android phones and tablets.</p>

        <div className="mt-8 lg:grid lg:grid-cols-[minmax(0,1fr)_300px] lg:gap-10">
          <div className="min-w-0">
            <Section id="screens" title="Preview">
              <Screenshots />
            </Section>

            <Section id="about" title="About this app">
              <p className="text-sm leading-relaxed text-muted-foreground">
                Find a show, press play, and pick up exactly where you stopped. Kiro has sub and dub, offline
                downloads, a weekly schedule, watch parties with friends and a yearly Wrapped of what you watched.
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {['Anime', 'Sub & dub', 'Offline', 'Watch party', 'Free'].map((tag) => (
                  <Badge key={tag} variant="outline" className="rounded-full px-3 py-1">{tag}</Badge>
                ))}
              </div>
            </Section>

            {notes.length > 0 && (
              <Section id="new" title="What’s new">
                {version && <p className="mb-3 text-xs text-muted-foreground">Version {version}{updated ? ` · ${updated}` : ''}</p>}
                <ul className="list-disc space-y-2 pl-5 text-sm leading-relaxed text-muted-foreground marker:text-primary">
                  {notes.map((note) => <li key={note}>{note}</li>)}
                </ul>
              </Section>
            )}

            <Section id="features" title="Features">
              <Tabs defaultValue="watch">
                <TabsList className="justify-between sm:justify-start sm:gap-8">
                  {FEATURES.map((group) => (
                    <TabsTrigger key={group.id} value={group.id}>{group.label}</TabsTrigger>
                  ))}
                </TabsList>
                {FEATURES.map((group) => (
                  <TabsContent key={group.id} value={group.id} className="mt-4">
                    <ul className="grid gap-x-6 gap-y-5 sm:grid-cols-2">
                      {group.items.map(({ icon: Icon, title, text }) => (
                        <li key={title} className="flex gap-3">
                          <span className="grid size-10 shrink-0 place-items-center rounded-full bg-secondary">
                            <Icon className="size-5 text-primary" />
                          </span>
                          <div>
                            <h3 className="text-sm font-bold">{title}</h3>
                            <p className="text-sm leading-relaxed text-muted-foreground">{text}</p>
                          </div>
                        </li>
                      ))}
                    </ul>
                  </TabsContent>
                ))}
              </Tabs>
            </Section>

            <Section id="install" title="How to install">
              <ol className="space-y-4">
                {STEPS.map((step, i) => (
                  <li key={step.title} className="flex gap-3">
                    <Badge className="size-7 shrink-0 justify-center rounded-full text-sm">{i + 1}</Badge>
                    <div>
                      <h3 className="text-sm font-bold">{step.title}</h3>
                      <p className="text-sm leading-relaxed text-muted-foreground">{step.text}</p>
                    </div>
                  </li>
                ))}
              </ol>
              <Accordion type="single" collapsible className="mt-6 border-t">
                {QUESTIONS.map((item) => (
                  <AccordionItem key={item.q} value={item.q}>
                    <AccordionTrigger className="text-sm">{item.q}</AccordionTrigger>
                    <AccordionContent>{item.a}</AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </Section>
          </div>

          <aside className="border-t py-8 lg:border-t-0">
            <Card className="lg:sticky lg:top-20">
              <CardHeader>
                <CardTitle>App info</CardTitle>
              </CardHeader>
              <CardContent>
                <dl className="divide-y text-sm">
                  {info.map(([name, value]) => (
                    <div key={name} className="flex justify-between gap-4 py-2.5">
                      <dt className="text-muted-foreground">{name}</dt>
                      <dd className="text-right font-medium">{value}</dd>
                    </div>
                  ))}
                </dl>
              </CardContent>
            </Card>
          </aside>
        </div>
      </div>

      <footer className="border-t">
        <p className="mx-auto max-w-5xl px-4 py-8 text-xs leading-relaxed text-muted-foreground sm:px-6">
          Kiro does not host any video. Anime information comes from AniList and TMDB. This product uses
          the TMDB API but is not endorsed or certified by TMDB. Kiro is not affiliated with any studio or
          streaming service.
        </p>
      </footer>
    </main>
  );
}
