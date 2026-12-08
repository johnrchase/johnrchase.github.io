# Total Teacher Toolkit 2.2

A browser-based classroom toolkit with Groups & Tools, Seating Chart, and an independent Room Designer. Open `index.html` or serve this folder as a static site. Keep its JavaScript, CSS, artwork, question bank, and backgrounds together.

The canonical folder is `total-teacher-toolkit/`. The old `class-team-generator/` entry points redirect here, preserving query strings and fragments. Browser storage keys and JSON format identifiers retain their legacy names so existing saved data remains compatible. Downloads use the new app name.

## Groups & Tools

Choose a saved class or use New class, Rename, Save, and Delete. Edit names accepts one student per line, including First Last or Last, First. Shared First/Last/First L/Both controls determine displayed names. Right-click a student in Groups or Seating Chart to edit their first and last name throughout the current class, including saved charts, rules, score banks, and seat locks. Other classes are unchanged.

Randomize groups, set group count or target size, generate themed names, and choose member labels. The adjacent gear chooses eligible symbols. Jigsaw gathers matching labels across groups; Un-jigsaw restores the original groups. Group colors follow the group when reordered, including Undo/Redo and saved classes. Drag to reorder groups or members, or temporarily remove and restore students/groups. Grouping rules support together/apart preferences.

Display presents groups and optional Activity Instructions. Export includes share links, text, JSON backups, and Export Groups Image. The image dialog controls columns, spacing, fonts, title, colors, borders, member labels, instructions, highlights, and an optional neutral Removed box. Copy PNG, download PNG/JPG, or print the generated image. Show tools hides or reveals the desktop tools dock.

YouTube and Spotify playlists are optional sidebar/mobile/pop-out tools, off by default under Toolkit settings > Tools. Paste a YouTube video/playlist or public Spotify playlist link and click Load; providers are never contacted before Load and players do not automatically reload. Unload, collapse, hide, or workspace changes stop playback. YouTube requires the website or a localhost preview (local file URLs cannot supply its required site identity). The embed sends the actual web origin and preserves the origin referrer. YouTube uses youtube-nocookie.com with autoplay off and rel=0 (same-channel recommendations, not no recommendations); ads may appear. Spotify handles sign-in and may limit playback to previews. Embedded players use their own volume controls.

## Room Designer

Room designs contain furniture and seat properties, independently of classes. Class and roster controls are disabled here. Select saved layouts directly; use Rename, New, Save, Save Copy, and confirmed Delete. Copies receive unique Copy of names. Saved! remains visible until the next edit.

New offers Portrait, Landscape, Square, and Custom layouts, including empty rooms, desk grids, table/desk groups, stadium seating, layered horseshoes, and discussion circles. Configure rows, columns, seats, and forward-facing arrangements.

Use the collapsible Objects/Edit tray to add furniture. Adding keeps Objects open; selection shows properties, while double-click also expands a collapsed tray. Support includes drag/resize/rotate, multi-selection, layers, grouping, table groups, snapping, undo/redo, copy/cut/paste/duplicate, arrow movement, bracket-key rotation, and Space-drag pan. Rotation preserves selection centers. Loaded layouts default to Fit room.

Numbering controls sit beside Room Settings. Choose rows, columns, snakes, or clockwise table numbering; drag a number onto another to swap them. Edit individual seat numbers in object properties. Chairs can be unavailable for student assignment. Office and lounge seating starts unavailable; enable it when needed. Surface colors, finishes, labels, and text formatting depend on the object. The trashcan includes an Empty-to-Overflowing slider.

## Seating Chart

Charts belong to the current class. Save alternatives or Save Copy; changing layouts starts a new working chart and clears stale saved-chart selection. Sync roster updates students from the current class. Drag names onto chairs, swap occupied chairs, or select seats for locks/removal. Empty seats remain chair graphics.

The settings gear controls seat-number display, empty-seat labels, and respect for grouping rules, empty seats, priority seating, and locked seats. These respect options default on. With Respect empty seats on, Randomize preserves occupied chair locations; with it off, Randomize can use spare chairs throughout the room. Fill supports random/first-name/surname ordering from the front. Shuffle within tables retains table membership. Turn off Respect empty seats before filling a completely empty room.

Together/apart rules use table or conceptual table-group boundaries. Impossible constrained fills report a warning; manual moves can violate rules and show a toolbar warning emoji with clickable details. Student Priority checkboxes live in the Students tray. Mark priority seat locations in Room Designer. Disabled respect options temporarily ignore saved preferences.

Teacher/Student view rotates the editor perspective. Display for class fills the screen without settings and includes a view switch. Export provides clipboard PNG, PNG/SVG, Print / Save PDF, and seating JSON backup/import. Public images omit private priority/lock markers; image margins are transparent and the floor stays opaque.

## Tools and mobile

Tools include Random Picker, Countdown timer, Stopwatch, Community Builder, Clock, Team scoring, Ambient music, and three optional daily tools: Joke, Quote, and Interesting fact (disabled by default). Tools can collapse, enlarge, or pop out; pop-outs have tool tabs and responsive controls. Stopwatch decimals can be hidden completely. Community Builder and daily tools have square Previous/Shuffle/Next icon controls. Daily content is centered in a fixed-size frame, including when revealing joke answers; long entries scroll inside it. The facts were audited for surprise and variety, replacing 40 ordinary/repetitive entries while retaining the original 12. Each daily tool includes 100 built-in entries, selection/custom-entry settings, and source credits for quotations and facts; jokes offer a Reveal answer button. The quote collection retains selections from the owner's Evernote Favorite quotes note, including Samuel Johnson, Oscar Wilde, Francis Bacon, Rabindranath Tagore, and John Muir (wording checked against published sources). Tools and Instructions appear first in Toolkit settings. Music, Community, Jokes, Quotes, and Facts also offer synchronized Show this tool checkboxes. Right-click tools for settings, collapse/expand, enlarge/pop-out, or hide; enable hidden tools again in settings. Right-click groups to show/hide scores, rename, shuffle, reorder, distribute members to the other groups, or move the group to Removed. Distribution leaves the source group empty, supports Undo/Redo, and reports grouping-rule conflicts. Student/Removed-entry menus offer absent/restore actions. Shift+F10, arrow keys, and Escape provide keyboard access; text fields retain native menus. Custom entries and selections are saved with Save Settings in browser storage and cookies; Cancel discards drafts. Facts and literary quotations include verification links. Desktop backgrounds and tool visibility/styles are remembered.

Phones get Groups and Tools tabs, readable full-width groups, touch-sized controls, and a single-tool chooser. Desktop version exposes all features, including seating and room design; Mobile version returns to the phone interface.

Groups Undo/Redo beside Jigsaw restores student moves, randomizations, group order and names, removals/restores, sizing, and Jigsaw changes. Ctrl/Cmd+Z undoes; Ctrl/Cmd+Shift+Z or Ctrl/Cmd+Y redoes outside text fields. History is session-only, resets on class/roster changes, and new changes clear redo. A warning emoji at the toolbar edge shows the count on hover and opens rule details.

## Data and validation

The shared **? Help** button opens a searchable guide for the current workspace. Press `?` outside a text field for keyboard shortcuts. The guide covers first use, groups, room design, seating settings, seat numbers, saving, privacy, exports, mobile, and troubleshooting. Dialogs support keyboard focus containment and return; menus support arrow navigation and Escape. Visible focus and reduced-motion preferences are supported.

Save indicators distinguish a named **Saved!** version from **Unsaved changes** in an automatically stored browser draft. Failed storage is reported instead of showing a successful save. Empty workspaces offer an appropriate next step.

In Seating Chart, **Export → Substitute-teacher printout** offers a chart preview, date, Teacher/Student perspective (Teacher view by default), optional alphabetical full-name roster table with four blank attendance/data columns (including unseated students), and optional notes. Print / Save PDF uses the browser print dialog. Notes remain in the dialog only for the current session. The packet excludes private priority preferences, rules, and lock controls.

Working state is stored in this browser, on this origin; it is not cloud synchronization. Export backups before clearing browser data or changing devices. Full JSON backups include teacher-only rosters, rules, locks, preferences, and assignments. Share pictures or class displays with students. Room-only backups omit class rosters and charts. Export menus offer current/all seating charts and current/all room layouts. Current exports contain one item; all seating charts includes saved charts and working drafts across classes. One import action accepts single-item and multi-item files. Unmet priority seating is included in the Seating Chart warning emoji and details.

Run focused engine tests with `node --test seating-engine.test.cjs` from this folder. Browser audits should cover saved-class/room/chart reloads, backups/imports, constraints, empty-chair randomization, exports/print, tool pop-outs, keyboard/touch interactions, and narrow screens. Native clipboard, fullscreen, print dialogs, and physical mobile browsers still need a human smoke test before publishing.

Run `node toolkit-experience.browser.test.cjs` with Playwright available to Node and its Chromium installed. Alternatively, set `TOOLKIT_BROWSER` to a Chrome/Chromium executable. This scoped test starts a temporary local server, uses an isolated browser profile, and checks help search, focus handling, save feedback, empty-room guidance, and substitute print content/options. It does not modify your saved classes.

Version 2.1 is committed. Version 2.2 is the current development version; a published release has not been confirmed. Maintain the concise user-facing entry in `version-history.html`; committing does not publish a release. Bundled artwork credits are in `flag-art-LICENSE.txt`, `recycling-symbol-LICENSE.txt`, and `backgrounds/credits.json`.

The group settings gear has Group names and Member labels tabs. Group-name choices start enabled and can be restricted per theme (at least one must remain); choices are saved with app preferences. The Seating Chart Students tray can sort the full list by First name or Last name without moving students.

## Team scoring

Expand Team scoring in the tool dock, or choose it in the mobile Tools menu. Show scores adds a large upright seven-segment number and minus/plus controls beneath each group name inside its shaded header; the tool controls work whether this is checked or not. Click a group-card score to type a whole number (Enter or click away to save; Escape cancels). Score increment controls the points added or subtracted per step. Hold minus/plus to repeat and accelerate; one hold is one undo step. Choose horses, cars, runners, rockets, or a ranked leaderboard. Race lanes share a compact surface; wide views put names, tracks, and scoring controls on one row. Racers face the pole-mounted checkered finish flag, and scenic views retain readable foreground colors. Leave Winning points blank for an open-ended game, or enter a positive whole-number target for an automatic trophy, standings, and confetti celebration. Sound controls score tones and the winning fanfare. Finish game shows standings manually, including ties. Reset scores asks for confirmation; New game in the celebration starts at zero.

Scores are stored per class and group and are included in roster saves, working drafts, and JSON backups. Group reorder and remove/restore keep the scores attached; group undo/redo also restores score edits. Big mode enlarges the view. A same-origin pop-out synchronizes scoring controls with the open main window. Turning Show scores off hides the card controls without resetting points. Without a winning target, races use a clearly labelled relative scale; negative points remain visible while the race marker stays at the start.

Run `node team-scoring.browser.test.cjs` with Playwright available and optional `TOOLKIT_BROWSER`. The test checks controls, game targets, race/leaderboard styles, celebrations, class persistence/backups, group changes/history, pop-outs, and mobile.

First L in the shared name controls shows first names plus last initials (for example Alex S.) and leaves single-name entries unchanged. This display preference also applies in tools, seating charts, and exported views. Hide seated students defaults on in the Seating Chart Students tray, remembers explicit on/off choices, and filters the list without changing assignments and is remembered. The toolbar warning includes a count and names for any unseated students. Team racers use native SVG artwork colored from the group palette: horse saddles, car/rocket bodies, and runner clothing.

Group-card scores use the bundled upright DSEG7 Classic Bold font by keshikan (v0.46, https://github.com/keshikan/DSEG). Its unmodified WOFF2 and SIL Open Font License are in `fonts/`; no font service is needed at runtime. Leaderboard rows use the corresponding group header colors.

### Audio and ambient music
The top Volume button opens a global slider and an icon-only mute toggle (slider shows zero while muted and restores its previous level on unmute) for app sounds, including pop-outs. Ambient music offers 20 recorded instrumental tracks by Kevin MacLeod, with Play/Pause and visible source/license credits. Tracks stream from the composer on demand (Internet required); playback never starts automatically. Scoring settings sit beneath the standings.

Recorded alternatives: [20-track shortlist with preview, download, and attribution links](music-shortlist.md). These tracks are available in Ambient music; the recordings stream on demand and are not bundled into the repository.

Original groups and jigsaw groups maintain separate scores. Switching back restores scores for groups with identical members, even if member/group order or names change. Changed memberships start at zero when switching modes. Both sets persist in saved classes and backups.

### Personal tool settings
The top gear opens Toolkit settings: Group names, Member labels, Music selection, Community builders, Instructions, and Tools. Music selection lets you reorder tracks by dragging, arrow buttons, or Alt + arrow keys, and omit tracks. Music transport has icon-only Play/Pause, previous/next, and shuffle, plus a Volume button beside Shuffle that opens mute and a slider synchronized with the header and pop-outs. Tracks advance automatically.

Community builders lists every built-in prompt, with search and checkboxes. Add or delete your own questions (up to 50, 500 characters each). Tools enables or removes individual sidebar tools. Music and Community builder gears open the same dialog directly on their settings tabs. Choose Save Settings to persist these personal choices in browser storage and cookies and synchronize them across windows. Cancel or Escape discards the draft. The dialog keeps a fixed footprint with a scrolling panel and persistent footer.

Music includes a draggable timeline, elapsed time, and remaining time. The background color popover also offers the existing image backgrounds and a Color only option. The Weather button beside it offers Off, Snow, Rain, Cloudy, and Sun; effects include fluttering six-armed snowflakes, thicker rain, wispy clouds drifting at varied heights and speeds, and an arcing sun with light clouds, more frequent birds, and butterflies following smooth wander-steering paths. They ignore clicks, honor reduced motion, synchronize with pop-outs, and appear only in Groups & Tools (including enlarged/fullscreen tools).

The main Toolkit settings gear sits at the far right of the Groups & Tools toolbar. Background thumbnails load in small batches after the picker opens.

For the 2.1 tools and atmosphere checks, run `team-scoring.browser.test.cjs`, `audio.browser.test.cjs`, `tool-settings.browser.test.cjs`, `atmosphere-settings.browser.test.cjs`, and `weather-player.browser.test.cjs` with the same Playwright setup. Recorded-track browser tests use local audio fixtures; live playback and scrubbing were also checked against Water Lily.

Seating Fill always uses available empty seats if any roster students are unseated; it leaves the saved Respect empty seats option unchanged. Fill also contains Remove all. Fill, Randomize, and Shuffle within tables sit after Undo/Redo. The Students header keeps an icon-only sync button accessible when collapsed. Right-click a seat or seated student to lock/unlock the student or table, or remove the student. All post-2.0 changes are recorded under 2.1; there was no separate 2.0.1. Run `seating-controls.browser.test.cjs` for these seating toolbar, Fill, sync, and context-menu checks.

Seating toolbar controls share a 36 px height. Students has Sort First, Sort Last, and a fixed-width Hide Seated/Show All toggle with tooltips. Seated students remain hidden by default. The warning alert also reports added/removed class-roster names until the chart roster is synchronized.

Room Designer: the gear at the far right of the editing toolbar opens Room settings in a dialog. Done or Escape closes it and returns focus to the gear.

Activity Instructions includes Clear and a gear shortcut beside the suggestion dropdown. Its Instructions settings tab offers 42 editable selections (22 initially enabled), search, and up to 50 saved custom instructions. Save Settings keeps the choices in browser storage and cookies; Cancel discards the draft.

The expanded prompts use original classroom-ready wording informed by [Cornell collaborative-learning guidance](https://teaching.cornell.edu/teaching-resources/active-collaborative-learning/collaborative-learning/laying-groundwork), [CMU group-work guidance](https://www.cmu.edu/teaching/designteach/design/instructionalstrategies/groupprojects/challenges.html), and [Michigan guidelines for using groups effectively](https://crlt.umich.edu/gsis/p4_1_5). Run `activity-instructions.browser.test.cjs` for focused checks.

Current weather in the Weather menu prompts for a US ZIP code. Open-Meteo geocoding and current conditions map to the existing animations; clear skies at night use clouds. ZIP/conditions are remembered locally and cached for 15 minutes. Manual modes remain available on errors. No device geolocation is requested; the entered ZIP is sent to Open-Meteo. The free endpoint is for non-commercial use and requires attribution (shown in the menu): https://open-meteo.com/en/pricing and https://open-meteo.com/en/docs/geocoding-api. Use `current-weather.browser.test.cjs` for mocked API checks.
