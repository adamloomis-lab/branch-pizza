// GET /api/ordering -> { online: boolean | null }
// Asks the shop's register whether online ordering is switched on. Public data,
// no keys. Cached at the CDN for five minutes; null means "couldn't tell", and the
// site then shows both the online link and the phone number.
const FEED = 'https://online.hrpos.heartland.us/initial_data'
const BODY = JSON.stringify({
  domain: 'branchpizzasunbury.mobilebytes.com',
  orderMethod: 0,
  orderType: 0,
  locationId: 0,
})

const answer = (online: boolean | null, seconds: number) =>
  new Response(JSON.stringify({ online }), {
    headers: {
      'content-type': 'application/json',
      'cache-control': 'public, max-age=60',
      'netlify-cdn-cache-control': `public, durable, s-maxage=${seconds}, stale-while-revalidate=600`,
    },
  })

export default async (): Promise<Response> => {
  try {
    const res = await fetch(FEED, {
      method: 'POST',
      headers: { 'content-type': 'application/json', accept: 'application/json', 'x-locale': 'en' },
      body: BODY,
      signal: AbortSignal.timeout(8000),
    })
    if (!res.ok) return answer(null, 60)
    const data = (await res.json()) as {
      payload?: { setup?: { setup?: { online?: { Enabled?: string } } } }
    }
    const flag = data.payload?.setup?.setup?.online?.Enabled
    return flag === undefined ? answer(null, 60) : answer(String(flag) === '1', 300)
  } catch {
    return answer(null, 60)
  }
}
