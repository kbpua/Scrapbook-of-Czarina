# Decisions

- The viewport has a full-bleed, borderless sea background. Removed the page spine and edge vignette. Depth comes from shadows immediately beneath paper pieces.
- Keep phase history inside Scrapbook with its own Git repository because the enclosing repository stores metadata outside the permitted project folder.
- Reserve separate responsive regions for the message and memory collection. Seeded offsets stay inside each photo cell, preventing collisions with earlier frames and with the note.
- Preserve photo filenames and real file formats. Optimize PNG in place and leave animated files intact so existing links and animations keep working.
- The music button requires a deliberate play gesture. The souvenir music card is decorative and its title comes from the config.
- Use a project-local, generated postcard image for social previews. The static HTML takes the recipient name from the typed config during the build.
- Use Vite’s runner config loader so local build and preview commands work within the workspace sandbox.

- Use bounded, overlapping photo clusters with staggered heights and outward-facing tickets. The wheel has its own album-heading space. Omit or clear either masthead field to hide it.

- Keep navigation outside the scrollable detail body. Long notes have their own keyboard-focusable scroll region; unusually short viewports can scroll the photo and ticket together.
