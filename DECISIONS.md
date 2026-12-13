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

- Limit memory swipes to the photograph, reserve the outer 32 CSS pixels for browser gestures, and leave vertical note scrolling native. Mobile uses fewer skyline, sparkle, and mirror tiles and omits backdrop blur.
- Tested a temporary build with a 25-character name, 400-word letters, a 250×900 portrait, a missing photo and blank ticket metadata. At 375×667, 1366×768 and 1920×1080 the note began on screen, long content scrolled, and every modal control fit. Restored the original config bytes after building the fixture.

- Inset ticket labels after desktop visual inspection showed adjacent corner tabs crossing. Keep sharing metadata static in the built HTML for link previews and preserve the early charset declaration.

## Mobile scale-up pass

- Apply the layout changes below 700 CSS pixels. Use an 8px outer gutter that grows for safe-area insets and remove the stacked bottom padding from the cover.
- Fit the cover to `100dvh` including the top safe area. Hide its masthead, give the recipient’s name nearly the same type size as “Scrapbook,” enlarge the pass and shell, and give the opening button a 52px minimum height.
- Use a 56–100px fluid birthday headline. Keep the birthday wish folded on first open and reserve clearance around the headline for the artwork.
- Give each print 76% of the viewport width, alternate its alignment and ±2° rotation, and overlap the paper edges by 5px in the layout. Render each photo at its natural aspect ratio and keep the full print linked.
- Use 12px or larger for mobile labels, 20px or larger for photo captions, and at least 16px for prose. Stack the receipt, wristband and song card with enough width for their SVG text to render above 12px.
- Enlarge and reposition the existing decorations. Keep the mobile idle animations disabled and retain transform and opacity for interaction and reveal motion.
- Use a full-width memory dialog with one scroll area for the uncropped photo and message. Leave Close and the arrow buttons outside that scroll area.
- Compared the original build and mobile pass in Edge at 360×740, 390×844 and 412×915. Checked all six photo taps at each size, the birthday wish toggle, and memory navigation. Cover, album and detail comparison captures matched pixel for pixel at 700×844 and 1280×900. The production build passed in a copy containing only tracked project files.
