# Typography and icons

Instrument Serif supplies the display and heading roles. Inter supplies body text, controls and captions. The two local families and the complete fluid scale are defined in `src/styles/tokens.css`. Use the heading, text, button and form primitives to inherit their line heights and weights.

Lucide supplies the interface icons. Pass the symbol to `Icon` from the UI barrel. The standard size is 20 px and the feature size is 24 px. Paths inherit currentColor from `--icon-color`, with a common stroke of 1.65. The footer remaps the accent for contrast. Company and third-party wordmarks are image assets.

Navigation links use text. Disclosures use plus/minus and rails have labelled Previous and Next controls. The build checks source and generated artwork with `npm run check:no-arrows`. Review the specimens at `/styleguide` on the development server.
