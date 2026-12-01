---
sidebar_position: 7
title: Homes
description: /home, /sethome, a homes menu and limits per rank.
---

# Homes

Module `homes`. Its menu needs the [menus](./menus.md) module, prices need the [economy](./economy.md)
module. Settings files: `homes.toml`, `menus/homes.json`.

## Commands

| Command | What it does | Permission | Default |
|---|---|---|---|
| `/home [name]` | Teleport to one of your homes; without a name to `home`, or to your only one | `brita.homes.use` | everyone |
| `/homes` | Open your homes menu (without the menus module: a clickable list in chat) | `brita.homes.use` | everyone |
| `/sethome [name]` | Set a home where you stand (`home` without a name), or move it there | `brita.homes.set` | everyone |
| `/delhome <name>` | Delete one of your homes | `brita.homes.set` | everyone |

Homes are saved per player in `britaessentials-homes.json` in the world folder. Names follow the
[warp rules](./warps.md#commands).

## Settings

| Setting | What it does | Default |
|---|---|---|
| `enabled` | Switches the home commands on or off | `true` |
| `maxHomes` | How many homes a player may have; `-1`: no limit | `3` |
| `defaultName` | The home `/sethome` and `/home` use without a name | `home` |
| `menu` | The menu file `/homes` opens; empty: a clickable list in chat | `homes` |
| `waitSeconds`, `cooldownSeconds` | Seconds to stand still before the teleport, and before the next one | `0` |

## Limits per rank

A rank gets its own limit with the LuckPerms meta `brita-max-homes` (`-1`: no limit):

```
/lp group vip meta set brita-max-homes 10
```

Moving an existing home always works. A player above a lowered limit keeps their homes but cannot add new
ones.

## Menu

`menus/homes.json` lists the player's own homes: a click teleports, shift + right click deletes. It is a normal
[menu file](../menu-files.md); in names and lore a home has `{name}`, `{world}`, `{x}`, `{y}`, `{z}` and
`{price}`.

## Prices

In `economy.json` under `costs`: `"home"` is paid on arrival, `"sethome"` when a new home is set (moving is
free).
