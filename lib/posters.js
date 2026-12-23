// The banner's posters: the same artwork the app's sign-in wall uses (textless art with the title
// logo), from Kiro's public catalog. The key is the publishable one that ships inside the app.
const URL = 'https://zfbkthxyvpqyckredjbo.supabase.co/rest/v1/catalog';
const KEY = 'sb_publishable_x8ijQVNksToPhSpIKrfxng_0uOPONFS';

const smaller = (address, width) => address.replace(/\/t\/p\/[^/]+\//, `/t/p/${width}/`);

export async function getPosters() {
  const query = new URLSearchParams({
    select: 'textless_card_url,logo_url',
    genres: 'not.ov.{Ecchi,Hentai}',
    textless_card_url: 'neq.',
    logo_url: 'neq.',
    order: 'popularity.desc',
    limit: '42',
  });
  try {
    const res = await fetch(`${URL}?${query}`, { headers: { apikey: KEY }, next: { revalidate: 86400 } });
    if (!res.ok) return [];
    return (await res.json()).map((row) => ({
      art: smaller(row.textless_card_url, 'w342'),
      logo: smaller(row.logo_url, 'w300'),
    }));
  } catch (e) {
    return [];
  }
}
