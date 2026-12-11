## [3.33.0](https://github.com/tokens-bruecke/figma-plugin/compare/v3.32.2...v3.33.0) (2026-12-11)

### Features

- **plugin:** count export warnings by kind ([1a03add](https://github.com/tokens-bruecke/figma-plugin/commit/1a03addecfaf250fe8e327733db5733832644805))

### Bug Fixes

- **export:** export extended collections whose modes don't line up ([d66a36e](https://github.com/tokens-bruecke/figma-plugin/commit/d66a36e6a434543c3dbd0edf54f471bce0f26771)), closes [#94](https://github.com/tokens-bruecke/figma-plugin/issues/94)

## [3.32.2](https://github.com/tokens-bruecke/figma-plugin/compare/v3.32.1...v3.32.2) (2026-12-11)

### Bug Fixes

- **export:** read extended collection values from Figma, show export warnings ([5e38940](https://github.com/tokens-bruecke/figma-plugin/commit/5e38940cbc21a35d4c824ef46cdec2ab15747548)), closes [#94](https://github.com/tokens-bruecke/figma-plugin/issues/94)

## [3.32.1](https://github.com/tokens-bruecke/figma-plugin/compare/v3.32.0...v3.32.1) (2026-11-25)

### Bug Fixes

- export font weights scoped with FONT_VARIATIONS as fontWeight ([53dd9cf](https://github.com/tokens-bruecke/figma-plugin/commit/53dd9cfb047656cc07c800de9051131aceea9dfd)), closes [#180](https://github.com/tokens-bruecke/figma-plugin/issues/180)

## [3.32.0](https://github.com/tokens-bruecke/figma-plugin/compare/v3.31.0...v3.32.0) (2026-11-20)

### Features

- count output and Graph tab opens ([239947c](https://github.com/tokens-bruecke/figma-plugin/commit/239947c6220f6d6aa1ba359285efc7197211ef29))

## [3.31.0](https://github.com/tokens-bruecke/figma-plugin/compare/v3.30.0...v3.31.0) (2026-11-20)

### Features

- Graph tab with a zoomable token alias graph ([c2e827c](https://github.com/tokens-bruecke/figma-plugin/commit/c2e827c6886ad87a86735a401863ff8972742b80))

### Bug Fixes

- zoom to fit leaves room for the output's Update bar ([88dba5a](https://github.com/tokens-bruecke/figma-plugin/commit/88dba5a15f62cacb1e00f490b2075b2932360029))

### Performance Improvements

- pan, zoom and hover the graph without re-rendering every card ([22e8ffe](https://github.com/tokens-bruecke/figma-plugin/commit/22e8ffef9cdf8a591c9af9b9658d6dbc3e69d0dc))

## [3.30.0](https://github.com/tokens-bruecke/figma-plugin/compare/v3.29.0...v3.30.0) (2026-11-20)

### Features

- **plugin:** All / To push as react-figma-ui's SegmentedControl ([4036c0c](https://github.com/tokens-bruecke/figma-plugin/commit/4036c0c89174c6c626cdea021ca4905045c19fcf))
- **plugin:** collapse all / expand all in the Output preview ([1200296](https://github.com/tokens-bruecke/figma-plugin/commit/1200296bb039592c4752157cc77db3721895d96f)), closes [#160](https://github.com/tokens-bruecke/figma-plugin/issues/160)
- **plugin:** show only the collections a push commits in the Output preview ([425753c](https://github.com/tokens-bruecke/figma-plugin/commit/425753c5ac56aede74a7e93b24eb1d2d258710d0)), closes [#160](https://github.com/tokens-bruecke/figma-plugin/issues/160)

## [3.29.0](https://github.com/tokens-bruecke/figma-plugin/compare/v3.28.0...v3.29.0) (2026-11-19)

### Features

- **plugin:** a **…** button next to **Download JSON** opens **Download settings**, where **File name** sets the name of the download. `brand` downloads as `brand.json`, and a split export as `brand.zip`, with the files inside keeping their `{Collection}.tokens.json` names. The name is saved in the profile and shared with it; an empty one keeps `design.tokens`. Pushes and the CLI are unchanged ([#159](https://github.com/tokens-bruecke/figma-plugin/issues/159)) ([#165](https://github.com/tokens-bruecke/figma-plugin/pull/165))

### Documentation

- **docs:** the Settings page describes the download file name, with a screenshot of Download settings ([#165](https://github.com/tokens-bruecke/figma-plugin/pull/165))

Thanks to [@eduaugustus](https://github.com/eduaugustus) for asking for a custom file name in [#159](https://github.com/tokens-bruecke/figma-plugin/issues/159).

## [3.28.0](https://github.com/tokens-bruecke/figma-plugin/compare/v3.27.0...v3.28.0) (2026-11-19)

### Features

- **plugin:** the main view has **Export** and **Import** tabs. Under **Pull from server**, the Import tab lists the servers of the profile, and the ↻ button of a server reads the tokens a push writes and imports them into the variables, after a confirmation that names the files and collections. GitHub and GitLab read every file of a split export in one import, so aliases between files resolve in any order; JSONBin and custom URLs read their JSON. Collections unchecked in the collection picker aren't read. **Import from JSON file** moved to the same tab. Pulls run in Figma Design only, not in Dev Mode ([#158](https://github.com/tokens-bruecke/figma-plugin/issues/158)) ([#161](https://github.com/tokens-bruecke/figma-plugin/pull/161))
- **plugin:** a server can be set to **Use for pulling only** or **Use for pushing only**. A server added on the Import tab only pulls, so a read-only access token or a URL that only serves JSON works without failing pushes ([#161](https://github.com/tokens-bruecke/figma-plugin/pull/161))

### Bug fixes

- **import:** tokens exported with **Include Figma metadata** bring back the code syntax of each platform, and empty `scopes` hide the variable from every picker again, so a file round-trips to another file unchanged ([#162](https://github.com/tokens-bruecke/figma-plugin/pull/162))
- **plugin:** a window height set with the resizer stays when you switch tabs, and a view shorter than it fits its content instead of leaving empty space below ([#161](https://github.com/tokens-bruecke/figma-plugin/pull/161))

### Behaviour changes

- **plugin:** the anonymous usage counts also note pulls and failed pulls by server type, and opening the Import tab. The privacy page lists every event ([#161](https://github.com/tokens-bruecke/figma-plugin/pull/161)) ([#163](https://github.com/tokens-bruecke/figma-plugin/pull/163))

### Documentation

- **docs:** the Push to server page describes pulling, with screenshots of the Import tab. The import, Figma metadata and window height sections are updated ([#161](https://github.com/tokens-bruecke/figma-plugin/pull/161)) ([#163](https://github.com/tokens-bruecke/figma-plugin/pull/163))

Thanks to [@eduaugustus](https://github.com/eduaugustus) for asking for pulls in [#158](https://github.com/tokens-bruecke/figma-plugin/issues/158) and testing the preview build against GitLab.

## [3.27.0](https://github.com/tokens-bruecke/figma-plugin/compare/v3.26.0...v3.27.0) (2026-11-16)

### Features

- **plugin:** with "Split collections" or "Split modes" on, a **Collections** row under the servers opens a list of the file's collections. GitHub, GitHub PR, GitLab and GitLab MR only commit the files of the checked ones, and the files of unchecked collections stay in the repository as they are. All collections are checked by default, the selection is saved in the profile, and the button says e.g. **Push 2 of 3 collections** when some are left out. Downloads, JSONBin, custom URLs and the CLI always include every collection ([#150](https://github.com/tokens-bruecke/figma-plugin/issues/150)) ([dc0eefb](https://github.com/tokens-bruecke/figma-plugin/commit/dc0eefbc662c518430a181c3477436c9841953cc))

### Behaviour changes

- **plugin:** the anonymous usage counts also note when the plugin opens in Dev Mode, when **Test connection** runs, when a Git push leaves collections out, and when a profile is shared, shared again, unshared, added from the file or updated from it. The privacy page lists every event ([9c96bdd](https://github.com/tokens-bruecke/figma-plugin/commit/9c96bddf00a6f949c35ffb353a923c319fe20197))

### Documentation

- **docs:** the Push to server page describes the collection picker, with screenshots of the Collections row and page ([#150](https://github.com/tokens-bruecke/figma-plugin/issues/150)) ([dc0eefb](https://github.com/tokens-bruecke/figma-plugin/commit/dc0eefbc662c518430a181c3477436c9841953cc)) ([054cdae](https://github.com/tokens-bruecke/figma-plugin/commit/054cdae19ebe0c788363cb2957e4cc5042d32151))

Thanks to [@eduaugustus](https://github.com/eduaugustus) for suggesting the collection picker in [#150](https://github.com/tokens-bruecke/figma-plugin/issues/150).

## [3.26.0](https://github.com/tokens-bruecke/figma-plugin/compare/v3.25.0...v3.26.0) (2026-11-15)

### Features

- **plugin:** **GitLab MR** commits the tokens to a separate branch and opens a merge request into the target branch, or updates the open one, so the target branch can stay protected. The branch is reset on every push, so the merge request only shows the token changes. Test connection, shared profiles and the server list support it like the other servers ([#149](https://github.com/tokens-bruecke/figma-plugin/issues/149)) ([5f7143b](https://github.com/tokens-bruecke/figma-plugin/commit/5f7143be4e36b52858b6d26b266adf34db418bf4))

### Behaviour changes

- **plugin:** in the server menu, GitLab now has the caption _Commit_ and GitLab MR _Merge request_, like the two GitHub servers. Menu captions are faded, so they read as hints next to the name ([#149](https://github.com/tokens-bruecke/figma-plugin/issues/149)) ([#151](https://github.com/tokens-bruecke/figma-plugin/issues/151)) ([1f86dc3](https://github.com/tokens-bruecke/figma-plugin/commit/1f86dc387f6fe4ff3efdcf33af63181d605f8483))

### Bug Fixes

- **plugin:** a profile that holds a server from a newer plugin version no longer stops the plugin from opening. Such servers are not listed or pushed, stay stored for the newer version, and are left out of shared profiles ([#149](https://github.com/tokens-bruecke/figma-plugin/issues/149)) ([e5b1fc8](https://github.com/tokens-bruecke/figma-plugin/commit/e5b1fc8c2e6674c9183102065266e1645fbe5808))

### Documentation

- **docs:** the Push to server page describes GitLab MR, and the GitLab section points to it for protected branches ([#149](https://github.com/tokens-bruecke/figma-plugin/issues/149)) ([5f7143b](https://github.com/tokens-bruecke/figma-plugin/commit/5f7143be4e36b52858b6d26b266adf34db418bf4))

Thanks to [@skraegelin](https://github.com/skraegelin) for [#149](https://github.com/tokens-bruecke/figma-plugin/pull/149).

## [3.25.0](https://github.com/tokens-bruecke/figma-plugin/compare/v3.24.0...v3.25.0) (2026-11-04)

### Features

- **plugin:** the GitHub, GitHub PR, GitLab, JSONBin and Custom URL settings have visible labels, helper text under the fields that need it, and validation. Tokens and keys are masked, and optional fields sit under **More options** ([#146](https://github.com/tokens-bruecke/figma-plugin/issues/146)) ([171d7ce](https://github.com/tokens-bruecke/figma-plugin/commit/171d7ce406b852f4d0ff48d8bcf7cdc527c9b6b6)) ([6a7accc](https://github.com/tokens-bruecke/figma-plugin/commit/6a7accc204fbfc08af661ec7c75616aab267515e))
- **plugin:** **Test connection** checks the token, repository and branch of GitHub, GitHub PR and GitLab with read-only requests, and shows a problem at the field it belongs to ([#146](https://github.com/tokens-bruecke/figma-plugin/issues/146)) ([171d7ce](https://github.com/tokens-bruecke/figma-plugin/commit/171d7ce406b852f4d0ff48d8bcf7cdc527c9b6b6))
- **plugin:** GitHub takes `owner/repository` or a pasted repository URL. GitLab takes the project URL, including self-managed hosts, subgroups and SSH clone URLs. A URL that points at a branch fills in the branch ([#146](https://github.com/tokens-bruecke/figma-plugin/issues/146)) ([171d7ce](https://github.com/tokens-bruecke/figma-plugin/commit/171d7ce406b852f4d0ff48d8bcf7cdc527c9b6b6))
- **plugin:** the server list shows where each server pushes to, e.g. `acme/tokens · main`, and a click opens its settings ([#146](https://github.com/tokens-bruecke/figma-plugin/issues/146)) ([171d7ce](https://github.com/tokens-bruecke/figma-plugin/commit/171d7ce406b852f4d0ff48d8bcf7cdc527c9b6b6))
- **plugin:** a JSONBin push with an empty Bin ID creates a bin and saves its ID, so later pushes update the same bin ([#146](https://github.com/tokens-bruecke/figma-plugin/issues/146)) ([171d7ce](https://github.com/tokens-bruecke/figma-plugin/commit/171d7ce406b852f4d0ff48d8bcf7cdc527c9b6b6))

### Behaviour changes

- **plugin:** leaving server settings with unsaved changes asks to save or discard them, and **Remove** asks for confirmation before it deletes the server's settings and secret ([#146](https://github.com/tokens-bruecke/figma-plugin/issues/146)) ([abd62fc](https://github.com/tokens-bruecke/figma-plugin/commit/abd62fcb34c504719ddf6598bc6d71daf4531255))
- **plugin:** with "Split collections" or "Split modes" on, the file path field is labelled **Folder**

### Bug Fixes

- **plugin:** JSONBin errors show the reason JSONBin sends instead of an empty status ([#146](https://github.com/tokens-bruecke/figma-plugin/issues/146)) ([171d7ce](https://github.com/tokens-bruecke/figma-plugin/commit/171d7ce406b852f4d0ff48d8bcf7cdc527c9b6b6))
- **plugin:** toasts spell GitHub and GitLab correctly, and info toasts are tinted so they stand out from the panel ([#146](https://github.com/tokens-bruecke/figma-plugin/issues/146)) ([9c9136e](https://github.com/tokens-bruecke/figma-plugin/commit/9c9136e1b483a3416caa3367e459a92d18fa1299)) ([8b197d8](https://github.com/tokens-bruecke/figma-plugin/commit/8b197d86e7cab09f5ccc9c385be60325ca9ad62f))

### Documentation

- **docs:** the Push to server page describes the new fields ([#146](https://github.com/tokens-bruecke/figma-plugin/issues/146)) ([171d7ce](https://github.com/tokens-bruecke/figma-plugin/commit/171d7ce406b852f4d0ff48d8bcf7cdc527c9b6b6))

Thanks to [@skraegelin](https://github.com/skraegelin) for [#146](https://github.com/tokens-bruecke/figma-plugin/pull/146).

## [3.24.0](https://github.com/tokens-bruecke/figma-plugin/compare/v3.23.1...v3.24.0) (2026-11-02)

### Features

- **export:** with "Include Figma metadata" on, exported styles carry `$extensions.figma.styleId` ([#138](https://github.com/tokens-bruecke/figma-plugin/issues/138)) ([d879673](https://github.com/tokens-bruecke/figma-plugin/commit/d8796735b8e05f321292258bd05d3fe88bfe6357))
- **export:** with "Include Figma metadata" on, a color style with several paints lists all of them, bottom to top, in `$extensions.figma.paints` (type, visibility, opacity, blend mode, and the color, gradient stops or image hash) ([#138](https://github.com/tokens-bruecke/figma-plugin/issues/138)) ([7707a77](https://github.com/tokens-bruecke/figma-plugin/commit/7707a77d0cc0652b70485ae9409cb520300d9390))

### Behaviour changes

- **export:** a color style with several paints takes its `$value` from the top visible solid or gradient paint, as Figma draws it. With metadata off, the export warns about the paints it left out.

### Bug Fixes

- **export:** color aliases with opacity keep their Figma metadata ([#138](https://github.com/tokens-bruecke/figma-plugin/issues/138)) ([c3020d2](https://github.com/tokens-bruecke/figma-plugin/commit/c3020d2fb4ef9448d2eacd2f0d8f3186b8e0d341))

Thanks to [@sojotype](https://github.com/sojotype) for [#138](https://github.com/tokens-bruecke/figma-plugin/pull/138).

## [3.23.1](https://github.com/tokens-bruecke/figma-plugin/compare/v3.23.0...v3.23.1) (2026-10-28)

### Documentation

- **docs:** the documentation moved from the README to a site, [tokens-bruecke.github.io/figma-plugin](https://tokens-bruecke.github.io/figma-plugin/), with screenshots of the current plugin in light and dark and pages for Dev Mode and shared profiles ([#139](https://github.com/tokens-bruecke/figma-plugin/issues/139)) ([13518a4](https://github.com/tokens-bruecke/figma-plugin/commit/13518a47ea95df85f7390ba5e8006fa8101c12fb))
- **plugin:** the Documentation link opens the docs site. **cli:** `--help` links to the CLI docs ([#139](https://github.com/tokens-bruecke/figma-plugin/issues/139)) ([13518a4](https://github.com/tokens-bruecke/figma-plugin/commit/13518a47ea95df85f7390ba5e8006fa8101c12fb))
- **docs:** the site publishes `llms.txt`, `llms-full.txt` and `llms-small.txt` for AI agents, and the `llms.txt` in the npm package points to them ([#142](https://github.com/tokens-bruecke/figma-plugin/issues/142)) ([19f2ed6](https://github.com/tokens-bruecke/figma-plugin/commit/19f2ed689f8baffa9982a66b4368bfeac1cce630))

### Bug Fixes

- **plugin:** align the shared profile Update banner with the panel ([#144](https://github.com/tokens-bruecke/figma-plugin/issues/144)) ([986828e](https://github.com/tokens-bruecke/figma-plugin/commit/986828e3d462d7f9e1fb97c0dc7306dfe5f48184))

## [3.23.0](https://github.com/tokens-bruecke/figma-plugin/compare/v3.22.0...v3.23.0) (2026-10-28)

### Features

- **plugin:** run in Dev Mode and share profiles in the file without credentials ([2bf5332](https://github.com/tokens-bruecke/figma-plugin/commit/2bf53328d3f6ae106dff61806ce39ed3c6b48139))

### Bug Fixes

- **plugin:** align the shared-profile note with the buttons and make it easier to read ([9dd7ad1](https://github.com/tokens-bruecke/figma-plugin/commit/9dd7ad199ddd9c8565645b7d2fb5d41e66d3c281))
- **plugin:** never share the Custom URL, link shared profiles after saving ([d35e5e7](https://github.com/tokens-bruecke/figma-plugin/commit/d35e5e77f0538587f55951ba32e48abba2b1e645))

## [3.22.0](https://github.com/tokens-bruecke/figma-plugin/compare/v3.21.0...v3.22.0) (2026-10-28)

### Behaviour changes

- **export:** with DTCG on, a variable named like a group of other variables (`border/brand` next to `border/brand/subtle`) becomes the group's `$root` token, and aliases to it end in `.$root` (DTCG 2025.10 §6.2). The import reads both this and the old shape.
- **export:** `.`, `{` and `}` in a collection name become `-` in its token key (`1. Primitives` → `1- Primitives`), with a warning. The meta keeps the Figma name, so the import maps it back.
- **export:** the `hex` fallback of DTCG color objects has 6 digits; the opacity is only in `alpha`. The import still reads 8-digit values.
- **export:** opacity tokens carry `$extensions.figmaScopes` when `includeScopes` is off, so they import as percentages again.
- **cli:** REST mode exports collections hidden from publishing, as the plugin does.

### Bug Fixes

- **export:** fix export, import and REST-mode issues found in real files ([#135](https://github.com/tokens-bruecke/figma-plugin/issues/135)) ([6fe1936](https://github.com/tokens-bruecke/figma-plugin/commit/6fe1936d5b038a69d41cd74dbb41092ee9eb1fa9))

Thanks to [@skraegelin](https://github.com/skraegelin) for [#135](https://github.com/tokens-bruecke/figma-plugin/pull/135).

## [3.21.0](https://github.com/tokens-bruecke/figma-plugin/compare/v3.20.0...v3.21.0) (2026-10-27)

### Features

- **api:** keep warnings out of the console, with an onWarning option ([869cc51](https://github.com/tokens-bruecke/figma-plugin/commit/869cc51c5134b105126edf1f3f8ad49f62de0dd2))

### Behaviour changes

- **api:** `tokens-bruecke/api` no longer prints export warnings (skipped variables and styles, aliases to missing variables, name collisions) to the console. Pass `onWarning` to receive them: `fetchTokens({ …, onWarning })` or `convertTokens(input, options, { onWarning })`. The CLI and the plugin still print them.

### Bug Fixes

- **cli:** export an alias into a hidden collection as `#missing#` ([8f1ac2d](https://github.com/tokens-bruecke/figma-plugin/commit/8f1ac2d2220d4f613223aa08513652bef7baa8ca))
- export bound shadow blur as an alias ([688d568](https://github.com/tokens-bruecke/figma-plugin/commit/688d5684f12e13c9ee47e3ad44c9dc52d36263d0))
- **export:** keep styles separate when their collection is missing ([7249e82](https://github.com/tokens-bruecke/figma-plugin/commit/7249e8239f2d1c9b633b85039bc13baf6788141a))
- **export:** leave the collection out of style aliases with omitCollectionNames ([5346526](https://github.com/tokens-bruecke/figma-plugin/commit/534652616d70549a694b9e8ea4b4c3cb21010d29))
- **export:** skip styles that cannot be exported instead of failing ([fdeb4f3](https://github.com/tokens-bruecke/figma-plugin/commit/fdeb4f36599d46d580293f405fbd17fce93504a5))
- **import:** resolve names with dots and skip tokens of another type ([3692fd7](https://github.com/tokens-bruecke/figma-plugin/commit/3692fd7b17d272b0afc53603f27b43d945804756))
- **import:** write opacity into an existing opacity variable as percent ([3eae585](https://github.com/tokens-bruecke/figma-plugin/commit/3eae5856d719356d0d4bf39e36f9f3202e35b04c))
- **plugin:** accept GitLab hosts with a scheme and owners with subgroups ([f68988f](https://github.com/tokens-bruecke/figma-plugin/commit/f68988fd9c52b43ea659e868e0b344a46d75d56f))
- **plugin:** fill "Add styles to" with the open file's collections ([da444f0](https://github.com/tokens-bruecke/figma-plugin/commit/da444f06543c33f74cd42ac3838d608c363d9011))
- **plugin:** report export, import and push errors in the UI ([ff510fe](https://github.com/tokens-bruecke/figma-plugin/commit/ff510fed70754d77612962634e160ed7936e966b))

Thanks to [@skraegelin](https://github.com/skraegelin), whose fork these fixes come from ([#132](https://github.com/tokens-bruecke/figma-plugin/pull/132)).

## [3.20.0](https://github.com/tokens-bruecke/figma-plugin/compare/v3.19.0...v3.20.0) (2026-10-18)

### Features

- **cli:** print a notice when a newer version is on npm ([01d9fb6](https://github.com/tokens-bruecke/figma-plugin/commit/01d9fb6699ceb6bd4bb6d40d2e3287a1ef193033))

## [3.19.0](https://github.com/tokens-bruecke/figma-plugin/compare/v3.18.0...v3.19.0) (2026-10-14)

### Features

- export FONT_FAMILY-scoped string variables as fontFamily tokens ([78f5d2b](https://github.com/tokens-bruecke/figma-plugin/commit/78f5d2bc37e785b9e64cab3384516e9d27c136e2)), closes [#118](https://github.com/tokens-bruecke/figma-plugin/issues/118)

### Bug Fixes

- **cli:** export REST layout grids like the plugin does ([dda46ff](https://github.com/tokens-bruecke/figma-plugin/commit/dda46ffc8b077b9bcf443887f7dd9005d68f5353))
- **import:** default font scopes only on new variables ([0ae37ed](https://github.com/tokens-bruecke/figma-plugin/commit/0ae37ed626c1308b5f9c96ac2c8cb114a1fee646))
- preserve exact font weight in text styles ([4a63036](https://github.com/tokens-bruecke/figma-plugin/commit/4a63036cfbb4664775c862d9bd6756aea8d5fd75))

## [3.18.0](https://github.com/tokens-bruecke/figma-plugin/compare/v3.17.1...v3.18.0) (2026-10-09)

### Bug Fixes

- **cli:** export the file's own styles, published or not, the same set the plugin exports. This also works for branches. Files with unpublished styles now export more styles than before ([#117](https://github.com/tokens-bruecke/figma-plugin/issues/117), [#121](https://github.com/tokens-bruecke/figma-plugin/issues/121)) ([6e1be9c](https://github.com/tokens-bruecke/figma-plugin/commit/6e1be9cb7912e5bc20f7f7e1a42fb5a10428679b))

## [3.17.1](https://github.com/tokens-bruecke/figma-plugin/compare/v3.17.0...v3.17.1) (2026-10-09)

### Bug Fixes

- **cli:** skip /nodes for style types with no published styles instead of failing with a 400 ([#117](https://github.com/tokens-bruecke/figma-plugin/issues/117), [#119](https://github.com/tokens-bruecke/figma-plugin/issues/119)) ([32dd4d4](https://github.com/tokens-bruecke/figma-plugin/commit/32dd4d4cf236bc39b870474e8551c02aa43a2afa))

## [3.17.0](https://github.com/tokens-bruecke/figma-plugin/compare/v3.16.0...v3.17.0) (2026-10-07)

### Features

- **export:** add the type and angle of gradient styles in `$extensions.gradient` ([#115](https://github.com/tokens-bruecke/figma-plugin/issues/115)) ([0677346](https://github.com/tokens-bruecke/figma-plugin/commit/0677346cc2d2ae84b25046d23e5b397f1534e5d9))

### Bug Fixes

- **cli:** export variable-bound text style fields from the REST API instead of `#missing#` ([#115](https://github.com/tokens-bruecke/figma-plugin/issues/115)) ([6ffc967](https://github.com/tokens-bruecke/figma-plugin/commit/6ffc967f36541098c729922c42ae7613b5f9f95a))
- **cli:** default a shadow spread the REST API leaves out to 0 ([#115](https://github.com/tokens-bruecke/figma-plugin/issues/115)) ([7b79605](https://github.com/tokens-bruecke/figma-plugin/commit/7b796057ff10624a0a63b94be3ce18b26f4fdaaa))
- **gitlab:** fix a typo in the error toast ([#114](https://github.com/tokens-bruecke/figma-plugin/issues/114)) ([ad0f63f](https://github.com/tokens-bruecke/figma-plugin/commit/ad0f63f35821518c0693346a991ae8fdc549a95c))

## [3.16.0](https://github.com/tokens-bruecke/figma-plugin/compare/v3.15.1...v3.16.0) (2026-10-04)

### Features

- **api:** expose the converter as tokens-bruecke/api ([25c340b](https://github.com/tokens-bruecke/figma-plugin/commit/25c340b78c583291bd71c41464a4d0db0012fb9e)), closes [#97](https://github.com/tokens-bruecke/figma-plugin/issues/97)

### Bug Fixes

- **api:** reject styles for REST input and keep deep imports working ([1aacac9](https://github.com/tokens-bruecke/figma-plugin/commit/1aacac9895ed62b813b80eb83fa285353670de05))

## [3.15.1](https://github.com/tokens-bruecke/figma-plugin/compare/v3.15.0...v3.15.1) (2026-10-02)

### Bug Fixes

- **analytics:** send GoatCounter events to the tokens-bruecke site ([af40e2c](https://github.com/tokens-bruecke/figma-plugin/commit/af40e2ce77dccb91b561cb5b8a6de00a0cc33b7a))

## [3.15.0](https://github.com/tokens-bruecke/figma-plugin/compare/v3.14.2...v3.15.0) (2026-10-02)

### Features

- **export:** make export deterministic ([#98](https://github.com/tokens-bruecke/figma-plugin/issues/98)) ([3c0bcf4](https://github.com/tokens-bruecke/figma-plugin/commit/3c0bcf4d98c6f6ea22af335c6af498316d743f86))

## [3.14.2](https://github.com/tokens-bruecke/figma-plugin/compare/v3.14.1...v3.14.2) (2026-10-02)

### Bug Fixes

- **cli:** merge included styles with defaults and check --stdout against the config ([89dc063](https://github.com/tokens-bruecke/figma-plugin/commit/89dc063c9408e462f6a07426f6182a64f022e529))

## [3.14.1](https://github.com/tokens-bruecke/figma-plugin/compare/v3.14.0...v3.14.1) (2026-10-02)

### Bug Fixes

- **import:** scale RGBA object colors from 0-255 to 0-1 ([1592922](https://github.com/tokens-bruecke/figma-plugin/commit/1592922779b6456996aa8b98b3488b2eb41bbe45))

## [3.14.0](https://github.com/tokens-bruecke/figma-plugin/compare/v3.13.1...v3.14.0) (2026-10-02)

### Features

- **color:** import color aliases with opacity now that Figma allows it ([c225d06](https://github.com/tokens-bruecke/figma-plugin/commit/c225d062727d1ab991322df68c3ff0e8d13b98b2)), closes [figma/plugin-typings#375](https://github.com/figma/plugin-typings/issues/375)

## [3.13.1](https://github.com/tokens-bruecke/figma-plugin/compare/v3.13.0...v3.13.1) (2026-10-02)

### Bug Fixes

- **cli:** read FONT_STYLE on number variables as FONT_WEIGHT ([#96](https://github.com/tokens-bruecke/figma-plugin/issues/96)) ([18a260d](https://github.com/tokens-bruecke/figma-plugin/commit/18a260d9dcd8725b32d58b4f1ee7c9964f9e1c87))

## [3.13.0](https://github.com/tokens-bruecke/figma-plugin/compare/v3.12.2...v3.13.0) (2026-10-02)

### Features

- **export:** support extended collections ([#95](https://github.com/tokens-bruecke/figma-plugin/issues/95)) ([adfb796](https://github.com/tokens-bruecke/figma-plugin/commit/adfb79669f69db31878ade89769edb6b97847a6d)), closes [#94](https://github.com/tokens-bruecke/figma-plugin/issues/94)

## [3.12.2](https://github.com/tokens-bruecke/figma-plugin/compare/v3.12.0...v3.12.2) (2026-09-17)

### Bug Fixes

- **color:** support the { color, opacity } shape of composed colors ([d486243](https://github.com/tokens-bruecke/figma-plugin/commit/d486243d62e1ea3ea960e77056bdc1c95e7dd770)), closes [#91](https://github.com/tokens-bruecke/figma-plugin/issues/91)
- **export:** keep exporting when a color variable has an unknown shape ([0a0ba67](https://github.com/tokens-bruecke/figma-plugin/commit/0a0ba670660d7531a85af27bd5152f6213d5fcdc)), closes [#91](https://github.com/tokens-bruecke/figma-plugin/issues/91)

## [3.12.0](https://github.com/tokens-bruecke/figma-plugin/compare/v3.10.0...v3.12.0) (2026-09-08)

### Features

- **color:** export color aliases with a separate opacity as composed values ([c2451b7](https://github.com/tokens-bruecke/figma-plugin/commit/c2451b7a8e04ab356be66a583007e987b03088f2)), closes [#91](https://github.com/tokens-bruecke/figma-plugin/issues/91)
- **import:** write composed colors back to Figma ([4b3e152](https://github.com/tokens-bruecke/figma-plugin/commit/4b3e1526c7013b1213f22758debe4db1f4de8108)), closes [#91](https://github.com/tokens-bruecke/figma-plugin/issues/91)

### Bug Fixes

- **import:** report composed colors this Figma version cannot write ([0578075](https://github.com/tokens-bruecke/figma-plugin/commit/0578075c91ace03408eb87041e7f8dd2e6c088da)), closes [figma/plugin-typings#375](https://github.com/figma/plugin-typings/issues/375)
- **motion:** round-trip named easings and skip scopes on motion variables ([72985de](https://github.com/tokens-bruecke/figma-plugin/commit/72985ded7fdb64ae290725d9894e2e026f21106d))

## [3.10.0](https://github.com/tokens-bruecke/figma-plugin/compare/v3.9.0...v3.10.0) (2026-09-05)

### Features

- **analytics:** count anonymous usage events with GoatCounter ([e34eb7e](https://github.com/tokens-bruecke/figma-plugin/commit/e34eb7e3231e1ab048bd8128386c50b447ad0899))

## [3.9.0](https://github.com/tokens-bruecke/figma-plugin/compare/v3.8.1...v3.9.0) (2026-09-05)

### Features

- **servers:** show a link to the GitHub Pull Request after pushing ([67562e2](https://github.com/tokens-bruecke/figma-plugin/commit/67562e21286a6d69227f57675b3b0a1191d3994b))

### Bug Fixes

- **ci:** generate the CHANGELOG section when the release tag is on a merge commit ([ce0a628](https://github.com/tokens-bruecke/figma-plugin/commit/ce0a628354d9f8a811ea1bf809454f7688f8b802))

## [3.8.1](https://github.com/tokens-bruecke/figma-plugin/compare/v3.7.0...v3.8.1) (2026-09-05)

### Features

- **motion:** export TIMING and EASING variables as DTCG motion tokens ([4b130c8](https://github.com/tokens-bruecke/figma-plugin/commit/4b130c8e97713d12534f241e6a6d53963a96937b)), closes [#85](https://github.com/tokens-bruecke/figma-plugin/issues/85)

### Bug Fixes

- **profiles:** stop startup race that wiped stored profiles and server settings ([6b37c18](https://github.com/tokens-bruecke/figma-plugin/commit/6b37c184a533b379693cea233a256534e61bd694))

## [3.7.0](https://github.com/tokens-bruecke/figma-plugin/compare/v3.6.0...v3.7.0) (2026-08-22)

### Features

- **servers:** commit split token files to Github and Gitlab ([f3ba2b4](https://github.com/tokens-bruecke/figma-plugin/commit/f3ba2b4c5c8dc0593a918ab46a2c68f813314729))

## [3.6.0](https://github.com/tokens-bruecke/figma-plugin/compare/v3.5.0...v3.6.0) (2026-08-21)

### Features

- **cli:** add an interactive `init` command ([7752a58](https://github.com/tokens-bruecke/figma-plugin/commit/7752a580f14461dde5027ccb30573638ae4d5609))
- **cli:** keyboard navigation for the init prompts ([4a839bc](https://github.com/tokens-bruecke/figma-plugin/commit/4a839bc07fae8acd77a08d38edf320a75c4c480f))

### Bug Fixes

- **ci:** generate the release CHANGELOG section that -r 1 silently skipped ([e116963](https://github.com/tokens-bruecke/figma-plugin/commit/e116963d0ceb82a738635bf15b627c0a5a5df956))
- **ci:** publish to npm via trusted publishing (OIDC) ([3775e31](https://github.com/tokens-bruecke/figma-plugin/commit/3775e31744e33f7442d143ebf36dfe4e13403301))

# Changelog

## [3.5.0](https://github.com/tokens-bruecke/figma-plugin/compare/v3.4.4...v3.5.0) (2026-08-21)

### Features

- **cli:** add --input to transform a local tokens snapshot ([6fa80be](https://github.com/tokens-bruecke/figma-plugin/commit/6fa80be2ea3b83984bd751ef4d1317a517c121e7))

### Bug Fixes

- **cli:** keep --stdout output parseable when color styles are included ([717824f](https://github.com/tokens-bruecke/figma-plugin/commit/717824f0c34dec5b9dfdffe792d2b7a600fb5689))

## [3.4.4](https://github.com/tokens-bruecke/figma-plugin/compare/v3.4.3...v3.4.4) (2026-08-20)

### Bug Fixes

- **cli:** preserve variable aliases on bound color styles ([d93415f](https://github.com/tokens-bruecke/figma-plugin/commit/d93415fc6912e710077952c8e07ad8afa875dec1))

## [3.4.3](https://github.com/tokens-bruecke/figma-plugin/compare/v3.4.2...v3.4.3) (2026-07-20)

## [3.4.2](https://github.com/tokens-bruecke/figma-plugin/compare/v3.4.1...v3.4.2) (2026-07-18)

## [3.4.1](https://github.com/tokens-bruecke/figma-plugin/compare/v3.4.0...v3.4.1) (2026-07-17)

### Bug Fixes

- variables silently missing from export when a variable has the same name as a group ([#83](https://github.com/tokens-bruecke/figma-plugin/issues/83)) ([5c5acd3](https://github.com/tokens-bruecke/figma-plugin/commit/5c5acd377985a5820a1524b5475c538d103eb271))

## [3.4.0](https://github.com/tokens-bruecke/figma-plugin/compare/v3.3.1...v3.4.0) (2026-07-13)

### Features

- **cli:** support FIGMA\_\* env vars and add docs epilogue to --help ([127b272](https://github.com/tokens-bruecke/figma-plugin/commit/127b27258c886677ceaf69ade5b64a267d7f2ea1))

## [3.3.1](https://github.com/tokens-bruecke/figma-plugin/compare/v3.3.0...v3.3.1) (2026-07-13)

### Bug Fixes

- **cli:** restore shebang in bundled bin so npx tokens-bruecke is executable ([d29a53e](https://github.com/tokens-bruecke/figma-plugin/commit/d29a53e9fd42320966c4f3cee096cc735d72afed))

## [3.3.0](https://github.com/tokens-bruecke/figma-plugin/compare/v3.2.0...v3.3.0) (2026-07-13)

### Features

- **cli:** add --stdout/--quiet flags, agent skill, llms.txt and config JSON schema ([94f6b71](https://github.com/tokens-bruecke/figma-plugin/commit/94f6b71de5ca30de87865a57f0f91bbdffd6a3cf))

### Bug Fixes

- import variables ([0a61725](https://github.com/tokens-bruecke/figma-plugin/commit/0a61725b49c7a5cd7a0f6799717675d56078ce10))

## [3.2.0](https://github.com/tokens-bruecke/figma-plugin/compare/v3.1.0...v3.2.0) (2026-07-11)

### Features

- new code preview ([46206ff](https://github.com/tokens-bruecke/figma-plugin/commit/46206ff618455881d819a0cdcd243958c1bb93be))

## [3.1.0](https://github.com/tokens-bruecke/figma-plugin/compare/v3.0.0...v3.1.0) (2026-07-11)

### Features

- sort variables by collection order ([1ef8b7b](https://github.com/tokens-bruecke/figma-plugin/commit/1ef8b7b8683bf2ae5ddbc1e81ae4fc3875efb652))

## [3.0.0](https://github.com/tokens-bruecke/figma-plugin/compare/v2.19.0...v3.0.0) (2026-07-11)

### Features

- support DTCG 2025.10 export format ([332882d](https://github.com/tokens-bruecke/figma-plugin/commit/332882dbf95e0aaf792ef4d50f14d1b97d92f5e9))

## [2.19.0](https://github.com/tokens-bruecke/figma-plugin/compare/v2.18.4...v2.19.0) (2026-06-29)

### Features

- add support for DTCG 2025.10 color value objects ([956155c](https://github.com/tokens-bruecke/figma-plugin/commit/956155c02d6b66ba92e7678d6dbbfad58ea5bfc3))

### Bug Fixes

- add default case to color format switch ([aa56614](https://github.com/tokens-bruecke/figma-plugin/commit/aa56614e7386d01e76261b4f0c520df6be33a155))
- drop "Object" from labels ([02fe4f5](https://github.com/tokens-bruecke/figma-plugin/commit/02fe4f586575f8adb896910435cb4d531d77fb34))

### Miscellaneous

- update README to address changes to font weight ([6133ad5](https://github.com/tokens-bruecke/figma-plugin/commit/6133ad51b2383dc2efe5a134aefbb9e62cb3fd41))

## [2.18.4](https://github.com/tokens-bruecke/figma-plugin/compare/v2.18.3...v2.18.4) (2026-06-25)

### Bug Fixes

- correct typo in normalizeRGBAColor module ([b50399b](https://github.com/tokens-bruecke/figma-plugin/commit/b50399bfac4cdaa8d7b370a80087823500810c64))
- add missing file ([127fdca](https://github.com/tokens-bruecke/figma-plugin/commit/127fdca53338c6df35d7deef2b163c86d2130a1b))

## [2.18.3](https://github.com/tokens-bruecke/figma-plugin/compare/v2.18.2...v2.18.3) (2026-06-25)

### Bug Fixes

- set type and value properly for font weights ([0f2ca65](https://github.com/tokens-bruecke/figma-plugin/commit/0f2ca652defa57190b3ee35c6e62ec1509e46560))

## [2.18.2](https://github.com/tokens-bruecke/figma-plugin/compare/v2.18.1...v2.18.2) (2026-06-11)

### Miscellaneous

- change plugin name ([c17a42a](https://github.com/tokens-bruecke/figma-plugin/commit/c17a42a5c3ffa09f4553d1c71411ab3ef9ff0dbd))

## [2.18.1](https://github.com/tokens-bruecke/figma-plugin/compare/v2.18.0...v2.18.1) (2026-06-08)

### Bug Fixes

- collection key in exported token files ([3a6476f](https://github.com/tokens-bruecke/figma-plugin/commit/3a6476f185579b07e3af2ea650c7bddd758f975e))

## [2.18.0](https://github.com/tokens-bruecke/figma-plugin/compare/v2.17.0...v2.18.0) (2026-06-07)

### Features

- add split-by-mode export option ([e3aeb16](https://github.com/tokens-bruecke/figma-plugin/commit/e3aeb1604ab4acf0a6a52c87144f639faabf6798))

## [2.17.0](https://github.com/tokens-bruecke/figma-plugin/compare/v2.16.4...v2.17.0) (2026-06-07)

### Miscellaneous

- move all settings into a view ([d18bf11](https://github.com/tokens-bruecke/figma-plugin/commit/d18bf11dde0d24c5edb7a2d587e237c78adbd15f))

## [2.16.4](https://github.com/tokens-bruecke/figma-plugin/compare/v2.16.3...v2.16.4) (2026-05-21)

### Features

- include variable collection names in export metadata ([4b78417](https://github.com/tokens-bruecke/figma-plugin/commit/4b78417a7ba77da676d042d729d4c7435f1eaec0))

## [2.16.3](https://github.com/tokens-bruecke/figma-plugin/compare/v2.16.2...v2.16.3) (2026-05-11)

### Bug Fixes

- enable useDTCGKeys for CLI ([f2425ea](https://github.com/tokens-bruecke/figma-plugin/commit/f2425eab63e3768157030e298de02a02619595de))

## [2.16.2](https://github.com/tokens-bruecke/figma-plugin/compare/v2.16.1...v2.16.2) (2026-05-11)

### Bug Fixes

- enable DTCG keys by default ([1cd28ec](https://github.com/tokens-bruecke/figma-plugin/commit/1cd28ec54e5ca1131c93d8a43f567fa60876d769))

### Miscellaneous

- **ci:** fix changelog push on release workflow ([43fe0b7](https://github.com/tokens-bruecke/figma-plugin/commit/43fe0b78506fa16e2cec560c2a085ad6af0b47ed))

## [2.16.1](https://github.com/tokens-bruecke/figma-plugin/compare/v2.16.0...v2.16.1) (2026-05-11)

### Bug Fixes

- create new profile defaults ([3cefa76](https://github.com/tokens-bruecke/figma-plugin/commit/3cefa7643f58fb0c3f44ba87a84bde6083e96c54))
- drop legacy profile support and fix style inputs ([00e2718](https://github.com/tokens-bruecke/figma-plugin/commit/00e27181ffd7006469039e24836938a29657aa28))

## [2.16.0](https://github.com/tokens-bruecke/figma-plugin/compare/2.15.1...v2.16.0) (2026-05-11)

### Miscellaneous

- drop legacy profile support and fix style inputs ([acb8ef5](https://github.com/tokens-bruecke/figma-plugin/commit/acb8ef5e8f303410ad0b30b63fafc455bed84630))

## [2.15.1](https://github.com/tokens-bruecke/figma-plugin/compare/2.15.0...2.15.1) (2026-05-10)

### Miscellaneous

- swap buttons order ([8b19085](https://github.com/tokens-bruecke/figma-plugin/commit/8b1908519eee5a2003cd03ba422cf1ae691cf66a))
- update README ([6c6a752](https://github.com/tokens-bruecke/figma-plugin/commit/6c6a752e697c20ea5cd26674b835a0b354aa047c))

## [2.15.0](https://github.com/tokens-bruecke/figma-plugin/compare/v2.14.5...2.15.0) (2026-05-10)

### Features

- add multiple accounts ([002d972](https://github.com/tokens-bruecke/figma-plugin/commit/002d97293cba7e9fa7fdbba8c579d4e9ab4986f0))

### Bug Fixes

- fix multi-profile layout ([3dec5fe](https://github.com/tokens-bruecke/figma-plugin/commit/3dec5fef66b82f28622a43a0f02bfd613fe21bb7))

## [2.14.5](https://github.com/tokens-bruecke/figma-plugin/compare/v2.14.4...v2.14.5) (2026-04-26)

### Miscellaneous

- fix README misalignments and stale URLs in config ([48e68c8](https://github.com/tokens-bruecke/figma-plugin/commit/48e68c88cf1421ce2ef1b41c2719c9cd12dd776e))

## [2.14.4](https://github.com/tokens-bruecke/figma-plugin/compare/v2.14.3...v2.14.4) (2026-04-26)

### Bug Fixes

- **textStyles:** prioritize bound variables for fontWeight and fontStyle ([3d2df3e](https://github.com/tokens-bruecke/figma-plugin/commit/3d2df3e31bc0d14feab747992ef46a17afc47c6b))

## [2.14.3](https://github.com/tokens-bruecke/figma-plugin/compare/v2.14.2...v2.14.3) (2026-04-21)

### Miscellaneous

- **ci:** update release workflow ([09c4253](https://github.com/tokens-bruecke/figma-plugin/commit/09c42537d75863128fb9c1713910c8b38378b6cd))

## [2.14.2](https://github.com/tokens-bruecke/figma-plugin/compare/v2.14.1...v2.14.2) (2026-04-21)

### Miscellaneous

- add CONTRIBUTING.md ([dd86530](https://github.com/tokens-bruecke/figma-plugin/commit/dd865308c6123a7e63b72296640b67d2f7a24db9))

## [2.14.1](https://github.com/tokens-bruecke/figma-plugin/compare/v2.14.0...v2.14.1) (2026-04-19)

### Miscellaneous

- add 'omit collection names' option docs ([753fdb9](https://github.com/tokens-bruecke/figma-plugin/commit/753fdb95ef241d135f33193aab2091db1c4fb8be))

## [2.14.0](https://github.com/tokens-bruecke/figma-plugin/compare/v2.11.4...v2.14.0) (2026-04-19)

### Features

- add resizable plugin window with drag handle ([3c67366](https://github.com/tokens-bruecke/figma-plugin/commit/3c6736682523a6e7a64aaf633229f673f8582799))
- add option to omit collection names as top-level groups ([ac7ebd6](https://github.com/tokens-bruecke/figma-plugin/commit/ac7ebd6b47f20f07bf630e08460f03452bf725e6)), closes [#21](https://github.com/tokens-bruecke/figma-plugin/issues/21)

### Miscellaneous

- upgrade TypeScript to 6.x and fix type errors ([5980d51](https://github.com/tokens-bruecke/figma-plugin/commit/5980d511508fb731f94c59bfab56fe7ac293ba25))
- replace relative imports with path aliases ([5fbaaee](https://github.com/tokens-bruecke/figma-plugin/commit/5fbaaee8a9a2a5009ef599794ffb9b43da15cae9))
- update README link to plugin types ([86aa2e7](https://github.com/tokens-bruecke/figma-plugin/commit/86aa2e72693b0f10371a005e9d144c6f13d403fe))

## [2.11.4](https://github.com/tokens-bruecke/figma-plugin/compare/v2.11.3...v2.11.4) (2026-04-10)

### Features

- add "scopes" support on import ([f4060ee](https://github.com/tokens-bruecke/figma-plugin/commit/f4060ee4a08568e704942e93ad506d6d97e2e8f3))

### Miscellaneous

- validate token scopes and add tests ([621a767](https://github.com/tokens-bruecke/figma-plugin/commit/621a767d6f8204ebf969233fd452ac49c79affdc))

## [2.11.3](https://github.com/tokens-bruecke/figma-plugin/compare/v2.11.2...v2.11.3) (2026-03-30)

### Miscellaneous

- maintenance release, no user-facing changes

## [2.11.2](https://github.com/tokens-bruecke/figma-plugin/compare/v2.11.1...v2.11.2) (2026-03-30)

### Features

- wrap collection tokens under top-level collection name key when splitting by collection ([272175e](https://github.com/tokens-bruecke/figma-plugin/commit/272175e79228daec2e7722a926f775fb5fc151cc))

## [2.11.1](https://github.com/tokens-bruecke/figma-plugin/compare/v2.11.0...v2.11.1) (2026-03-28)

### Bug Fixes

- **normalizeType:** return `string` instead of `dimension` for percentage opacity ([52085c6](https://github.com/tokens-bruecke/figma-plugin/commit/52085c63d50809f9a25a86c6fad9a26fbfd67427))

## [2.11.0](https://github.com/tokens-bruecke/figma-plugin/compare/v2.10.0...v2.11.0) (2026-03-28)

### Features

- split collections into separate files on export ([2e7fcff](https://github.com/tokens-bruecke/figma-plugin/commit/2e7fcffa1f65b37a42c1410f5e79a0403d340b5a)), closes [#17](https://github.com/tokens-bruecke/figma-plugin/issues/17)

### Miscellaneous

- remove trailing whitespace in release.yml ([a3340cc](https://github.com/tokens-bruecke/figma-plugin/commit/a3340cc815a522dcc84f40ba40dd90395c45c647))
- update README and bump version to 2.11.0 ([9b3a332](https://github.com/tokens-bruecke/figma-plugin/commit/9b3a3325dab53c1852ff2914f98ef587bdee791d))

## [2.10.0](https://github.com/tokens-bruecke/figma-plugin/compare/v2.9.4...v2.10.0) (2026-03-28)

### Features

- Add export/import docs and styles warning ([6446d2a](https://github.com/tokens-bruecke/figma-plugin/commit/6446d2ab117f6e5b9270588b886e6903505f36fe))
- **cli:** add --oauth-token flag to support OAuth authentication ([ccbc16e](https://github.com/tokens-bruecke/figma-plugin/commit/ccbc16e931c653d4a1aa345902aada38c71a0af3)), closes [#65](https://github.com/tokens-bruecke/figma-plugin/issues/65)

### Bug Fixes

- import variables ([1d72235](https://github.com/tokens-bruecke/figma-plugin/commit/1d722358b5e714710df3546727fdaba41427c863))

### Miscellaneous

- format CHANGELOG ([0e2e4b0](https://github.com/tokens-bruecke/figma-plugin/commit/0e2e4b0e2fe655451c36bdd7e54f2fffbfeb3a46))

## [2.9.4](https://github.com/tokens-bruecke/figma-plugin/compare/v2.9.3...v2.9.4) (2026-01-13)

### Bug Fixes

- hardcoded style colors into variables ([403c4a5](https://github.com/tokens-bruecke/figma-plugin/commit/403c4a582da3cd7f1d3a4af3654660b84275c9dc))

## [2.9.3](https://github.com/tokens-bruecke/figma-plugin/compare/v2.9.2...v2.9.3) (2025-12-06)

### Bug Fixes

- Remove pnpm version and install options in release workflow ([62ea535](https://github.com/tokens-bruecke/figma-plugin/commit/62ea535c12639ab21b056eb08209fa1115d33920))

## [2.9.2](https://github.com/tokens-bruecke/figma-plugin/compare/v2.9.1...v2.9.2) (2025-12-06)

### Bug Fixes

- Add zip existence check and force artifact upload ([f9d9b4b](https://github.com/tokens-bruecke/figma-plugin/commit/f9d9b4b8aa7b79cb858140fc0fed2e24eca1faca))

## [2.9.1](https://github.com/tokens-bruecke/figma-plugin/compare/v2.9.0...v2.9.1) (2025-12-06)

### Bug Fixes

- Add Release Please configuration files ([dcedd19](https://github.com/tokens-bruecke/figma-plugin/commit/dcedd19dc186bb97bb770af7701be5c8f821f861))

## [2.7.0](https://github.com/tokens-bruecke/figma-plugin/compare/v2.6.2...v2.7.0) (2025-09-21)

### Features

- Add direct new GitHub token URL with "repo" scope ([f2f68f9](https://github.com/tokens-bruecke/figma-plugin/commit/f2f68f91bb20ded52cb193391bf4eeaca0e6d303))
- Add direct new GitHub token URL with "repo" scope ([aea4d98](https://github.com/tokens-bruecke/figma-plugin/commit/aea4d983b99892f28040b919bc79b161fe4e4aa2))

### Bug Fixes

- file path must be URL-encoded for Gitlab API ([369d43f](https://github.com/tokens-bruecke/figma-plugin/commit/369d43fd01d04ea44a810ebcada07a97c5924072))
- URL encode file path for Gitlab API ([6a590b1](https://github.com/tokens-bruecke/figma-plugin/commit/6a590b15966d4b4188d210d6d8a7dcd4ab07884f))

## [2.6.2](https://github.com/tokens-bruecke/figma-plugin/compare/v2.6.1...v2.6.2) (2025-06-01)

### Bug Fixes

- prettier and file formatting ([43bbca5](https://github.com/tokens-bruecke/figma-plugin/commit/43bbca5a922a2d5653704c56b0c2d6e1060855d2))

## [2.6.1](https://github.com/tokens-bruecke/figma-plugin/compare/v2.6.0...v2.6.1) (2025-04-17)

### Bug Fixes

- handle font style value ([77db500](https://github.com/tokens-bruecke/figma-plugin/commit/77db5001285c9bbee3870f88fb0cb77502f3599a))
- handle font style value ([7b284d6](https://github.com/tokens-bruecke/figma-plugin/commit/7b284d6239bb7f0bf7f9283667e38020ecd523db))
- handle font weight value ([5ff1181](https://github.com/tokens-bruecke/figma-plugin/commit/5ff1181d088d01c9dc64338dd610d3ac745d8d90))

## [2.6.0](https://github.com/tokens-bruecke/figma-plugin/compare/2.5.0...v2.6.0) (2025-04-11)

### Bug Fixes

- fix warning about passing float to figma.ui.resize ([3c5702d](https://github.com/tokens-bruecke/figma-plugin/commit/3c5702d253d402f8c0e7b19ea26a4c44b5e59c75))

### Miscellaneous Chores

- release 2.6.0 ([cf525b1](https://github.com/tokens-bruecke/figma-plugin/commit/cf525b148f465bd109fa5f7c73c891a45acc1115))

## 2.5.0

- [Introduce CLI Based tool that uses Figma Rest API](https://github.com/tokens-bruecke/figma-plugin/pull/33) _by [Sylvain Marcadal](https://github.com/r1m)_ (not yet published to NPM)
- [Fix: support font style strings like "Semi Bold"](https://github.com/tokens-bruecke/figma-plugin/pull/36) _by [Peter Lazar](peterlazar1993)_
- [Fix: precision errors for floats](https://github.com/tokens-bruecke/figma-plugin/pull/37) _by [Peter Lazar](peterlazar1993)_

## 2.4.0

- [Add font style support for italic](https://github.com/tokens-bruecke/figma-plugin/pull/35) _by [Sylvain Marcadal](https://github.com/r1m)_
- [Add support for selfhosted gitlab](https://github.com/tokens-bruecke/figma-plugin/pull/34) _by [Sylvain Marcadal](https://github.com/r1m)_

## 2.3.1

- [Fixes dimension type for vars with single scope](https://github.com/tokens-bruecke/figma-plugin/pull/31)

## 2.3.0

- Added `codeSyntax` property to variables. See this PR — [include variable's "codeSyntax" property in exported token json](https://github.com/tokens-bruecke/figma-plugin/pull/28)

## 2.2.3

- Convert `OPACITY` scope to valid value using this formula `value / 100`.

## 2.2.2

- Do not convert the value to PX units if the variable scope is `FONT_WEIGHT`

## 2.2.1

- Added `paragraphSpacing` and `paragraphIndent` to the typography styles

## 2.2.0

- Added aliases handling for typography styles — [Related issue](https://github.com/tokens-bruecke/figma-plugin/issues/24)
- Added aliases handling for effects

## 2.1.4 and 2.1.5

- Fix wrong font weight output. Related PR — [Right the heuristic wrongs](https://github.com/tokens-bruecke/figma-plugin/pull/20). _by [@JeroenRoodIHS](https://github.com/JeroenRoodIHS)_

## 2.1.3

- Fixed font weights to be numbers. Related PR — [Font weights fix - output as numbers (DTCG format)](https://github.com/tokens-bruecke/figma-plugin/pull/22)

## 2.1.2

- Updated the function to generate text styles. Related PR — [Update textStylesToTokens.ts ](https://github.com/tokens-bruecke/figma-plugin/pull/19)

## 2.1.1

- `$meta` tag moved to `$extensions` object. See issue — [$meta is not valid DTCG](https://github.com/tokens-bruecke/figma-plugin/issues/13)

## 2.1.0

- Multiple `Shadow` and `Blur` styles support added. [Link to the PR](https://github.com/tokens-bruecke/figma-plugin/issues/11)

## 2.0.0

- tokens structure was changed. All modes now moved from variable names into `$extensions/modes` object. In order to make it work with [Cobalt](https://cobalt-ui.pages.dev/guides/modes#with-modes). For morre details see this issue — [Multiple collection and modes](https://github.com/tokens-bruecke/figma-plugin/issues/7). Previous implementation didn't work correctly with multiple modes and aliasees.

## 1.6.0

- `value` string for aliases is now optional

## 1.5.0

- Added `GitHub PR` option to the `Push to server` feature
- `Connect server` renamed to `Push to server`
- _Thanks for contribution to [@distolma](https://github.com/distolma)_

## 1.4.0

- Added `warning` type to the `Toast` component
- structure refactoring
- code refactoring
- updated `Github` errors handling
- added `value` to all aliases at the end of the path. Also support for `DTCG` keys format added
- added storage versioning
- updated DTCG format switching
- added `Copy` button for the tokens preview

## 1.3.0

- Functions names refactoring

## 1.2.0

- Updated method to check `VARIABLE_ALIAS` in `normalizeValue` function
- Handle aliases from another files
- Removed the property `aliasPath` from `$extensions` object, since it's not needed anymore

## 1.1.1

- Updated errors handling for GitHub server

## 1.1.0

- `Update` button animation added
- added token types as a separate package

## 1.0.9

- Fixed `line-height` value conversion. It wasn't rounded to the nearest integer.

## 1.0.8

- Fix for [Reference tokens auto-referencing themselves in the exported JSON](https://github.com/PavelLaptev/tokens-bruecke/issues/1)

## 1.0.7

- Code cleanup

## 1.0.6

- WIP [Reference tokens auto-referencing themselves in the exported JSON](https://github.com/PavelLaptev/tokens-bruecke/issues/1)

## 1.0.5

- Allowed to use plugin in files without variables

## 1.0.4

- Fix scopes conversion
- `$meta` info adding order fixed

## 1.0.3

- HEX color fixed
- Alias variables fixed

## 1.0.2

- Fixed RGBA to HEXA conversion
- Added color styles support
- Added basic support for linear and radial gradients

## 1.0.1

- Fixed Aliases handling. Removed `mode` from the alias string if there is only one mode in the collection.

## 1.0.0

- Initial release
