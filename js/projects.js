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
    subtitle: "An easy listening venue and musicians' housing, inspired by jazz",
    year: "2026",
    location: "Rue du Lac, Ixelles, Brussels",
    type: "Easy listening venue with accommodation for touring musicians, inspired by jazz",
    kind: "easy listening venue & musician accommodation",          // short summary shown in the projects list
    stage: "MSci Year 3, Studio 3C",
    collaborators: "",
    tools: "",
    cover: "render-seating.jpg",
    description: [
      "Activated Thresholds takes its ideas from jazz, culturally and symbolically, rather than setting out to be a jazz project. It investigates how Mahogany Hall's architecture in Storyville staged porous boundaries between front-of-house spectacle and back-of-house intimacy, with thresholds constantly redrawn by the movements and performances of musicians.",
      "It also studies how early jazz publishing used symbols, colour and composition to frame how jazz spaces, performers and audiences were seen, treating print as another place where thresholds of access and perception were designed.",
      "These findings shape an easy listening venue in Brussels, opposite Clas Grüner Sterner's Art Nouveau studio, with on-site accommodation for touring musicians. A central stage, a surrounding stair atrium and layered apartments act as adjustable thresholds, so that degrees of privacy and exposure are recalibrated by live music over time."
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
          { src: "render-bar.jpg", caption: "Bar" },
          { src: "render-stage.jpg", caption: "Stage", wide: true },
          { src: "render-threshold.jpg", caption: "At the threshold" },
          { src: "render-living.jpg", caption: "Living quarters" },
          { src: "render-practice-room.jpg", caption: "Musician's practice room", wide: true }
        ]
      },
      {
        title: "Site",
        description: [
          "The site is Rue du Lac 6 in the Ixelles Pond District of Brussels, a 1950s–60s apartment block directly opposite Sterner's Studio. Its raw concrete and rational design stand out in a district full of ornate architecture, marking the city's shift from Art Nouveau town houses to functional apartments for a growing population.",
          "Sterner's Studio, designed by Ernest Delune and built between 1893 and 1902, was the home and workshop of the glass-maker Clas Grüner Sterner and is now listed heritage. Rather than competing with its ornament, the project reinterprets \"excess\" through spatiality, perception and materiality, so that it holds a dialogue with this piece of Brussels heritage."
        ],
        images: [
          { src: "site-location.jpg", caption: "Brussels in context, 10km" },
          { src: "site-map.jpg", caption: "Site context: the site and Sterner's Studio beside the Ixelles ponds, with nearby restaurants, retail, health and hotels" },
          { src: "site-existing-plan.jpg", caption: "1:100 site plan of the existing building, with ground and first floors", wide: true },
          { src: "process-existing.jpg", caption: "Visualisation of the existing 1950s apartment building", wide: true },
          { src: "site-west-elevation.jpg", caption: "West site elevation: the apartments on site among their neighbours", wide: true },
          { src: "process-sterner.jpg", caption: "Visualisation of Sterner's Studio", wide: true },
          { src: "site-east-elevation.jpg", caption: "East site elevation, with Sterner's Studio at its centre", wide: true },
          { src: "site-sterner-details.jpg", caption: "Sterner's Studio: Art Nouveau entrance, stonework and ironwork details" }
        ]
      },
      {
        title: "Process",
        images: [
          { src: "history-storyville.jpg", caption: "Storyville: a brief history of jazz clubs, with a historic block-by-block map of the district", wide: true },
          { src: "history-great-migration.jpg", caption: "The Great Migration: jazz's journey from New Orleans to Chicago, on an Illinois Central Railroad map from 1900", wide: true },
          { src: "history-mahogany-hall.jpg", caption: "Mahogany Hall, Storyville: the significance of the musician and of the architecture, with photographs by E. J. Bellocq", wide: true },
          { src: "history-chicago-defender.jpg", caption: "The Chicago Defender: newspaper publishing and its significance to the development of jazz", wide: true },
          { src: "history-jazz-publishing.jpg", caption: "Jazz publishing: the symbolism and emotion of early publications", wide: true },
          { src: "history-jazz-journal.jpg", caption: "Jazz Journal: an archive of seven issues from its inaugural year (1948)", wide: true },
          { src: "process-picture-catalogue.jpg", caption: "Framed picture catalogue: the ten pictures on the venue walls, from Storyville musicians such as Tony Jackson, Sidney Bechet, Jelly Roll Morton and Buddy Bolden to a promotional map of Storyville and an extract from the Chicago Defender", wide: true },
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
    kind: "education & rehabilitation",          // short summary shown in the projects list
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
        title: "Site",
        description: [
          "The site sits on the bank of the Swale Estuary, which separates the Isle of Sheppey from the north Kent coast, 1h30m from London by train. Most of the island is below sea level: the 1953 flood, the worst in UK history, hit Sheppey hard, and the bank has since been raised to 5.5m so the site now floods only once in a hundred years. The estuary bed is very soft black clay with high salt content, supporting a saltmarsh of halophytes, algae and birds.",
          "Sheppey has around 40,000 residents and three prisons, one of the densest prison populations in the UK. To understand why local farmers leave the land unused, we built a 'weather diviner' that corroded copper and zinc electrodes in boreholes across the site: salinity rose moving inland, away from the water's edge, where salt builds up rather than washing away."
        ],
        images: [
          { src: "site-flood-1953.jpg", caption: "Military rescue on our site during the 1953 great flood" },
          { src: "site-plan-key.jpg", caption: "Site plan and key, with the national plan and the sun path and wind diagrams for the site", tall: true },
          { src: "site-island.jpg", caption: "The Isle of Sheppey: the site, its towns and the island's three prisons" },
          { src: "site-plan-hand.jpg", caption: "Site plan hand drawn at 1:2500" },
          { src: "site-sketches.jpg", caption: "Site section, geology and ecology sketches, with photographs of the saltmarsh" },
          { src: "site-topography.jpg", caption: "Topography: the bridge elevation, geology and flood bank of the Swale in one section", wide: true },
          { src: "site-salinity-map.jpg", caption: "Salinity readings map: the six test locations across the site, numbered 1 to 6. The electrodes from each location are shown in F.09", wide: true },
          { src: "site-salinity-test.jpg", caption: "How the readings were made: the borehole device digs a well at each location, where copper and zinc electrodes corrode in the groundwater to produce the results in F.09" },
          { src: "site-electrodes.jpg", caption: "The results: corroded copper and zinc electrodes from locations 1 to 6 on the map in F.07. The colour of the copper indicates salinity, and the waterline on each plate shows how high the groundwater rose" }
        ]
      },
      {
        title: "Process",
        description: [
          "Studying plants ran through the whole project. Most crops are harmed by salt, so we researched which could grow in saline soil, gathering salt tolerance and sun data for the fourteen crops planted on the roof allotments, from samphire and sea lavender to potatoes and tomatoes. Each crop is watered with different concentrations of seawater, aiming to raise its tolerance over generations of seeds, following the Dutch salty potato farm of Mark van Rijsselberghe.",
          "Sunlight studies decided where each crop grows: the stepped roofscape shades each module differently, so the allotments were planted for the winter solstice, the most extreme case. Each plant was hand-drawn and digitised, and the planting follows regenerative principles: companion planting, crop rotation, soil shading and wild flowers for bees."
        ],
        images: [
          { src: "plant-digital-tests.jpg", caption: "Iteration 1, digital tests for planting: winter solstice sunlight simulation plus an isovist of public views gives the initial planting strategy, with shade crops in shaded areas and aromatics and wildflowers in public view", wide: true },
          { src: "plant-sunlight.jpg", caption: "Planting by sunlight: direct daylight hours at the winter solstice across the roof allotments, and the crops placed to suit them", wide: true },
          { src: "plant-catalogue.jpg", caption: "Plant catalogue: each crop hand-drawn in plan and elevation, with its salinity tolerance (dS/m) and sun condition. Seawater is about 55 dS/m", wide: true },
          { src: "plant-regeneration.jpg", caption: "Regenerative planting strategies on the roof allotments: 1 companion planting, 2 crop rotation, 3 soil shading, 4 biodiversity", wide: true },
          { src: "process-allotment.jpg", caption: "Iteration 1: resolved allotment design, 1:50 model" },
          { src: "process-down-to-earth.jpg", caption: "Iteration 2: down to earth, bringing the volumes down to the site" },
          { src: "process-copperscape.jpg", caption: "Copperscape testbed: roof forms drawn from a corrosion map of the site" },
          { src: "process-roof-cast.jpg", caption: "Conceptual plaster model of roof forms extracted from the copper height map" },
          { src: "process-iteration-2.jpg", caption: "Iteration 2 outcome", wide: true },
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
    kind: "open-world discovery game",          // short summary shown in the projects list
    stage: "MSci Year 3, Skills module",
    collaborators: "",
    tools: "Blender, Adobe Substance 3D Painter, Unreal Engine",
    cover: "gameplay-01.jpg",
    description: [
      "A first-person, open-world discovery game set on London's South Bank, reshaped into a sprawling sandy beach after cataclysmic floods. Players arrive in a dark, moody expanse at low tide, where urban remnants mingle with tidal rocks and softly lit artefacts reveal the area's history as they are found.",
      "The game takes its lead from Alenda Y. Chang's Playing Nature: Ecology in Video Games, which criticises games that treat their environments as mere scenery. Its pillars are contextual honesty and environmental understanding: the artefacts were measured, photographed and 3D-scanned on the foreshore at low tide, then modelled in Blender.",
      "The stories they tell come from the South Bank's historic trades: the watermen who ferried passengers across the Thames before the bridges, and London's brick and timber trades.",
      "I had never used Blender, Substance 3D Painter or Unreal Engine before this project. Learning all three from scratch was a key motivator of this project."
    ],
    sections: [
      {
        title: "Gameplay",
        images: [
          { youtube: "nqRfy2Gjw4Y", caption: "Outcome video: a playthrough of the finished game", wide: true },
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
        title: "Site",
        description: [
          "The game is set on London's South Bank, on the Thames foreshore. The area has a long history: an entertainment district outside the City in the Middle Ages, the watermen who ferried Londoners across before the bridges were built, and the timber and brick trades that once handled most of the Port of London's timber and supplied clay for the city's housing boom.",
          "On site I took measurements, photographs and LiDAR scans so that artefacts from the foreshore could be modelled accurately and brought into the game, where finding them teaches players about these periods of history."
        ],
        images: [
          { src: "site-maps.jpg", caption: "The site on London's South Bank, 20km and 100m", wide: true },
          { src: "site-photos.jpg", caption: "Photographs captured on site" },
          { src: "site-timeline.jpg", caption: "Historical timeline of the South Bank, from the Middle Ages to the London Eye" },
          { src: "site-history.jpg", caption: "Historical case studies: the Company of Watermen, the timber trade and the brick trade", wide: true },
          { src: "site-measuring.jpg", caption: "Collecting data: measuring artefacts on the foreshore so they could be modelled in Blender", wide: true },
          { src: "site-timber.jpg", caption: "LiDAR scan of a timber structure on the foreshore at low tide" },
          { src: "site-scan.jpg", caption: "3D scan of an artefact on site, used directly in the game" }
        ]
      },
      {
        title: "Process",
        description: [
          "Everything here was a first attempt. I began with tutorials: in Blender, how to create and shape objects, apply modifiers, sculpt and export models; in Unreal Engine, how to build a scene, set the lighting, map materials and use nanite displacement.",
          "I then modelled the artefacts in Blender, textured them in Substance 3D Painter, and brought them together in Unreal Engine, where most of my learning took place, to make a playable game."
        ],
        images: [
          { src: "blender-01.jpg", caption: "Blender modelling: artefact based on site measurements" },
          { src: "blender-02.jpg", caption: "Blender modelling: timber artefact" },
          { src: "substance.jpg", caption: "Texturing a brick in Substance 3D Painter" },
          { src: "scene-early-01.jpg", caption: "Setting up the scene in Unreal Engine" },
          { src: "scene-early-02.jpg", caption: "An early version of the scene, before the atmosphere was refined" },
          { src: "climate.jpg", caption: "Climate: rain built with Unreal's Niagara system" }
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
    kind: "day care centre",          // short summary shown in the projects list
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
        title: "Site",
        description: [
          "The site is the ball games area at the heart of the Golden Lane Estate in the City of London. Victorian warehouses stood here until incendiary bombs destroyed them in 1940; the City bought the land in 1951, and Chamberlin, Powell and Bon's competition-winning estate took nine years to build, with 1,400 homes alongside a pool, playground, nursery, community centre, pub and shops.",
          "Mapping the estate showed the site at the centre of its formal uses and routes, and residents claiming steps and walkways as informal social space. But sitting below street level and hidden by trees and steps, the site is barely visible from the surrounding flats, and residents told me it goes largely unused, which led to a project that gives it back to the community."
        ],
        images: [
          { src: "site.jpg", caption: "The site: the ball games area on the Golden Lane Estate" },
          { src: "site-bombed.jpg", caption: "The bombed site before the estate was built" },
          { src: "site-estate.jpg", caption: "The Golden Lane Estate in the 1960s and 1970s" },
          { src: "site-scaled-plan.jpg", caption: "1:100 plan of the site, hand drawn", wide: true },
          { src: "site-scaled-section.jpg", caption: "1:100 section through the site, showing the ramp down to the sunken ball games area", wide: true },
          { src: "site-scaled-elevation.jpg", caption: "1:10 elevation, recording the pavement slabs and the spray-painted goal" },
          { src: "site-routes.jpg", caption: "Routes linking the estate's formal services, with the site at their centre" },
          { src: "site-formal-uses.jpg", caption: "The site as part of its surroundings: formal uses of the estate", wide: true },
          { src: "site-informal-uses.jpg", caption: "Informal uses: steps and walkways claimed by residents as places to sit and talk" },
          { src: "site-public-private.jpg", caption: "Public, private and residents-only areas of the estate" },
          { src: "site-visibility.jpg", caption: "Site visibility: how little of the site can be seen from the surrounding blocks", wide: true }
        ]
      },
      {
        title: "Process",
        images: [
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
