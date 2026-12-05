# Auth0 Universal Login branding

These files style the Auth0 login screen to match the site (DESIGN.md). The page is maroon, the card is cream (`--surface`) with a gold border, and the buttons are maroon pills with cream labels. Links and labels use maroon-soft, focus is cyan, the font is Hind, and the logo is `public/logo.jpg`, served from the live site.

- `branding.json` holds the tenant branding settings (`PATCH /api/v2/branding`).
- `theme.json` holds the full Universal Login theme. A theme PATCH needs every section, so always send the whole file.

Apply them with the [Auth0 CLI](https://github.com/auth0/auth0-cli), logged in to the right tenant (`auth0 tenants list`). Run these from Git Bash:

```sh
auth0 api patch branding --data "$(cat auth0/branding.json)"

# Is there a theme already? 404 or all-null means no.
auth0 api get branding/themes/default

# No theme yet:
auth0 api post branding/themes --data "$(cat auth0/theme.json)"
# Theme exists (use its themeId):
auth0 api patch "branding/themes/<themeId>" --data "$(cat auth0/theme.json)"

auth0 test login   # preview
```

Auth0 keeps no history of themes, so this folder is the record. Change these files first, then apply them again. If the logo URL or the Hind font URL changes, update both files.
