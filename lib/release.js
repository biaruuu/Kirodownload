// The newest Kiro release, read on the server and cached for 10 minutes.
// `url` must stay on the server: anything handed to a browser component ends up in the page source.
//
// GitHub's API only allows a few anonymous calls an hour per address, and hosts like Vercel share
// addresses, so it often refuses. The ordinary web pages have no such small limit and are the backup.
const REPOS = ['biaruuu/Kirodownload', 'biaruuu/KiroApp'];
const CHANGELOG = 'https://raw.githubusercontent.com/biaruuu/KiroApp/main/CHANGELOG.md';
const CACHE = { next: { revalidate: 600 } };

// Bullet points without test remarks and anything that mentions the code or the admin side.
function whatsNew(text) {
  return String(text || '')
    .split('\n')
    .filter((line) => line.startsWith('- '))
    .map((line) => line.slice(2).trim())
    .filter((line) => !/test build|admin|github|https?:|`/i.test(line))
    .slice(0, 8);
}

const megabytes = (bytes) => (bytes > 0 ? Math.round(bytes / 1048576) : null);

async function fromApi(repo) {
  const headers = { Accept: 'application/vnd.github+json', 'User-Agent': 'kiro-download-site' };
  const res = await fetch(`https://api.github.com/repos/${repo}/releases/latest`, { headers, ...CACHE });
  if (!res.ok) return null;
  const json = await res.json();
  const apk = (json.assets || []).find((a) => /\.apk$/i.test(a.name));
  if (!apk) return null;
  return {
    version: String(json.tag_name || '').replace(/^v/i, '') || null,
    url: apk.browser_download_url,
    size: megabytes(apk.size),
    date: json.published_at || null,
    notes: whatsNew(json.body),
  };
}

// /releases/latest answers with a redirect to the tag, and the APK is always named after the version.
async function fromWeb(repo) {
  const latest = await fetch(`https://github.com/${repo}/releases/latest`, { redirect: 'manual', ...CACHE });
  const tag = (latest.headers.get('location') || '').match(/\/releases\/tag\/(v[0-9][0-9.]*)$/)?.[1];
  if (!tag) return null;
  const version = tag.slice(1);
  const url = `https://github.com/${repo}/releases/download/${tag}/Kiro-${version}.apk`;
  const file = await fetch(url, { method: 'HEAD', ...CACHE });
  if (!file.ok) return null;
  const changelog = await fetch(CHANGELOG, CACHE).then((r) => (r.ok ? r.text() : '')).catch(() => '');
  const section = changelog.split(`## [${version}]`)[1]?.split('\n## [')[0];
  const modified = file.headers.get('last-modified');
  return {
    version,
    url,
    size: megabytes(Number(file.headers.get('content-length'))),
    date: modified ? new Date(modified).toISOString() : null,
    notes: whatsNew(section),
  };
}

export async function getRelease() {
  for (const read of [fromApi, fromWeb]) {
    for (const repo of REPOS) {
      try {
        const release = await read(repo);
        if (release) return release;
      } catch (e) {
        // try the next way
      }
    }
  }
  return { version: null, url: null, size: null, date: null, notes: [] };
}
