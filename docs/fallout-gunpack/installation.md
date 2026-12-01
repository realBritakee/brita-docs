---
sidebar_position: 2
title: Installation
description: Install Fallout Gunpack and the matching TaCZ for your Minecraft version and loader.
---

# Installation

## Requirements

- Minecraft and a loader from the [version table](./index.md#supported-versions).
- The matching [TaCZ](https://www.curseforge.com/minecraft/mc-mods/timeless-and-classics-zero) from the same table.
  On Minecraft 26.3 and on Fabric, that is TaCZ Reforged (Fabric).
- Nothing else. Dungeon Config and Almanac are optional (see [Settings](./settings.md#settings-menu)).

## Install

1. Close the game.
2. Download the Fallout Gunpack jar for your Minecraft version and loader.
3. Put the jar into your `mods` folder. Not into the TaCZ gun pack folder.
4. Install the matching TaCZ the same way.
5. Start the game. The guns show up in TaCZ.

Quilt players use the Fabric jar.

## What the mod does at start

At every start the mod keeps its own copy of the gun pack up to date in `<game folder>/tacz/fallout_gunpack`.
Every TaCZ version reads gun packs from there.

:::warning
Do not edit files in `tacz/fallout_gunpack`. They are rewritten at the next start. Use the
[settings](./settings.md) instead.
:::

## Servers

Put the jar and TaCZ into the server's `mods` folder. TaCZ sends gun data from the server to the players.
Change settings in the server's file. Whether the server's damage values reach every player in every version is
not tested yet.

## Remove it

Delete the jar from `mods`. To remove the pack's files as well, delete the folder `tacz/fallout_gunpack`.
Or set `general.enabled` to `false` and start once: the mod removes only its own folder.
