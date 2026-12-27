D(
  "ktha.is",
  REG_NONE,
  DnsProvider(DNS_CLOUDFLAREAPI),
  DefaultTTL(7200),

  // Every name here is kortslutning, our URL shortener
  // https://github.com/kthaisociety/kortslutning

  // web, short-link domain
  HOST_SYNAPSE("@"),
  HOST_SYNAPSE("www"),
  HOST_SYNAPSE("staging"),
  HOST_SYNAPSE("www.staging"),

  // app
  // NOTE: ktha.is is for short links.
  HOST_SYNAPSE("app"),
  HOST_SYNAPSE("app-staging"),

  LE_CAA,
  END,
);
