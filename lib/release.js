// The newest Kiro release, read on the server and cached for 10 minutes by Next.js.
// `url` must stay on the server: anything handed to a browser component ends up in the page source.
const REPOS = ['biaruuu/Kirodownload', 'biaruuu/KiroApp'];

export async function getRelease() {
  const fallback = { version: null, url: null, size: null };
  try {
    let json = null;
    for (const repo of REPOS) {
      const res = await fetch(`https://api.github.com/repos/${repo}/releases/latest`, {
        headers: { Accept: 'application/vnd.github+json', 'User-Agent': 'kiro-download-site' },
        next: { revalidate: 600 },
      });
      if (res.ok) {
        json = await res.json();
        break;
      }
    }
    if (!json) return fallback;
    const apk = (json.assets || []).find((a) => /\.apk$/i.test(a.name));
    return {
      version: String(json.tag_name || '').replace(/^v/i, '') || null,
      url: apk ? apk.browser_download_url : null,
      size: apk ? Math.round(apk.size / 1048576) : null,
    };
  } catch (e) {
    return fallback;
  }
}
