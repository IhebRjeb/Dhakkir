# Dhakkir / ذكِّر — The Memory Thread

Design study for [prototype 0.1](./README.md), 30 December 2026.

**From a distance, see the movement. Along the thread, see different cameras.
Up close, see what one person recorded and what others remember.**

## What the second look revealed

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

## First scene: one continuous camera journey

| Shot | What the visitor sees | What changes |
| --- | --- | --- |
| **01 · Whole** | On near-black, a loose helix of illuminated rectangular stills. Two broad folds take us from Redeyef to 2010–11. A tighter bend opens up 14 January within the latter. | Orbit reveals depth. Chapter names and counts are visible; individual titles are not. |
| **02 · Along** | Choose 14 January. The camera turns to look along the bend. A date hangs above the frames. Three to five neighboring recordings are legible. | Previous/next moves one recording at a time. Place and viewpoint replace distant chapter labels. |
| **03 · Witness** | One frame faces the visitor. The thread remains visible at its edges. The player shows original proportions, captions, source and a timecode. | Explicit play starts sound. Pause to suggest context. A linked viewpoint can be opened and returned from without losing the playhead. |
| **04 · Return** | After a simulated review, a changed place briefly appears beside its prior value. | In a place-based view, move the frame and redraw its links. In chronology, keep the date position and update the label. Escape returns to the previous scale. |

**The first demo ends at shot 03.** Shot 04 is the participation milestone.
The helix is the initial layout. Constellation and mosaic come later, using the
same selections and IDs, not three separate homepages.

### Make 42 recordings feel intentional

- Try 8 Redeyef fixtures, 14 from the wider 2010–11 sequence outside 14 January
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
| Thread | Fine oxidized red `#A33328` for decorative traces; use a brighter outline and text for active focus. No random stars or glowing particles. |
| Type | IBM Plex Sans Arabic and Sans for names; Mono for timecodes and IDs. Test Arabic shaping and mixed-direction dates. Mirror interface placement for RTL, not footage. |
| Images | Preserve aspect ratios and original texture. Use translucency only in distant layers. No artificial glitches, cropping or silhouettes over evidence during playback. |
| Motion | Ease between positions without rolling the horizon. Stop movement when reading. Reduced motion switches directly between stable views. |
| Sound | Silent on entry. Play one recording at a time. Test any composed soundscape separately and identify it as interpretation, not original audio. |

## Controls to prototype

| Intent | Pointer | Keyboard / visible alternative |
| --- | --- | --- |
| Turn the whole sculpture | Drag empty space | Chapter index |
| Approach or retreat | Wheel or pinch | Zoom buttons |
| Follow the thread | Drag along the strip | Previous / next buttons and left / right arrows outside the player |
| Inspect | Select a frame | Tab to a record, Enter to focus |
| Watch | Play button | Native player controls |
| Step back | Back control | Escape; separate Overview action for a full reset |

Unlike the reference, don't require right-drag. Keep the browser context menu
and offer the same records in a plain list. Hide overlapping background labels
before shrinking text. On narrow screens, put metadata below the image.

## First design review with Zeineb

1. Show the overview without explanation. Can visitors tell what a frame,
   a fold and a gap represent? Ask what they think “42” counts.
2. Ask them to find 14 January, compare two cameras and return to the first
   clip. Repeat using only the keyboard and reduced motion.
3. Compare a front-facing mosaic with the oblique thread view. Which feels
   closer to the projected work? Does the transition preserve that connection?
4. Check that a visitor can distinguish a recording, an interpretation and a
   proposed correction. If not, revise labels before adding visual effects.
