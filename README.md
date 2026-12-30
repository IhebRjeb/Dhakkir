# <img src="./public/favicon.svg" width="32" alt=""> Dhakkir / ذكِّر

**A living audiovisual archive of social movements in Tunisia, starting with Tunis.**
The aim is to let people explore recordings, connect different viewpoints and
contribute what they remember without erasing earlier accounts.

## Prototype 0.3.1 · Constellation of witnesses

There is no prescribed first image. **Enter through a chapter, a fragment or
the index.** The same 42 studies form three branching groups instead of a
continuous loop. Their positions are composed for reading, not calculated
from historical or geographic evidence.

**This is a study of how to navigate an archive, not a collection of historical
footage.** The [42 motion studies](./public/demo/) are silent, six-second camera
moves over synthetic illustrations. Dates and viewpoints are staging labels.
The prototype accepts no contributions and publishes no research PDFs.

**Try one journey:** choose **Tunis · 14.01.2011** to reach fragment 23.
Select **Visionner**, pause at two seconds, then choose the street (DHK–25)
or rooftop (DHK–24) thumbnail. Return to the window (DHK–23): it stays paused
where you left it. These three existing illustrations are grouped as a fictional
scene, not synchronized or verified recordings. The link symbol in **Index**
identifies the set. Closing the player leaves the last viewpoint selected.

Hover or tab to a chapter to isolate its group. **Pale dashed branches** group
records by chapter. **Solid coral lines** connect the three fictional views.
Drag to orbit, scroll to zoom, use left/right arrows to browse in catalog
order after selection, and select **Visionner** to play.
Escape closes the player, then returns to the previous camera view or index
row. The reset control restores the starting view. Switch between French and
Arabic in the header; reduced motion follows your system preference.

## Run locally

Use Node 22.12+ or 24 and npm. No accounts, environment variables or external
services are needed.

```sh
npm ci
npm run dev
```

`npm run build` checks TypeScript and builds the static site in `dist/`.
Run `npm run preview` after building to check that output locally.
For Vercel, use the Vite preset and repository root.
Run `node --experimental-strip-types --test tests/catalog.test.mjs` to check
catalog reordering and invalid links.

**[Visual direction: Constellation of witnesses](./VISUAL_DIRECTION.md)** —
design rationale, visual vocabulary, references and workshop plan.

## What the research changes

The following references are to Zeineb Ghorbel's research. The PDFs are
held locally, not distributed with the repository.

Dhakkir already has a physical form. The Marseille installation projected a
mosaic of recordings onto gauze, combining transformed objects, hands holding
cameras and sound. The web proposal starts in front of that mosaic, then lets
the visitor move **between** its images.

| Primary material | Implication for the prototype |
| --- | --- |
| *Mémoire partagée*, master's research, 2024 | Treat everyday recordings and the gestures of archiving them as subjects of inquiry. |
| Artistic dossier, pp. 6–7 | *Spectralité*: images disappear and return. *Foisonnement*: many simultaneous viewpoints create meaning together. Preserve both fragility and abundance. |
| Portfolio, pp. 3–7 | Use the projected mosaic and gestures of filming as visual anchors, not a generic star field. |
| Laboratory brief, pp. 1–4 | Show how people identify, link and contextualize documents, including gaps and disagreements. |
| *Archiver les luttes*, thesis proposal, pp. 5 and 15–16 | Treat review, anonymity and collective governance as design questions to test in workshops. |

The installation's three sequences were **Redeyef and the mining basin in
2008**, **the 2010–11 mobilizations**, and **14 January 2011**. These are
curatorial lenses, not mutually exclusive dates. The last is a close-up within
the second. A recording can appear in both without being counted twice.
Keep Tunis as the first detailed focus without presenting it as all of Tunisia.

## Long-term goal: one archive, two experiences

- **Web:** orbit the collection, explore a chapter, play a recording, compare
  perspectives and suggest context at a particular timecode. Offer an equivalent
  searchable list and keyboard controls. Start with Arabic (RTL) and French.
- **Installation:** test right-hand selection and left-hand enrichment with
  MediaPipe and TouchDesigner. Offer a phone via QR rather than requiring
  mid-air typing. Test sound and gauze projection in the room. Keep camera
  processing local and do not retain participant footage.
- **Shared foundation:** stable record IDs, reviewed metadata, explicit links
  and reproducible layout coordinates. Export a versioned JSON snapshot for
  TouchDesigner rather than coupling the exhibition to a running website.
  TouchDesigner is proprietary; the web experience should work without it.

## How the prototype works

- [Chapter fixtures](./src/chapters.json) list stable numeric IDs in display
  order. [The catalog](./src/catalog.ts) maps DHK–23 to asset 22 (JPEG and
  MP4) regardless of position. The comparison references existing records;
  it does not add to the 8 + 14 + 20 unique fragments.
- [The sky chart](./src/sky.ts) assigns each stable ID an editorial position,
  depth and branch. [The scene](./src/Constellation.tsx) projects the frames
  and their diagram together with React Three Fiber, Three.js and SVG.
- [The interface](./src/main.tsx) shares selection between the constellation, index
  and native video player. [Styles](./src/style.css) handle responsive layout.
  Playheads are kept in memory, not saved across reloads.

## Roadmap · one test per release

| Milestone | Work | Ready when… |
| --- | --- | --- |
| **0.1 · Baseline** | Helix, chapter navigation, index, silent playback, French and Arabic | Reach all 42 studies from the index and play a chosen fragment. |
| **0.2 · Orientation** | Anchored dates, folded thread, neighboring frames and restored navigation. | A visitor can find 14 January, inspect two fragments and retrace the journey in either language without dragging. |
| **0.3 · Compare** | Stable IDs and one linked street/window/rooftop set. | Switch perspectives and resume the first clip without duplicating records. |
| **0.3.1 · Review now** | Replace the loop with three branching groups. [Workshop checklist](./VISUAL_DIRECTION.md#next-review) | Visitors can distinguish a chapter from a linked scene and explain what position does not mean. |
| **0.4 · On hold: participatory memory** | Timecoded suggestions, simulated review and revision history separate from fixtures | Pending and rejected edits leave the record intact. Accepted edits and history survive reload. |
| **Installation trial** | Export a versioned snapshot with IDs, coordinates, units and reviewed links. Test gestures and projection. | A participant can find the same record on both surfaces without being recorded. |
| **Community pilot** | Agree on rights, review roles, storage and preservation before publishing real material. | Partners can demonstrate a correction, a withdrawal and a restore. |

Before 0.4, review the map with Zeineb. Decide which relationships may be
suggested, who can review them and how uncertain memories should appear.
Keep the corpus fixed for that exercise. No submission form, public uploads,
new database or installation dependency in this visual pass.

**Future review example (fictional):** at 00:04 a visitor recognizes a landmark.
They suggest a place and explain why. The suggestion is pending; published
metadata stays unchanged. A simulated reviewer accepts it. The place label
changes, but the chapter layout stays still. History shows
the original value, suggestion, decision and reason. A rejected suggestion
does not move the fragment. A translation adds context without moving it.
Conflicting recollections can coexist without becoming verified facts.

## Decisions before real footage

Open-source code does **not** imply open rights to footage or research PDFs.
Use only cleared demo material. Agree with contributors on consent, attribution,
redaction, sensitive locations, warnings, withdrawal and who can review claims.
Keep preservation masters separate from public copies. Never infer an absence
of protest from an absence of recordings.

- Ask Zeineb which clips, stills and sounds may be shown, and whether the first
  workshop should span all three chapters or focus on Tunis alone.
- Contact the National Archives of Tunisia to verify holdings and reuse terms.
  Do not assume access from the meeting notes.
- Study [858.ma](https://858.ma/) for situated, multilingual accounts and
  [pan.do/ra](https://monoskop.org/Pan.do/ra) for collaborative, time-based
  annotation. 858.ma is an archive using the software, not its creator.
  Compare [bak.ma](https://bak.ma/) before designing a custom backend.
- Later, evaluate hosted storage such as R2 against self-hosting such as Garage
  or SeaweedFS. Verify current costs, licensing, maintenance, backup and export
  options before choosing. A storage bucket alone is not a preservation plan.
