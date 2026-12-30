# Dhakkir / ذكِّر — The Memory Thread

Design brief for the [playable 0.3 study](./README.md) and its next review.

## 0.3 · One moment, three viewpoints

The thread shows editorial order. The warm outlines on related frames and the
link symbol in the index identify a different relationship: three illustrations
staged as views of one fictional scene in Tunis. The bright coral outline marks
the selected view. Proximity alone never creates a link.

In the player, three stills sit together beneath the video. Choose street,
window or rooftop without leaving the scene. Each clip remembers its own
playhead and pause state for the session. This is a comparison of perspectives,
not a claim that the three clips share a clock.

**From a distance, see the movement. Along the thread, see different cameras.
Up close, see what one person recorded and what others remember.**

## 0.2 · Make the thread readable

**Keep the sculpture. Change how visitors find their way back.** In 0.1 the
chapter menu explained where the jumps were, but the sculpture itself did not.
In 0.2, dates follow the folds. The nearest visible marker names its chapter
and count. Labels move below their anchors or hide when space runs out.

The visual experiment is **a fold in the gauze**. Between Redeyef and
2010–11, expose a short length of thread and mark the date jump. At 14 January,
let the thread double back close to the previous turn. It is a detail within
the movement, not a new historical era. Keep the three chapter entries available
even when the camera hides a fold.

| Priority | Change under review | Constraint |
| --- | --- | --- |
| 1 · Locate | Anchor three dates to the thread. Give the nearest one a place or chapter name and count. | Suppress collisions, not essential information. Keep the chapter list readable at every angle. |
| 2 · Approach | Frame a short run of neighbors before pulling one still forward. Test a shallow sideways angle against today's frontal view. | No extra click to play. Keep the horizon level and the active image free of lines. |
| 3 · Return | Remember the last overview angle and zoom, or the index row and scroll position. Return focus to the initiating control. | Back retraces a step; only an explicit reset clears the view. Reduced motion uses the same destinations without travel. |

Keep the same content and controls while comparing the two compositions.
Do not add ambient sound, more records or another layout in this pass.

## What to borrow from the atlas

Sources: [Forbidden Library, interactive atlas](https://library.curiositylab.media/),
its [source statement](https://library.curiositylab.media/about.html),
[published preview](https://library.curiositylab.media/og.jpg) and the two
screenshots shared during the discussion. The live overview and navigation
legend rendered during review. The near view below is based on the supplied
close-up; not every gesture was tested.

| Observation | Design choice for Dhakkir |
| --- | --- |
| From afar, 12,280 books across 118 countries form a coiled silhouette. Each barb represents a country's list. Dense and exposed sections coexist. | Use a folded strip of film suspended like the Marseille gauze. A fold marks a chapter; a gathering of frames marks an event. Leave the thread visible between clusters. The barbed wire belongs to the censorship project. |
| In the close-up, large tilted covers enter from the right edge and recede toward the left. The wire continues into the distance. | Travel **along** the strip. Keep adjacent frames in view so visitors can anticipate the next viewpoint. Straighten only the selected image for playback. |
| A large “1922” sits in the scene. Smaller country codes, counts and date ranges recede in depth. The collection title and source stay fixed. | Put dates and places in the scene. Keep collection scope, fixture status, source, help and return controls fixed on screen. Never make essential information dependent on camera angle. |
| The legend separates turning, moving closer and riding the wire. | Give orbit, zoom and following a sequence distinct controls. A visitor should be able to follow a story without learning 3D navigation. |
| The source statement distinguishes documented bans from the actual extent of censorship. | Label counts as recordings in this collection, never protest size or historical importance. An empty stretch says nothing about whether people mobilized. |

## Storyboard · intended experience, not a feature inventory

| Shot | What the visitor sees | What changes |
| --- | --- | --- |
| **01 · Whole** | On near-black, a loose helix of illuminated rectangular stills. Two broad folds take us from Redeyef to 2010–11. A tighter bend opens up 14 January within the latter. | Orbit reveals depth. Chapter names and counts are visible; individual titles are not. |
| **02 · Along** | Choose 14 January. The camera turns to look along the bend. A date hangs above the frames. Three to five neighboring recordings are legible. | Previous/next moves one recording at a time. Place and viewpoint replace distant chapter labels. |
| **03 · Witness** | One frame faces the visitor. The thread remains visible at its edges. The player shows original proportions, source and a timecode. | The demo is silent. For cleared footage, supply captions and start audio only on explicit play. Linked viewpoints belong to the comparison study. |
| **04 · Return** | After a simulated review, a changed place briefly appears beside its prior value. | In a place-based view, move the frame and redraw its links. In chronology, keep the date position and update the label. Escape returns to the previous scale. |

The current prototype moves through shot 02 into focus without another click,
with playback in a dialog. Adjacent frames indicate order, not verified links.
Shot 04 depends on a review workflow. A corrected place should not move a
record in a date-based layout. Never animate a metadata change just for effect.

### Make 42 recordings feel intentional

- Keep 8 Redeyef fixtures, 14 from the wider 2010–11 sequence outside 14 January
  and 20 from 14 January. These are staging choices, not historical estimates.
  Show 42 unique recordings, never 62 by counting the close-up twice.
- Order known dates along the strip. Use a labeled branch for undated material.
  Spacing is editorial, not elapsed time. Mark time jumps explicitly.
- Group simultaneous viewpoints side by side, not in a fictional order. For
  example, stage **street / window / rooftop** as three views of one demo event.
  Selecting one reveals the other two and explains the link.
- If the strip feels too sparse, shorten it or bring the camera closer. Do not
  duplicate recordings. A selected clip may unfold into three timecoded stills
  inside one bracket, clearly identified as one recording.
- Reserve cross-thread lines for selected relationships. Use a solid line for
  a reviewed link, dashed plus a text label for a proposal in review. Never
  show protected material or expose withheld locations through geometry.

## Visual language

| Element | Starting direction |
| --- | --- |
| Space | Carbon `#080808`, warm text `#EAE7DF`, secondary labels `#B4A89A`. Let the footage supply most color. |
| Thread | Reserve coral `#FF6044` for focus and the signature mark. Use quieter oxidized reds for receding threads. No random stars or glowing particles. |
| Mark | The header's four tilted loops become [three open loops at tab size](./public/favicon.svg), one per chapter. A carbon tile keeps the silhouette legible in light and dark browser themes. |
| Type | IBM Plex Sans Arabic and Sans for names; Mono for timecodes and IDs. Test Arabic shaping and mixed-direction dates. Mirror interface placement for RTL, not footage. |
| Images | Preserve aspect ratios and original texture. Use translucency only in distant layers. No artificial glitches, cropping or silhouettes over evidence during playback. |
| Motion | Ease between positions without rolling the horizon. Stop movement when reading. Reduced motion switches directly between stable views. |
| Sound | Silent on entry. Play one recording at a time. Test any composed soundscape separately and identify it as interpretation, not original audio. |

## Interaction targets

| Intent | Pointer | Keyboard / visible alternative |
| --- | --- | --- |
| Turn the whole sculpture | Drag empty space | Chapter index |
| Approach or retreat | Wheel; test pinch separately | Zoom buttons |
| Follow the thread | Swipe horizontally after selecting | Previous / next buttons and left / right arrows outside the player |
| Inspect | Select a frame | Tab to a record, Enter to focus |
| Watch | Play button | Native player controls |
| Step back | Back control | Escape; separate Overview action for a full reset |

Unlike the reference, don't require right-drag. Keep the browser context menu
and offer the same records in a plain list. Hide overlapping background labels
before shrinking text. On narrow screens, put metadata below the image.

## Next review

Run the exercise with Zeineb on the current prototype.
Start without instructions. Note the first point of hesitation, not just
whether someone completes the task.

- [ ] Ask what “42” counts and what a gap means. The answer should distinguish
  synthetic fragments from events and missing footage from missing history.
- [ ] Find 14 January, pause 23, switch to 25 and 24, then return to 23.
  Check that it stays paused at the same time. Ask why 25 belongs to the
  group but 26 does not. Can the visitor distinguish staging from evidence?
- [ ] From a rotated, zoomed overview, open a frame and step back. Repeat
  from a scrolled index. Check camera position, scroll and keyboard focus.
- [ ] Repeat in French and Arabic at 390 × 844 and 1440 × 900. Check dates,
  labels and controls for collisions. Mirror interface placement, not the images.
- [ ] Repeat with keyboard only and reduced motion. Verify that the player
  keeps its own controls and that Escape exits one layer at a time.

Keep the fold only if it helps people recognize the jump in time. If visitors
read it as a gap in the historical record, try a simple labeled splice instead.
