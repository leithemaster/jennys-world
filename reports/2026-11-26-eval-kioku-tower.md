# Evaluation: Kioku Tower (2026-11-26)

## 1. Verdict: PIVOT (sellable, but not as it is now)
The mechanic is proven sellable: Replicat does the same loop at $9.99 with 99% positive reviews (Steam, Nov 2026). But today Kioku Tower is a personal gift game. It has family members and pets in it, music whose license isn't confirmed, and a difficulty curve the casual bot barely clears. Fix those three and it moves into GO range.

## 2. Core loop
Flip two face-down cards (1 energy) → a match plays that card (attack/block/heal/status) → combos and remembered positions pay off → beat the enemy before its intent kills you → climb 3 floors; a loss ends the run.

## 3. Scorecard (game as it is now)
| Criterion | Score | Reason |
|---|---|---|
| Simplicity | 4 | Already built: about 7.6k lines, 2D SVG, no backend. Shipping on Steam still needs a desktop wrapper, a store page and achievements. |
| Content cost | 3 | 55+ cards and 40+ charms are hand-designed, but `tools/sim.mjs` automates balance checks (a real edge over the comps). |
| Virality | 3 | A muted flip → match → hit clip reads clearly, and K.O. slow-mo helps. Still, it looks ordinary next to Replicat's cat-meme hook, which is its most-praised feature (77 mentions, VaporLens, Nov 2025). |
| Monetization | 3 | Premium PC game. There's a clear price anchor at $9.99 (Replicat and Pairs & Perils, Steam, Nov 2026) and room for DLC character/outfit packs. No ad model on PC. |
| Competition gap | 3 | Only about 3 direct competitors. Replicat is strong (222 reviews, 99% positive). Pairs & Perils is weaker (75%), with complaints about a short memorize window and a redundant battle layer (ThatVideoGameBlog, Feb 2025). |
| Trend timing | 3 | Roguelike deckbuilder releases are up 93% year on year, and 316 shipped in 2026 by September (SteamPageAnalyzer, Sep 2026). The genre is crowded. The memory-match subgenre is early, but one title already leads it. |
| Creator fit | 4 | Plays to your strengths: programming, sim-driven balance, original SVG art. Marketing reach is unknown. |
| **Total** | **23 / 35** | PIVOT range (18–23), no score of 1 |

- **Distance to shippable MVP:** about 30–45 days (**estimate**): public re-theme, a Steamworks build, a store page and a demo.
- **Reusable parts:** nearly everything. Battle engine, loot decks, map generator, sim, UI kit, chibi art system, catalog.

## 4. Comparables
| Title | Publisher | Launch | Standing | Model | Top complaints |
|---|---|---|---|---|---|
| Replicat | Brainoid Games / Erabit | Nov 18, 2025 | Very Positive, 99% of 222; mobile release planned | Premium $9.99 + demo | Memory load too intense (27 mentions), deck-compression limits and starter deck (16), UI/QoL (8), grindy late unlocks (7) (VaporLens, Nov 2025) |
| Pairs & Perils | Little Horror Studios / Rogue Duck | Jan 20, 2025 | Mostly Positive, 75% of 138 | Premium $9.99 | No story or goal, short memorize window, battle layer feels redundant, "forgettable" (ThatVideoGameBlog, Feb 2025) |
| Memoria Arcana | not verified | not verified | Positive, about 24 reviews | not verified | Pairs plus poker hands; sample too small |
| Slay the Spire 2 (genre ceiling) | Mega Crit | 2026 | 3M copies in its first week (reported, 2026) | Premium | Shows the genre's top, not a direct comparable |

## 5. Gaps to exploit
1. **Memory overload** is Replicat's #1 complaint. Kioku already answers it: unmatched cards stay put between turns, boards start with free reveals, and there's a whole Memory card style. Lead your marketing with that ("a memory roguelike that rewards memory without punishing it").
2. **No story or reason** is Pairs & Perils' main complaint. The Net Café Tower, Mina, guardians and bosses with their own themes give you a world they don't have.
3. **Build variety:** 7 play styles plus hybrids, and loot decks that make the RNG feel controllable. Neither comp markets anything like this.

## 6. Pivot: one public edition, separate from Jenny's
Keep `main` as Jenny's game. Make a public edition that:
- Swaps out real family, pets and in-jokes (Haru/Issei/Hana/Kaiba, Toni-as-husband, the Sushi Palace) for original guardians with the same roles.
- Uses music you hold a commercial license for (the current track's source isn't documented in the repo).
- Lowers early difficulty: the casual bot beats boss 1 in 14% of runs and wins 2% of runs (`tools/sim.mjs 100`). Replicat's top complaint is difficulty, so don't repeat it.

Re-scored after the pivot: Virality 3 → 4 (a clip that shows off one signature twist), Competition gap stays 3 → **24/35, GO**, as long as the demo test below passes.

## 7. Kill switch (hand off to `tracking-game-metrics`)
- Steam page plus a free demo (Next Fest is the usual stage). Track wishlists, demo median playtime and demo-to-wishlist conversion.
- Thresholds: **not verified**. Pull current wishlist-to-sales benchmarks from a live source before you set them. Rule: if the demo can't hold players and wishlists stall far below the comps' review counts × typical review ratio, kill or rework the twist before you spend more weeks.

## 8. Assumptions and unknowns
- No `game-trend-profile.md` exists yet. Assumed: solo dev, ~$0 to $200 budget, PC/Steam first (your stated priority), part-time.
- License for "Her Shiba Are Her Knights" is unknown. That's a **hard gate** until it's resolved.
- Nyx is "inspired by" a well-known character. She must stay clearly original.
- Steam fees and revenue share weren't looked up here. Check the current Steamworks terms.
- Review data is from third-party snapshots. Replicat's numbers may have moved.
