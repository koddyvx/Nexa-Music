# Nexa Music v3.0.0

## What's New

### New Commands
- **`/search`** - Search for tracks and pick one interactively before queuing. Shows up to 5 results with button selectors and a 30-second timeout.
- **`/bassboost`** - Toggle bass boost presets (Off, Low, Medium, High, Max) on playback.
- **`/speed`** - Change playback speed from 0.5x to 2.0x.
- **`/grab`** - Save the currently playing track info to your DMs with thumbnail, artist, duration, and requester.

### Bug Fixes
- Removed duplicate `nodeError` handler that caused double log entries on every node error.
- Fixed `prefixAdapter` `getUser()` method - it now properly resolves user mentions (`<@id>`), usernames, and display names instead of always returning `null`.
- Fixed `as never` type casts in `trackStart` and `prefixAdapter` - replaced with proper type assertions.
- Fixed the `about` command to use `client.riffy.nodes` directly instead of accessing the undocumented `nodeMap` internal property.
- Cleaned up the `node` command to use the stable `client.riffy.nodes` API.
- Removed unused `pretty-ms` dependency.

### Improvements
- **Configuration via environment variables** - Lavalink node settings (`NODE_HOST`, `NODE_PORT`, `NODE_PASSWORD`, `NODE_SECURE`, `NODE_NAME`), bot settings (`CLIENT_ID`, `PREFIX`, `EMBED_COLOR`, `SEARCH_ENGINE`, `GENIUS_TOKEN`, `DEVELOPER_IDS`) are now configurable through `.env` instead of hardcoded in source.
- **Improved queue display** - `/queue` now shows track durations, total queue duration, requester names, and handles large queues with pagination info.
- **Updated presence** - Bot now shows "Nexa Music v3 | /help" in its status.
- **Updated startup banner** - New v3 console banner.

### Internal Changes
- Pinned `discord.js` to `14.21.0` for stable type compatibility.
- Version bumped to `3.0.0` in `package.json`.
- All TypeScript type errors resolved (`npx tsc --noEmit` passes cleanly).

## Migration from v2
1. Add new environment variables to your `.env` file (see `.env.example` for the full list).
2. The old hardcoded config values are used as defaults if env vars are not set, so existing deployments will work without changes.
3. Rebuild and restart the bot.

## Support
- Discord: https://discord.gg/fbu64BmPFD
