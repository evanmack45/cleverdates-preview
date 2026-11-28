# Prior art: random-site and curated-link directories (checked Sat Nov 28, 2026, ~3:25 PM CT)

GitHub search (repos: "useless website random", "random website button", "awesome small web", "neal.fun clone")
returned only tiny unlicensed clones (top: dikeorcasocket/random-useless-websites, 1 star, no license).
Nothing worth vendoring. The real prior art is live sites:

- The Useless Web (theuselessweb.com): one "PLEASE" button, opens a random site. No preview, no reason, no browse.
- Cloudhiker (cloudhiker.net): 34k human-picked sites, random jump, categories. Login/register, big and noisy.
- Viralwalk / Bored Hoard / Jumpstick: random walk plus themed collections; accounts for saving and voting.
- Kagi Small Web, Wiby, 1MB Club: lists and search for the small web; text-first, no screenshots.

Decision: build. Small Odd Web beats them by being small and checked: every card is a Shears-PASS site with a
real screenshot and a one-line reason, a random button with a "next odd site" bar that stays on our page,
4-6 plain tags, RSS, no account, no tracking. Static files generated from one data file (data/catalog.json).
