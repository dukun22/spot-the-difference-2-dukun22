# The Vanishing Postcards — Spot the Difference

[![make.fun · best-spot-the-difference-game-20261216-0400](https://make.fun/badge/best-spot-the-difference-game-20261216-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/dukun22/spot-the-difference-2-dukun22/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/dukun22/spot-the-difference-2-dukun22/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)

Mara paints postcards. Theo prints the copies. Something in the print shop keeps
quietly changing them. Compare the original and the copy side by side and click
every difference before the clock runs out — but careful: wrong clicks cost hearts.

## The twelve postcards

1. **Kyoto Pagoda Dawn** — five-storey pagoda, torii gate, cherry blossom, Mount Fuji
2. **Venice Canal Noon** — gondola, arched bridge, pastel palazzi, laundry lines
3. **Sahara Caravan Dusk** — layered dunes, camel caravan, palm oasis, giant sun
4. **Arctic Aurora Night** — aurora ribbons, igloo, dog sled, crescent moon
5. **Santorini Cliff Morning** — white houses, blue domes, caldera sea, sailboat
6. **Jungle Temple Rain** — stepped pyramid temple, toucan, waterfall, giant leaves
7. **Paris Cafe Evening** — Eiffel Tower, cafe awning, bicycle, street lamps
8. **Safari Savanna Gold** — flat-top acacia, giraffe, elephant, safari jeep
9. **Alpine Village Snow** — chalets, cable car, jagged peaks, snowman
10. **Stormlight Harbour** — striped lighthouse, fishing boat, gulls, cottages
11. **Canyon Balloon Sunset** — red mesas, hot-air balloons, winding river, eagle
12. **Coral Cove Dive** — sea turtle, coral garden, clownfish, diver, treasure chest

**120 differences in total** (10 per postcard) — every one big and readable:
whole-object colour changes, objects appearing or vanishing, count changes and
sign-text changes. No pixel-hunting.

## Features

- Full-frame twin postcards edge to edge with a slim HUD: remaining counter,
  timer, score, hearts, hints, mute and menu
- Every scene a different composition, canvas-painted with layered depth:
  gradient skies, parallax ridges, textured water and ground, drop shadows,
  outlines, rim light and glow — no image assets, no network requests
- Title screen with a fanned postcard wall; level select with twelve live
  mini-postcard previews, stars and locks
- Story dialogue between Mara and Theo before every postcard, plus an ending
- 5 hearts, 4-minute timer, 3 gold-ring hints per postcard, combo scoring,
  score popups, shake + red-X feedback, glowing ring + check markers on both panels
- Pause, win (1–3 stars), lose and campaign-complete screens; saved progress
  and stars in localStorage; keyboard: H hint, Esc menu, Enter confirm, M mute
- Synthesized WebAudio chimes, thuds, fanfares and a gentle music-box loop

## How to play

Click or tap a difference on **either** postcard. A correct spot rings it in
green on both panels and scores 100+ points (chain finds quickly for combo
bonuses). A wrong click costs one of your 5 hearts. Stuck? The gold HINT
button rings one remaining difference (3 per postcard). Finish with time and
hearts to spare for bonus points and up to 3 stars per postcard; progress and
stars are saved between visits. Keys: **H** hint, **Esc** pause/menu,
**Enter** confirm, **M** mute.

## Run it

```sh
node serve.ts        # then open http://localhost:8080
```

Screenshots are deterministic states of the game's own code: `?shot=1` (Kyoto
cover, 4 found), `?shot=2` (Sahara, 5 found), `?shot=3` (postcard-wall level
select), `?shot=4` (Arctic night, 6 found, hint ring showing).

## Hand it in

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

This copies `game/` and `screenshots/` to the output directory and writes
`dossier.json` with the vendored make.fun library.
