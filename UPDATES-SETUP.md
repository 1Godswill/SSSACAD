# One zip does everything: unpack, build, and tell installed apps about the new version

After the ONE-TIME setup below, every update is just: **upload the full project zip to your main repo.**
GitHub unpacks it, builds the APK, copies the APK + a small `latest.json` to a public "updates" repo, and every
installed app then shows a green "New version available" bar plus an Android notification.

Why two repos: the main repo holds the app's signing key and its password, so keep it **private**.
The second repo, `sssacad-updates`, is **public** and holds only the APK and `latest.json`.

## One-time setup (about 10 minutes, on github.com)
1. **Create the public updates repo.** New repository > name it exactly `sssacad-updates` > **Public** >
   tick **Add a README file** > Create.
2. **Create ONE token** (it lets the build robot write to both repos).
   Profile picture > Settings > Developer settings > Personal access tokens > **Fine-grained tokens** > Generate new token.
   - Token name: `sssacad`. Expiration: the longest offered.
   - Repository access: **Only select repositories** > pick BOTH your main repo AND `sssacad-updates`.
   - Repository permissions: **Contents = Read and write**, and **Workflows = Read and write**.
   - Generate, and copy the token now (GitHub shows it once).
3. **Save the token in the main repo.** Main repo > Settings > Secrets and variables > Actions > **Secrets** tab >
   New repository secret > name `UPDATES_TOKEN`, value = the token.
4. **Paste the workflow once.** Main repo > `.github/workflows/unpack-and-build.yml` > pencil (edit) > select all,
   delete, paste the whole text of `PASTE-UNPACK-WORKFLOW.txt` > Commit.
   (From now on the workflow updates itself from every zip you upload, so you never paste it again.)
5. **Upload this zip** to the main page of the main repo. When the run is green, `sssacad-updates` has a Release and `latest.json`.
6. **Install this APK on every phone by hand, one last time** (older apps do not have the update check built in).

## Every update after that
Change the app, raise the version in `www/version.js` AND `package.json`, put what changed at the top of `CHANGELOG.md`
(that text becomes the "what's new" in the notice), zip the full project, upload the zip. Done.

## Notes
- If you skip step 2's Workflows permission, everything still works except that the workflow file stops updating itself
  (the build log shows a yellow warning); you would paste it by hand when it changes.
- If you skip the token completely, the old behaviour remains: unpack + build, but no update notice.
- Phones show the notice when the app opens, when it returns to the front, and every 20 minutes while the app is open. Admin > App Version has a
  **Check for updates** button for an instant check.
- The first time, Android asks to allow installs from the browser ("Install unknown apps"). Allow it once.
- Never delete the keystore in the main repo: it is what lets new APKs install over the old app.
