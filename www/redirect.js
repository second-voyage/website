// www.2ndvoyage.com sends everyone on to the same page at 2ndvoyage.com
export default {
  fetch(request) {
    const url = new URL(request.url);
    url.protocol = "https:";
    url.host = "2ndvoyage.com";
    return Response.redirect(url.href, 301);
  },
};
