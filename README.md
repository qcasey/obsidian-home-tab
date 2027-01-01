# Home tab

An [Obsidian](https://obsidian.md/) plugin that replaces empty new tabs with a minimal start page: a title, a search field that opens the quick switcher, and two lists of recent files and bookmarks.

This is a personal fork of [Moyf/home-tab-plus](https://github.com/Moyf/home-tab-plus), itself a continuation of [olrenso/obsidian-home-tab](https://github.com/olrenso/obsidian-home-tab). It has diverged from both and does not track them.

## What it does

- **New tab page.** Every empty tab becomes a Home tab. This can be turned off, and a Home tab can be opened from the command palette with `Home tab: Open new Home tab` or `Home tab: Replace current tab`.
- **Search.** Selecting the search field, or switching to a Home tab, opens Obsidian's quick switcher. Opening it automatically can be turned off in settings. [Quick Switcher++](https://github.com/darlal/obsidian-switcher-plus) is used instead when it is installed.
- **Quick actions.** A row of round icon buttons above the search field, each running a command you pick in settings. The icon defaults to the command's own and can be changed.
- **Recent files.** The list comes from Obsidian's own record of recently opened files.
- **Bookmarks.** Bookmarked files are listed when the Bookmarks core plugin is enabled. The item menu can remove a bookmark.
- **Tabs overview (mobile).** An optional card grid of open tabs with a zoom animation, opened with the `Home tab: Open tabs overview` command.
- **Appearance.** The logo, title, font, size, weight and colors can be changed in settings.

## Embedding in a note

A `search-bar` code block renders the Home tab inside a note. Each option goes on its own line:

````text
```search-bar
only search bar
show recent files
show bookmarked files
show quick actions
```
````

- `only search bar` hides the logo and title.
- `show recent files` and `show bookmarked files` add the two lists.
- `show quick actions` adds the quick actions row.

## Installing

Install with [BRAT](https://github.com/TfTHacker/obsidian42-brat) using `qcasey/obsidian-home-tab`.

The plugin id is `home-tab`, the same as the original community plugin, so the two cannot be installed side by side.

## Development

```sh
npm install
npm run build        # type-check and bundle to main.js, copy styles to dist/
npm run build:local  # build and copy into the vault named by VAULT_PATH in .env
```

To release, run `npm version <x.y.z>` and push the tag. The workflow builds the plugin and publishes a GitHub release.

## Known issues

The plugin may conflict with other plugins that replace new tabs with their own view.
