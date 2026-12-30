# Dhakkir / ذكِّر

**A living audiovisual archive of social movements in Tunisia, starting with Tunis.**
The aim is to let people explore recordings, connect different viewpoints and
contribute what they remember without erasing earlier accounts.

**Status — 30 December 2026:** first playable web study. Run `npm ci` and
`npm run dev` with Node 22.12+ or 24. `npm run build` checks TypeScript and
builds the static site. No server-side services or credentials are needed.

Choose a chapter, click a still or open **Index**. Drag to orbit, scroll to
zoom, use left/right arrows to move between fragments, and select **Visionner**
to play. Return with Escape. Switch between French and Arabic in the header.

The [42 local motion studies](./public/demo/) are original, silent six-second
camera moves over synthetic illustrations. Dates and viewpoints are staging
labels, not historical claims. No footage from [Zeineb Ghorbel's research
materials](./Dhakkir_Materials/) is published by the app. Constellation, mosaic,
contributions, review and the installation integration remain planned.

**[Visual direction: The Memory Thread](./VISUAL_DIRECTION.md)** — atlas study,
camera storyboard, interaction controls and first prototype review criteria.

## What the research changes

The research links below and above point to local PDFs in `Dhakkir_Materials/`.
These documents are not distributed with the repository.

Dhakkir already has a physical form. The Marseille installation projected a
mosaic of recordings onto gauze, combining transformed objects, hands holding
cameras and sound. The web proposal starts in front of that mosaic, then lets
the visitor move **between** its images.

| Primary material | Implication for the prototype |
| --- | --- |
| [Master's research, 2024](./Dhakkir_Materials/%28FR%29M%C3%A9moire_Artec_Zeineb_Ghorbel_2024.pdf) | Treat everyday recordings and the gestures of archiving them as subjects of inquiry. |
| [Artistic dossier, pp. 6–7](./Dhakkir_Materials/Dhakkir_dossier_artistique_Zeineb_Ghorbel.pdf#page=6) | *Spectralité*: images disappear and return. *Foisonnement*: many simultaneous viewpoints create meaning together. Preserve both fragility and abundance. |
| [Portfolio, pp. 3–7](./Dhakkir_Materials/Portefolio_FR_2026_Zeineb_Ghorbel.pdf#page=3) | Use the projected mosaic and gestures of filming as visual anchors, not a generic star field. |
| [Laboratory brief, pp. 1–4](./Dhakkir_Materials/DHAKKIR%20_%20ذكِّر_Laboratoire.pdf) | Make the work of identifying, linking and contextualizing material visible, including gaps, disagreements and ethical limits. |
| [Thesis proposal, pp. 5 and 15–16](./Dhakkir_Materials/Projet%20de%20th%C3%A8se_Zeineb%20Ghorbel_.pdf#page=5) | Treat review, anonymity and collective governance as design questions to test in workshops. |

The installation's three sequences were **Redeyef and the mining basin in
2008**, **the 2010–11 mobilizations**, and **14 January 2011**. These are
curatorial lenses, not mutually exclusive dates. The last is a close-up within
the second. A recording can appear in both without being counted twice.
Keep Tunis as the first detailed focus without presenting it as all of Tunisia.

## One archive, two experiences

- **Web:** orbit the collection, follow a thread, play a recording, compare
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

## Prototype architecture (proposed)

Start with Vite, React, TypeScript, React Three Fiber/Three.js and local JSON.
No accounts, uploads, remote storage or backend are needed for the first demo.

| Component | Responsibility |
| --- | --- |
| Archive catalog | Recordings, multilingual titles, media references, provenance, access, dates with precision, places, events, themes and typed links. Keep unknown values explicit. |
| Layout engine | Derive positions from metadata, not random placement. Keep IDs stable across chronology, constellation and mosaic. Export positions with layout version and units. |
| Scene and camera | Render poster frames, labels and connections; handle orbit, travel, focus and return. |
| Reader and index | Play only the selected clip, expose source and context, support captions, search and non-3D navigation. |
| Contributions | Store local demo suggestions and decisions in IndexedDB, separate from immutable fixtures. No public submission in the prototype. |

**Example walkthrough (fictional):** at 00:48 a visitor recognizes a landmark.
They suggest a place and explain why. The suggestion is pending; published
metadata stays unchanged. A simulated reviewer accepts it. The fragment moves
in the place-based view, with its former position briefly marked. History shows
the original value, suggestion, decision and reason. A rejected suggestion
does not move the fragment. A translation adds context without moving it.
Conflicting recollections can coexist without becoming verified facts.

## Delivery plan

| Stage | Deliverable | Ready when… |
| --- | --- | --- |
| 1. Visual study | 42 labeled fixtures (target range 30–50), cleared or synthetic posters and playable sample clips, one chronological sculpture | A visitor can see the whole collection, follow one sequence, select and play a clip, then return without losing their place. |
| 2. Archive exploration | Related views, constellation and mosaic transitions, Arabic/French interface, keyboard list and reduced motion | The same recording stays selected across views and can be reached without dragging. |
| 3. Participation | Timecoded suggestions, simulated review, history and export | A visitor can demonstrate pending, accepted and rejected changes, reload local history and explain why a fragment moved. |
| 4. Installation study | Import the same snapshot, test gestures, sound, projection and phone handoff | A workshop participant can find the same fragment in both experiences and contribute without being recorded. |
| 5. Community platform | Choose archival software, storage, review roles and preservation workflow | Partners agree on publication, protection, correction and withdrawal procedures; test a restore before ingesting real material. |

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
