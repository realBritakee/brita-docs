---
sidebar_position: 6
title: Settings screen
description: Change the settings in a menu in the game with Dungeon Config or Almanac.
---

# Settings screen

With [Dungeon Config](https://www.curseforge.com/minecraft/mc-mods/dungeonconfig) installed (it also comes
inside Almanac by the same author), every setting of Brita Essentials can be
changed in a menu in the game. Without it, nothing changes: the settings stay in the `.toml` files.

## Open it

Title screen > **Dungeon Config** > **Brita Essentials**. Each settings file is a tab (General, Chat, Spawn,
Homes and so on), plus a **Modules** tab with a switch for each module. Every option shows its description in
English or German, as your game is set.

## What you can change where

| Where you play | What the screen does |
| --- | --- |
| Singleplayer, or a world you opened to LAN | You change the values. **Save** writes them into the `.toml` files and they apply at once, as after `/brita reload`. |
| Someone else's server, or a LAN world you joined | You see the server's values, locked. Owners change them in the files and run `/brita reload`. |

Module switches are written into `modules.toml` and take effect after a restart, like a change in the file.

Menus, language texts, `worth.json`, `economy.json` and `commands.json` stay files: the screen has no editor for
them.

## Files

The `.toml` files in `config/britaessentials/` stay the source of every setting. Dungeon Config also keeps
its own copy in `config/britaessentials/dungeonconfig-copy.json5`; when the two differ, the `.toml` files win.
You can delete the copy at any time.

Made for Dungeon Config 1.26.11. If a later version changes how other mods add their settings, Brita Essentials
writes one line in the log and keeps working without the screen.
