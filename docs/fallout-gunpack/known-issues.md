---
sidebar_position: 5
title: Known issues
description: Known problems with Fallout Gunpack and TaCZ, and what to do about them.
---

# Known issues

## Shooting and aiming do nothing (TaCZ Fabric 1.21.1)

On TaCZ Fabric for Minecraft 1.21.1, shooting and aiming do nothing while they share the left and right mouse
button with break and place. This is a TaCZ problem, not a problem of this pack: the Fallout Gunpack jar has no
input code. Bind shoot and aim to other buttons, such as the side mouse buttons, and they work.

## Settings do not change anything

- Settings apply at the next start. Restart the game after a change.
- The mod rewrites `tacz/fallout_gunpack` at every start. Edits there are lost on purpose.
- On a server, change the server's file, not yours.

## No settings menu

The menu comes from Dungeon Config or Almanac and exists in this mod for NeoForge only. On Forge and Fabric,
edit `config/tacz_fallout-startup.toml`. See [Settings](./settings.md).

## Old jar names

Version 0.2.0 files were named `tacz_fallout-0.2.0+mc<minecraft>-<loader>.jar`. Version 0.2.1 and newer use
`tacz_fallout-<loader>-<minecraft>-<version>.jar`. Versions up to 0.1.2 were for 1.21.1 NeoForge only.

## Report a problem

Open an issue in the [mod's issue tracker](https://github.com/realBritakee/fallout-gunpack/issues) with your
Minecraft version, loader, TaCZ version and the game log. Do not report them to the original developers.
