---
sidebar_position: 4
title: Settings
description: Switch Fallout Gunpack parts off and change the damage of each gun.
---

# Settings

All settings are in one file, `config/tacz_fallout-startup.toml`. The file appears after the first start.
Changes take effect after a restart.

On NeoForge, the same settings also show in a menu in the game.

## Settings menu

With [Dungeon Config](https://www.curseforge.com/minecraft/mc-mods/dungeonconfig) installed (it also comes inside
[Almanac](https://modrinth.com/mod/almanac)), the settings can be changed in the game on NeoForge 1.21.1 and 26.3.

Title screen > **Dungeon Configs** > **Fallout Gunpack**. There are three tabs: General, Recipes and Damage. Every
option shows its description in English or German, as your game is set.

Neither mod is required. Without them, edit the file with a text editor. On Forge and Fabric, the file is the
way to change settings.

## All settings

| Setting | Default | What it does |
|---|---|---|
| `general.enabled` | `true` | Load the gun pack. `false` removes the pack from the `tacz` folder. |
| `general.attachments` | `true` | Allow TaCZ attachments on the guns that have slots. `false` leaves the attachment lists out. |
| `recipes.guns` | `true` | Offer the gun recipes. |
| `recipes.ammo` | `true` | Offer the ammo recipes. |
| `recipes.scope` | `true` | Offer the scope recipe. |
| `damage.multiplier` | `1.0` | Multiplies the damage of every Fallout gun (0 to 10). |
| `damage.<gun>` | the gun's own value | Close-range damage per shot of one gun, as the gun tooltip shows it (0 to 1000). |

Invalid values fall back to their default. Melee damage is not changed.

## Change gun damage

1. Open the settings: the **Dungeon Configs** menu on NeoForge, or the file.
2. Under **Damage**, set the close-range damage of a gun, for example the 10mm Pistol from `11` to `20`. Or raise
   `multiplier` to make every Fallout gun stronger: `2.0` doubles all of them.
3. Restart the game. The gun tooltip shows the new value.

The value you set is the close-range damage. All other damage of that gun (damage at distance, explosions) changes
by the same share. A multiplier applies on top of the per-gun values.

If you used an older value in the menu and the tooltip does not match, press **Reset** in the menu once.

## Attachments

With `general.attachments` on, TaCZ sights, scopes, muzzles, magazines and stocks fit these guns:

| Gun | Fits |
|---|---|
| 10mm Pistol | Pistol sights, pistol muzzles, light extended magazines |
| Assault Rifle | Scopes, sights, muzzles, extended magazines, stocks |
| Laser Pistol | Pistol sights |
| Laser Rifle | Scopes, sights |
| Gauss Rifle | Scopes, sights |

The X26 Taser, DZJ-08 Rocket Launcher and QLZ87 Grenade Launcher have no attachment slots. Open the refit screen
of a held gun with the default key **Z**.
