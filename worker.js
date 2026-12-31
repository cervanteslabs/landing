export default {
  fetch(request, env) {
    const url = new URL(request.url)
    if (url.protocol === 'http:' || url.hostname === 'www.cervanteslabs.com' || url.hostname.endsWith('.workers.dev')) {
      url.protocol = 'https:'
      url.hostname = 'cervanteslabs.com'
      return Response.redirect(url.href, 301)
    }
    return env.ASSETS.fetch(request)
  },
}
