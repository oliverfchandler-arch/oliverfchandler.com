/*
 * PROJECTS
 * The homepage grid and every project page are built from this list.
 * The order here is the order on the homepage.
 *
 * Images live in  images/<slug>/  : put the files there and list them below.
 *   src      file name inside that folder (jpg, png or webp)
 *   caption  listed in the section's key (left column) and shown when the
 *            image is opened large; on phones it sits under the image
 *   wide     true = runs the full width of the image column (sections, long drawings)
 *
 * Each section can also have a short description, shown in its key above
 * the captions:   description: ["One paragraph.", "Another paragraph."]
 *
 * Until a file exists the site shows a hatched placeholder with the path
 * it expects. Empty text fields show as red markup notes.
 */

window.PROJECTS = [
  {
    slug: "activated-thresholds",
    title: "Activated Thresholds",
    subtitle: "A jazz venue and musicians' housing",
    year: "2026",
    location: "Rue du Lac, Ixelles, Brussels",
    type: "Jazz venue with accommodation for touring musicians",
    stage: "MSci Year 3, Studio 3C",
    collaborators: "",
    tools: "",
    cover: "cover.jpg",
    description: [
      "Activated Thresholds investigates how Mahogany Hall's architecture in Storyville staged porous boundaries between front-of-house spectacle and back-of-house intimacy, with thresholds constantly redrawn by the movements and performances of musicians.",
      "It also studies how early jazz publishing used symbols, colour and composition to frame how jazz spaces, performers and audiences were seen, treating print as another place where thresholds of access and perception were designed.",
      "These findings shape a jazz venue in Brussels, opposite Clas Grüner Sterner's Art Nouveau studio, with on-site accommodation for touring musicians. A central stage, a surrounding stair atrium and layered apartments act as adjustable thresholds, so that degrees of privacy and exposure are recalibrated by live music over time."
    ],
    sections: [
      {
        title: "Drawings",
        images: [
          { src: "long-section.jpg", caption: "Long section, 1:50", wide: true },
          { src: "short-section.jpg", caption: "Short section, 1:50", wide: true },
          { src: "site-plan.jpg", caption: "Site plan, 1:100, opposite Sterner's Studio" },
          { src: "ground-floor-plan.jpg", caption: "Ground floor plan, 1:50: entrance, audience seating, dance floor, main stage, staircase (the primary threshold) and bar" },
          { src: "first-floor-plan.jpg", caption: "First floor plan, 1:50: lobby, public lounges, cloakrooms and semi-public space" },
          { src: "second-floor-plan.jpg", caption: "Second floor plan, 1:50: apartments, musicians' balconies and practice rooms" },
          { src: "third-floor-plan.jpg", caption: "Third floor plan, 1:50: apartments, private bathrooms and living quarters", wide: true }
        ]
      },
      {
        title: "Renders",
        images: [
          { src: "render-street.jpg", caption: "Street view", wide: true },
          { src: "render-sterner.jpg", caption: "View from Sterner's Studio" },
          { src: "render-entrance.jpg", caption: "Entrance" },
          { src: "render-seating.jpg", caption: "View from the audience seating", wide: true },
          { src: "render-dance-floor.jpg", caption: "View from the dance floor" },
          { src: "render-stage.jpg", caption: "Stage" },
          { src: "render-bar.jpg", caption: "Bar" },
          { src: "render-threshold.jpg", caption: "At the threshold" },
          { src: "render-practice-room.jpg", caption: "Musician's practice room" },
          { src: "render-living.jpg", caption: "Living quarters" }
        ]
      },
      {
        title: "Process",
        images: [
          { src: "process-existing.jpg", caption: "Site context: visualisation of the existing 1950s apartment building" },
          { src: "process-sterner.jpg", caption: "Site context: visualisation of Sterner's Studio" },
          { src: "process-concept.jpg", caption: "Visualising parameters: concept render" },
          { src: "process-venue-1.jpg", caption: "Ground floor venue, render iteration 1" },
          { src: "process-instrument.jpg", caption: "Beyond sound: the building as instrument" },
          { src: "process-ceiling.jpg", caption: "Interacting with sound: ceiling redesign" },
          { src: "process-table.jpg", caption: "Table and chairs, drawing on the gold and red of early jazz publishing" },
          { src: "process-staircase.jpg", caption: "Musician-activated space: the staircase as a gradient between public and private" },
          { src: "process-internal-facade.jpg", caption: "Internal facade, behind the stage" },
          { src: "process-street-facade.jpg", caption: "Street-facing facade, render iteration" },
          { src: "process-bed.jpg", caption: "Bed design: beyond the threshold, informed by Mahogany Hall and the \"Jelly Roll\" Blues sheet music" }
        ]
      }
    ]
  },

  {
    slug: "cultivating-change",
    title: "Cultivating Change",
    subtitle: "Saline agriculture as rehabilitation",
    year: "2025",
    location: "Swale Estuary, Isle of Sheppey, Kent",
    type: "Education, restaurant and farm shop",
    stage: "MSci Year 2, Studio 2B",
    collaborators: "Tommy Dodd",
    tools: "",
    cover: "cover.jpg",
    description: [
      "A programme of education and practical experience as rehabilitation for inmates on the Isle of Sheppey, grounded in saline agriculture. Inmates learn how changing environmental conditions affect crop farming while cultivating their own allotments, practising regenerative agriculture on the saltmarsh.",
      "A restaurant serves the fresh produce, bringing inmates back into the public sphere and helping to fund the programme, while produce and seeds are sold through a farm shop. The aims are to reduce re-offending by building skills for future employment, and to cultivate seed genomes adapted to saline conditions.",
      "The design sets out to remove the strict hierarchy of prison life. Public and private parts sit close together around shared circulation, so there is room for conversation and shared experience, while privacy and dignity are always designed in."
    ],
    sections: [
      {
        title: "Drawings",
        images: [
          { src: "site-plan.jpg", caption: "Site plan, 1:250", wide: true },
          { src: "ground-floor-plan.jpg", caption: "Ground floor plan, 1:100" },
          { src: "first-floor-plan.jpg", caption: "First floor plan, 1:100" },
          { src: "terrace-plan.jpg", caption: "Terrace plan, 1:100" },
          { src: "roof-plan.jpg", caption: "Roof plan, 1:100" },
          { src: "long-section.jpg", caption: "Long section, 1:100", wide: true },
          { src: "short-section.jpg", caption: "Short section, 1:100", wide: true },
          { src: "north-elevation.jpg", caption: "North elevation, rendered, 1:100", wide: true }
        ]
      },
      {
        title: "Technical design",
        description: [
          "Structure, construction and end of life, from the Project Book. To keep carbon low and the parts buildable on site, a lattice roof of dowel-jointed timber joists is carried by compressed earth block walls and high-tension cables. Only the concrete core sits on deep piles, made from reclaimed telephone poles; the large floor slab is floated.",
          "The building is put together with the help of the people it trains, then designed to come apart again: timber can be reused, and the clay returns to the site."
        ],
        images: [
          { src: "tech-structure.jpg", caption: "Structural strategy: tension, compression, bending and loads through the roof lattice, cables, walls and piled core", wide: true },
          { src: "tech-structure-plan.jpg", caption: "Roof plan mapping structural support: load-bearing wall, posts through tension cables, posts directly", wide: true },
          { src: "tech-assembly.jpg", caption: "Order of assembly, from site excavation to tension cables, clay and soil" },
          { src: "tech-logistics.jpg", caption: "Construction logistics: 4m vehicle access, material storage in the core and components made in the on-site workshop" },
          { src: "tech-core-details.jpg", caption: "Concrete core details: wall to roof, standard build-up, wall to floor, and 5m timber piles from reclaimed telephone poles" },
          { src: "tech-wall-details.jpg", caption: "Compressed earth block wall details: wall to roof, fixed clerestory, standard build-up and wall to floor, with U-value benchmarked against LETI and Building Regulations" },
          { src: "tech-core-sequence.jpg", caption: "Core construction sequence: excavation, base course and sand, formwork, driving piles, pouring concrete" },
          { src: "tech-lattice-joint.jpg", caption: "Timber roof lattice: primary and secondary beams joined by a metal plate, designed for disassembly" },
          { src: "tech-beam-disassembly.jpg", caption: "Beam disassembly: primary beams on timber dowels, secondary beams bolted through metal plates" },
          { src: "tech-roof-buildups.jpg", caption: "Roof build-ups compared: allotment, terrace and skylight over the building; allotment, terrace and open structure over the tide", wide: true },
          { src: "tech-roof-plan.jpg", caption: "Roof plan mapping the different roof build-ups", wide: true },
          { src: "tech-fire-plan.jpg", caption: "Fire strategy plan responding to Approved Document B: exits, fire doors, alarms, extinguishers, sprinklers, emergency vehicle access and assembly point", wide: true },
          { src: "tech-fire-section.jpg", caption: "24mm of sacrificial sweet chestnut for 30 minutes of fire resistance, and smoke escape through skylights and 5.5m ceilings", wide: true },
          { src: "tech-disassembly.jpg", caption: "Design for disassembly: what is taken apart and reused, and what returns to the earth", wide: true }
        ]
      },
      {
        title: "Environmental strategy",
        description: [
          "The building faces north, away from the prevailing south-westerly wind, which makes daylight and winter warmth the main challenges. Skylights with rotating slats, a clerestory for stack ventilation and the thermal mass of the concrete floor answer both, and thermal breaks keep the timber structure from bridging heat out.",
          "Heat loss, energy, rainwater and whole-life carbon were each calculated: the roof collects enough rainwater for the allotments, toilets and showers, and the building becomes carbon net negative after 14 years."
        ],
        images: [
          { src: "env-winter.jpg", caption: "Winter environmental section: clerestory, skylights, corridor ventilation and thermal mass", wide: true },
          { src: "env-summer-strategies.jpg", caption: "Summer strategies: clerestory stack ventilation, rotating skylight slats, mechanical vents for the kitchen, night release of stored heat", wide: true },
          { src: "env-column-detail.jpg", caption: "Column through roof detail: the internal structure cuts through the roof to minimise thermal bridging" },
          { src: "env-thermal-break.jpg", caption: "Wall with thermal break detail, where the timber roof structure passes over the wall" },
          { src: "env-heat-loss.jpg", caption: "Peak winter heat loss by space: 8,788 W through surfaces and 5,797 W through ventilation", wide: true },
          { src: "env-mechanical.jpg", caption: "Mechanical section with plant room: ground source heat pump, molten salt battery, MVHR and underfloor heating" },
          { src: "env-maintenance.jpg", caption: "Components that need ongoing maintenance, carried out by the programme's own workshop" },
          { src: "env-water.jpg", caption: "Rainwater collected from the roof, held in water butts and redistributed to the allotments", wide: true },
          { src: "env-carbon.jpg", caption: "Whole-life carbon: 250.5 kgCO₂e/m² embodied, net negative after 14 years; lifespan and maintenance of each component", wide: true }
        ]
      },
      {
        title: "Renders",
        images: [
          { src: "render-classroom.jpg", caption: "Classroom" },
          { src: "render-pool-table.jpg", caption: "Pool table" },
          { src: "render-roof-terrace.jpg", caption: "Roof terrace" },
          { src: "render-restaurant.jpg", caption: "Restaurant" }
        ]
      },
      {
        title: "Final model",
        images: [
          { src: "model-west-cut.jpg", caption: "West-facing cut", wide: true },
          { src: "model-east-cut.jpg", caption: "East-facing cut", wide: true },
          { src: "model-south.jpg", caption: "South face" },
          { src: "model-north.jpg", caption: "North face" },
          { src: "model-north-persp.jpg", caption: "North perspective" },
          { src: "model-south-persp.jpg", caption: "South perspective" },
          { src: "model-catalogue.jpg", caption: "Model catalogue", wide: true }
        ]
      },
      {
        title: "Process",
        images: [
          { src: "process-allotment.jpg", caption: "Iteration 1: resolved allotment design, 1:50 model" },
          { src: "process-down-to-earth.jpg", caption: "Iteration 2: down to earth, bringing the volumes down to the site" },
          { src: "process-copperscape.jpg", caption: "Copperscape testbed: roof forms drawn from a corrosion map of the site" },
          { src: "process-roof-cast.jpg", caption: "Conceptual plaster model of roof forms extracted from the copper height map" },
          { src: "process-iteration-2.jpg", caption: "Iteration 2 outcome" },
          { src: "process-traversability.jpg", caption: "Building as allotment: sketch model" },
          { src: "process-sketch.jpg", caption: "North and south: sketch of the exposed south side" },
          { src: "process-core.jpg", caption: "Model process: casting the core in plaster" },
          { src: "process-ceb.jpg", caption: "Model process: CEB wall and timber cladding" },
          { src: "process-roof-module.jpg", caption: "Model process: 3D-printed roof module" },
          { src: "process-planting.jpg", caption: "Model process: planting, in clay and paper" }
        ]
      }
    ]
  },

  {
    slug: "fossils-of-the-flood",
    title: "Fossils of the Flood",
    subtitle: "A post-apocalyptic open-world discovery game",
    year: "2026",
    location: "South Bank, London",
    type: "Video game",
    stage: "MSci Year 3, Skills module",
    collaborators: "",
    tools: "Blender, Adobe Substance 3D Painter, Unreal Engine",
    cover: "cover.jpg",
    description: [
      "A first-person, open-world discovery game set on London's South Bank, reshaped into a sprawling sandy beach after cataclysmic floods. Players arrive in a dark, moody expanse at low tide, where urban remnants mingle with tidal rocks and softly lit artefacts reveal the area's history as they are found.",
      "The game takes its lead from Alenda Y. Chang's Playing Nature: Ecology in Video Games, which criticises games that treat their environments as mere scenery. Its pillars are contextual honesty and environmental understanding: the artefacts were measured, photographed and 3D-scanned on the foreshore at low tide, then modelled in Blender.",
      "The stories they tell come from the South Bank's historic trades: the watermen who ferried passengers across the Thames before the bridges, and London's brick and timber trades. It was my first project in Blender, Substance 3D Painter and Unreal Engine."
    ],
    sections: [
      {
        title: "Gameplay",
        images: [
          { src: "gameplay-01.jpg", caption: "The finished game: low tide on the flooded South Bank", wide: true },
          { src: "gameplay-02.jpg", caption: "The finished game", wide: true },
          { src: "refined-01.jpg", caption: "A lit artefact waiting to be discovered" },
          { src: "refined-02.jpg", caption: "Refining the scene: fog and atmosphere" }
        ]
      },
      {
        title: "Key interactions",
        images: [
          { src: "interaction-map.jpg", caption: "Discovery card: the South Bank's timber trade" },
          { src: "interaction-brick.jpg", caption: "Discovery card: the South Bank's brick trade" },
          { src: "interaction-watermen.jpg", caption: "Discovery card: the Company of Watermen", wide: true }
        ]
      },
      {
        title: "Process",
        images: [
          { src: "site-timber.jpg", caption: "LiDAR scan of a timber structure on the foreshore at low tide" },
          { src: "site-scan.jpg", caption: "3D scan of an artefact on site, used directly in the game" },
          { src: "blender-01.jpg", caption: "Blender modelling: artefact based on site measurements" },
          { src: "blender-02.jpg", caption: "Blender modelling: timber artefact" },
          { src: "substance.jpg", caption: "Texturing a brick in Substance 3D Painter" },
          { src: "scene-early-01.jpg", caption: "Setting up the scene in Unreal Engine" },
          { src: "scene-early-02.jpg", caption: "An early version of the scene, before the atmosphere was refined" },
          { src: "climate.jpg", caption: "Climate: rain built with Unreal's Niagara system" },
          { src: "main-menu.jpg", caption: "The in-game instructions screen" },
          { src: "site-fitting.jpg", caption: "Site visit: a fitting on the foreshore" }
        ]
      }
    ]
  },

  {
    slug: "intergenerational-oasis",
    title: "Intergenerational Oasis",
    subtitle: "The heart of the Golden Lane Estate",
    year: "2024",
    location: "Golden Lane Estate, City of London",
    type: "Multi-generational day care centre",
    stage: "MSci Year 1",
    collaborators: "",
    tools: "",
    cover: "render-aerial.jpg",
    description: [
      "A day care centre for the elderly and for children, proposed in place of the ball games area on the Golden Lane Estate. Both age groups benefit from each other's company, and the building aims to be a safe, visible place that increases socialising across the estate.",
      "The plan centres on a sunken wooden play area, with every other use wrapped around it. Keeping the core in view builds comfort and trust, and lets the generations mix passively throughout the day. Shutters in place of fixed doors blur the line between inside and street.",
      "Angled funnels on the roof follow the sun path, carrying light down through the full height of the building at chosen moments of the day. The idea draws on Steven Holl's Chapel of St. Ignatius and the cuts of Gordon Matta-Clark."
    ],
    sections: [
      {
        title: "Drawings",
        images: [
          { src: "long-section.jpg", caption: "1:100 long section, showing the vertical links and glimpses of light between floors", wide: true },
          { src: "light-sections.jpg", caption: "Timed moments of light through the day: morning, midday and afternoon", wide: true },
          { src: "basement-plan.jpg", caption: "1:100 basement plan: sunken wooden reading space, healthcare and storage" },
          { src: "ground-floor-plan.jpg", caption: "1:100 ground floor plan, wrapped around the sunken play area" },
          { src: "first-floor-plan.jpg", caption: "1:100 first floor plan: spaces for cross-generational activity, balcony and roof play", wide: true }
        ]
      },
      {
        title: "Final model",
        images: [
          { src: "final-model.jpg", caption: "1:50 final model in wood, foam board, card and greyboard, with a hand-applied concrete finish", wide: true },
          { src: "curated-moment.jpg", caption: "Concrete against wood, with light falling from the play area above" },
          { src: "transparency.jpg", caption: "Transparency: sightlines straight through the building" },
          { src: "model-catalogue.jpg", caption: "Model catalogue: the series of models that informed the proposal", wide: true }
        ]
      },
      {
        title: "Renders",
        images: [
          { src: "render-aerial.jpg", caption: "Exterior view from above", wide: true },
          { src: "render-interior.jpg", caption: "Interior, ground floor" },
          { src: "render-threshold.jpg", caption: "Exterior view" },
          { src: "render-room.jpg", caption: "Exterior view into the building" }
        ]
      },
      {
        title: "Process",
        images: [
          { src: "site.jpg", caption: "The site: the ball games area on the Golden Lane Estate" },
          { src: "concept-sketch.jpg", caption: "Concept: centralising the core areas" },
          { src: "sketch-model.jpg", caption: "Paper sketch model following the quick modelling workshop" },
          { src: "clay-card-model.jpg", caption: "1:100 clay and card sketch model" },
          { src: "section-model.jpg", caption: "1:50 section model" },
          { src: "materiality.jpg", caption: "Materiality experiment" },
          { src: "fragmentation.jpg", caption: "Fragmentation" },
          { src: "spatial-materiality.jpg", caption: "Spatial materiality experiment investigating vertical links" },
          { src: "roof-iteration.jpg", caption: "Roof iterations and design journey" }
        ]
      }
    ]
  }
];
