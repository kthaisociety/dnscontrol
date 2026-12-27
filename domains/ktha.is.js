D(
  "ktha.is",
  REG_NONE,
  DnsProvider(DNS_CLOUDFLAREAPI),
  DefaultTTL(7200),

  // web, short-link domain
  HOST_SYNAPSE("@"),
  HOST_SYNAPSE("www"),

  // app
  // NOTE: ktha.is is for short links.
  HOST_SYNAPSE("app"),

  // kortslutning, this zone's URL shortener: its staging dashboard and short links
  // https://github.com/kthaisociety/kortslutning
  HOST_SYNAPSE("app-staging"),
  HOST_SYNAPSE("staging"),
  HOST_SYNAPSE("www.staging"),

  LE_CAA,
  END,
);
