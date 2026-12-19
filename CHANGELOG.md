# Changelog

## 3.30.0 — Rename subjects

- **Score Entry > Rename (new):** pick a subject and tap **✎ Rename**, type the new name (for example English to English Language) and save. In **Arrange subjects** every subject also has a ✎ button.
- The new name is used everywhere at once: the subject list, report sheets, broadsheets, the class report, Excel exports and Analysis. The subject keeps its place in the order.
- All scores already entered (every term) and every pupil's "Not taking" tick move to the new name, so no positions, totals or averages change.
- A rename is refused, with a message and nothing changed, if the new name is already used by another subject in that class, or if it would change a subject into (or out of) a "Pract..." course while scores exist, because those are marked out of 100 in total.
- The old name is marked as removed so another device that has not synced yet cannot bring it back. Adding the old name again later starts a fresh, empty subject.

## 3.29.0 — Drag to arrange subjects

- **Score Entry > Arrange subjects (new):** tap the button, then hold and drag the dots beside a subject to move it up or down, so the list matches your report booklet. Tap "Done arranging" when finished.
- The order is saved as soon as you drop a subject, and it is the order used in the Score Entry subject list, report sheets, broadsheets, the class report and Excel exports.
- Only the order changes: no subject is added or removed, and no scores, positions or averages are affected. The order syncs to your other devices like any other change.

## 3.28.0 — Marking and rating keys for the early years

- **Creche, Pre-Nursery, Nursery 1 and Nursery 2** now use their own marking and rating key: 70-100 A Excellent, 60-69 B Good, 50-59 C Credit, 45-49 D Poor, 40-44 E V. Poor, 0-39 F Fail.
- It applies everywhere a grade or remark appears for those classes: the report sheet (including its KEYS TO MARKING & RATING line), Score Entry, the class report, Excel exports, the class teacher's suggested comment and the Analysis grade counts.
- **Nursery 3 and every class from Primary 1 upward are unchanged** and keep the previous key (A 80-100, B 70-79, C 60-69, D 50-59, E 40-49, F 0-39).

## 3.27.0 — Totals and averages on the report sheet

- **TOTAL and AVERAGE rows** now sit under the subject table: the total of every Test 1, Test 2 and Exam column and of the Total column, then the same columns averaged over the subjects the pupil takes. In the Annual view the columns are 1st, 2nd and 3rd Term.
- **New summary under the table**, as on the paper report card: GRAND TOTAL (the total expected score: number of subjects taken x 100), ACTUAL SCORE (what the pupil scored), AVERAGE, and POSITION IN CLASS OUT OF the class population.
- Subjects the pupil does not take are left out of every figure; a pupil with no scores yet shows dashes.
- The numbers use the same calculations as before, so the existing Average and Position at the top of the sheet are unchanged.
- Also includes 3.26.3: NO ON ROLL shows the pupil's register number (01, 02, ...).

## 3.26.3 — Number on Roll is now the register number

- On the report sheet, **NO ON ROLL** now shows the pupil's place in the class register (01 for the first name listed, 02 for the second, and so on) instead of the total number of pupils. The class total is still shown under CLASS POPULATION and in POSITION (for example "3 of 25").
- The number follows the register order you set on the Students tab, so it changes if you drag a pupil to a new place.

## 3.26.2 — Phone Back button

- The phone's Back button now steps back inside the app instead of closing it: it hides the keypad, closes pop-ups and previews, leaves Admin sections, and returns from an opened section to the home screen.
- On the home screen (or the class list) the first Back press shows "Press back again to exit"; the app only closes if Back is pressed again within 2 seconds.

## 3.26.1 — Keypad fix

- On touch screens the Score Entry and Register boxes are now read-only, so the phone's own keyboard can no longer open on top of the app's number keypad. Computers keep normal typing.

## 3.26.0 — Number keypad for Score Entry and Register

- Tapping a score box (Test 1, Test 2, Exam) or a Register week box now opens an on-screen number keypad instead of the phone's keyboard: digits 0-9, delete, a down arrow (next pupil, same column), a right arrow (next box; at the end of a row it continues with the next pupil) and Hide.
- Scores and attendance are saved the same way as before, so every limit still applies.

## 3.25.1 — Compact header

- The school card is shorter: tighter line spacing, a smaller logo, and the school name stays on one line (the letters shrink automatically to fit longer names).

## 3.25.0 — New header and School Branding

- **New header:** a rounded school card (logo, name, school levels as bullets, "Report Card System" and version) with a slim date-and-time bar underneath. The sync status ("Synced", "Syncing", "Offline", "Error") now sits at the right of the date bar, and the Install button is a small round button there (only shown in the browser, not in the installed app).
- **Admin > School Branding (new):** upload your own logo, type the school name, and type up to four school levels (for example Creche, Nursery, Primary, Secondary). The header and the class-select screen update at once, and the settings sync to your other devices and are included in backups.
- Report cards, broadsheets and exports still carry the St. Stephen's wording for now.

## 3.24.2 — Tab name kept as Analysis

- The class tab keeps its name, **Analysis**. It shows the new performance design for that class only.

## 3.24.0 — A brighter Performance analysis

- **Admin > Performance** and the class **Analysis** tab have a new look: a gradient summary banner with animated gauges (average, pass rate, grade A–B), colour-coded class leaderboard with medals and a pass-mark line, a boys-vs-girls head-to-head bar, a grade-spread donut, a Top 3 podium, severity tags for pupils needing support, and a weak-to-strong colour heatmap for subjects.
- Progress across terms now has a line chart, with ▲/▼ arrows for improvement or decline.
- Recommendations now carry icons and a count of how many are high priority.
- Printing and Excel exports are unchanged.

## 3.23.2 — Update checks every 20 minutes, Check button always visible

- The installed app now looks for a new version when it opens, when it comes back to the front, and every **20 minutes** while it is open (was every 6 hours). The browser / web-app version also checks every 20 minutes (was 30).
- **Admin > App Version > Check for updates** is now always shown. If the app was built without an update address it says exactly that, instead of hiding the button. In the browser version the button asks the app to look for a new version right now.

## 3.23.1 — Sync badge fix

- The header sync pill (and the one on Admin > About) always showed "Sync off" / stayed hidden, because it looked for `window.Sync`, which does not exist for a top-level `const`. It now finds Sync correctly, so the pill shows on the home dashboard and every screen once a Sync URL is entered.

## 3.23.0 — Sync indicator

- A small pill now tells you whether this device's information is synced: **✓ Device Synced** (green), **↻ Syncing…** (blue), **Offline** (orange, no connection — changes are kept on the phone and sent later), **! Sync Error** (red, the server answered with a problem or took too long).
- It sits in the header (tap it to see the details and sync again) and on the new dark About card in Admin, which also shows when the last successful sync happened. Hidden until a Sync URL has been entered.
- A sync that never gets an answer now gives up after 25 seconds instead of staying on "Syncing…" forever.
- A failed sync caused by no internet is now reported as **Offline**; only real server problems or time-outs are **Sync Error**.

## 3.22.0 — Smaller text, more room

- All on-screen text is 1 px smaller (never below 8 px).
- The page edges are tighter: less empty space left and right of the cards, inside the cards and in the table cells, so tables and names get more width.
- The printed report card, the broadsheet and the exports are NOT changed: they keep their designed sizes.

## 3.21.1 — Fully automatic upload-a-zip (build tooling only; the app itself is unchanged)

- The upload-a-zip workflow now also applies the workflow files inside the zip, so the workflow updates itself and one zip upload does everything: unpack, build, publish the update notice. Needs the one-time token setup in UPDATES-SETUP.md.
- The updates repo no longer needs a "variable": it is taken to be `YOURUSERNAME/sssacad-updates`.

## 3.21.0 — "New version available" notice inside the app

- The installed Android app now checks, when it opens, when it comes back to the front and every 6 hours, whether a newer version has been published. If there is one it shows a green bar (version number + what's new + **Download update**) and posts one Android notification. Tapping Download fetches the APK, which installs over the old app and keeps all data.
- Admin > App Version has a **Check for updates** button.
- The GitHub build now publishes each new APK and a small `latest.json` to a separate public "updates" repo (one-time setup: see UPDATES-SETUP.md). Without that setup nothing changes.

## 3.20.0 — Practical courses, pinned SN, distinct name cards

- **Practical courses** (any subject whose name starts with "Pract", e.g. Pract. Robotics, Pract. Sport, Pract. Agric) are now scored freely in Score Entry: Test 1, Test 2 and Exam can each take any number, as long as the three together do not go above **100**. A number that would push the total past 100 is refused ("Invalid entry"), same as before. All other subjects keep the usual limits (Test 1 + Test 2 up to 40, Exam up to 60). Restoring a class backup follows the same rule.
- **SN is now pinned** on the left, just like the first name, in Score Entry and in the Register. The first name sits right beside it while the scores / weeks scroll.
- **Name cards are slightly different from one another**: each pupil's card in the Students tab and in the Class Report has its own faint tint and a thin coloured edge. Colours go round in class order, so two pupils next to each other never share one.

## 3.19.0 — Pinned first name in Register, Broadsheet and Broadsheet Preview

- **Register**, the **Broadsheet** tab and the Broadsheet **Preview** pop-up now work like Score Entry: the pupil's FIRST name stays pinned on the left while you scroll across the weeks / subjects, and the rest of the name scrolls away. Scrolled back to the start, the full name shows. In the Register, tapping either part of the name still opens the join/leave panel.
- Printing is unchanged: on paper the name is still one cell, and the printed Broadsheet is pixel-identical to before.

## 3.18.2 — Score Entry: full name when scrolled back

- The pupil's name is now split in two cells: the FIRST name stays pinned on the left while scrolling across the scores, and the rest of the name scrolls away. Scrolled back to the start, the full name shows, so two pupils with the same first name can be told apart.
- The "MERCY L." initial shortcut from 3.17.0 is removed (it is no longer needed). The pinned edge shows a shadow only once the table is scrolled.

## 3.18.1 — Upload-a-zip workflow (build tooling only; the app itself is unchanged)

- New GitHub workflow `unpack-and-build.yml` (also pasteable from `PASTE-UNPACK-WORKFLOW.txt`): upload one project .zip on a phone, and it unpacks the zip over the repo, deletes the zip, and builds the APK. See BUILD-APK.md.

## 3.18.0 — Score Entry: all columns editable again

- Removed the "Enter scores for" Test 1 / Test 2 / Exam buttons. Test1, Test2 and Exam are all editable at once, as before.
- Kept: the pinned first-name column, the vertical lines between columns and the compact table.

## 3.17.0 — Score Entry: pinned pupil name

- The Student column in Score Entry is now pinned to the left while Test1, Test2, Exam, Total, Pos, Grade and Not taking scroll under it, so you always see whose row you are on.
- Only the pupil's first name is shown (full name on long-press/hover). If two pupils in the class share a first name, the initial of the next name is added ("MERCY L.", "MERCY O."). SN is not pinned and scrolls away to save space.
- "Not taking" rows are dimmed per cell so the pinned name stays solid.

## 3.16.1 — Score Entry fits the phone better

- Tighter Score Entry table: narrower score boxes and padding, and long student names wrap, so Test1, Test2 and Exam are on screen together and names are no longer cut off on the left.

## 3.16.0 — Score Entry: one column at a time

- New **Enter scores for** buttons (Test 1 | Test 2 | Exam) on Score Entry. Only the chosen column opens for typing; the other score columns are locked and show their values as plain text, so a score can no longer land in the wrong column.
- Scores start locked. Tap a button to open that column, tap it again (or **Close**) to lock it. The open column is highlighted and shows its maximum.
- Total, Position, Grade and Not taking work as before.

## 3.15.1 — Score Entry column lines

- Score Entry table now has a vertical line between every column (Test1, Test2, Exam, Total, Pos, Grade, Not taking), and score columns are centred.

## 3.15.0 — Class Backup for teachers

- New **Class Backup** card on the class home screen (eighth card). Protected by the class access code like the other class tabs.
- **Download:** saves one class (pupils, subjects, scores, attendance). The access code and other classes are never in the file.
- **Restore scores:** only into the same class (class id must match), only the scores of one chosen term, only for pupils and subjects that exist now. Removed or promoted pupils are skipped; pupils, subjects and attendance are never changed.
- **Fill empty boxes only** (default) never overwrites a score; **Replace** does. A preview shows how many scores will be filled, replaced, skipped.
- **Undo Last Restore** puts back exactly what the last restore changed (kept on this device only).
- The admin Backup & Restore on the Admin tab is unchanged.

## 3.14.1 — Compare Two Pupils is Admin-only

- Removed the **Compare Two Pupils** card from the class Analysis tab. It now appears only in **Admin > Performance** (when a single class is opened).

## 3.14.0 — Performance in Admin, with recommendations

- New **Performance** card in the Admin tab (second card, after Find a Student). Choose Term 1, 2, 3 or Annual, then **All classes** for a school overview or a single class for its full analysis.
- **School overview:** snapshot, class comparison (ranked, with boys and girls per class), boys vs girls for the whole school, top 10 pupils, pupils needing support (under 50), and subjects combined across classes with the gender gap.
- **Recommendations** (also added to each class's Analysis tab): pupils below or close to the pass mark, pupils whose results dropped or improved, weak subjects, boys/girls gaps (small groups are flagged instead of acted on), classes needing support, missing scores, and top performers. Each says why it appears.
- Tap a class name in the overview to open that class's full analysis (ranking, compare two pupils, progress across terms); the Back button returns to the overview.
- Print / PDF and Excel for the school overview and for any single class, both now including the recommendations.
- Read-only: nothing is stored or changed. Admin PIN still protects the section.

## 3.13.0 — Performance Analysis tab

- New **Analysis** card on the class home screen (seventh card). Pick Term 1, 2, 3 or Annual.
- **Snapshot:** pupils with scores, class average, highest and lowest average, pass rate (average 50+) and Grade A–B rate.
- **Boys vs Girls:** average, highest, lowest, pass rate, Grade A–B rate, top pupil, and the grade spread (A to F) for each gender, with a plain-language summary. Small groups (under 5) are flagged so a few pupils are not over-read.
- **Subject by subject:** class average, pass rate, boys' average, girls' average and the gap for every subject.
- **Pupil ranking:** every pupil's average as a bar against the class average, coloured by gender.
- **Compare two pupils:** pick any two pupils and see every subject side by side, who leads where, and the overall gap.
- **Progress across terms:** boys, girls and class average for each term, plus each pupil's change from first to latest scored term.
- Export the analysis to **Print / PDF** or **Excel**.
- Read-only: it reads the same calculations as the Class Report and Report Card, so the numbers always agree. No stored data changes.

## 3.12.15 — Easier-to-read instructions

- Instructions, hints and notes now show in normal sentence case. Pupil names, section titles, buttons, field labels and table headings stay in capitals.

## 3.12.14 — Roomier Students list on phones

- Each pupil row now shows only the number, the full name and the drag handle, so long names have much more room (they wrap instead of being cut off).
- Tap a name to open a small panel with the editable name, Gender and the Remove button. Tap again to close it.
- A newly added pupil opens its panel automatically so the name can be typed straight away.

## 3.12.13 — Flexible continuous-assessment split (Test 1 + Test 2 up to 40)

- Test 1 and Test 2 may each be entered up to 40, but their combined total can never exceed 40. A school can use 20 + 20, or a single test out of 40.
- Exam stays out of 60, so the overall total is still out of 100.
- Report card "Max. marks obtainable" row now shows 40 across the two test columns.

## 3.12.12 — Navigation reliability + safer subject delete + promote warning

- Card and Admin Back navigation now uses an internal stack so the Back bar and phone Back button always return exactly one level, even on WebViews/Capacitor where history.pushState can fail or be cleared.
- Subject deletion more aggressively clears residual scores before writing the tombstone, reducing the chance that a concurrent sync reintroduces a deleted subject.
- Promote now shows an extra warning when the device appears offline or has a recent sync error, reminding staff to sync every device first.

## 3.12.10 — Cards open their own section

- After you enter a class, the six cards (Students, Register, Score Entry, Class Report, Report Card, Broadsheet) are a home screen. Tapping a card opens ONLY that section, with a Back bar at the top. Back (or the phone's Back button) returns to the cards.
- Entering a class, or choosing a class from Admin, always lands on that class's cards.

## 3.12.9 — Tab cards with animated 3D icons

- The six class tabs are now cards, three per row, each with a glossy animated 3D-style icon.
- Also includes everything built since 3.12.3 (new Admin lock screen with keyboard, new default Admin PIN, stricter subject-name and score-entry checks, and other fixes).

## 3.12.3 — Lighter use of the free Cloudflare allowance

- The "I'm online" signal is now sent every 10 minutes (was 5). A phone shows as Online for about 12 minutes after its last signal.
- Android app: while the app is CLOSED it checks the server every 10 minutes (was every 15 seconds). While the app is OPEN nothing changes (about every 15–20 seconds). Closed-app alerts can therefore arrive up to about 10 minutes late. A Ring-All buzz older than 12 minutes is no longer rung.
- The Friday register reminders are unaffected (Android schedules them itself).

## 3.12.2 — Phone memory guard

- New **Admin > Phone Memory** card: a meter showing how full the phone's storage is (amber from 70%, red from 90%), what is using the room, a "Make a backup now" button and a "Free up space" button.
- A red banner appears (on every tab) when memory is 90% full, or when a save fails because memory is full. A failed save is now undone cleanly: your data and its change-record can no longer end up out of step.
- Sync is all-or-nothing on the phone: if memory fills up part-way through, every section is put back as it was.
- The spare copy a phone keeps after catching up to a new session is removed after a good sync once it is a day old (straight away if memory is 70%+ full).
- Deletion records older than about 4 months are cleared automatically while syncing (and by "Free up space").

## 3.12.1 — Android text size fix

- The Android app now ignores the phone's system font-size setting, so text matches the web version and no longer folds or gets cut off.

## 3.12.0 — Android app (APK)

- Packaged as a real Android app (no browser needed). Same screens, same data, same Sync URL.
- Alerts ring with the app CLOSED: a small background listener checks the Sync URL every ~15 seconds and rings the
  phone for a new school announcement, a new announcement for the class that phone has open, and the Admin
  "Ring All Devices" buzz (3 seconds of bell + vibration, message shown on the notification).
- Friday 12pm / 1pm / 2pm register reminders are scheduled with Android, so they ring even when the app is closed.
- Backup and Excel downloads now save into the phone's Downloads folder; Print / Save as PDF opens Android's print dialog.
- Admin tab shows whether notifications and unrestricted battery use are allowed, with buttons to fix them.

## 3.11.0 — Announcements ring, buzz all devices, bio printouts, new name

- The app's name is now "ST. STEPHEN'S SCHOOL Otuoke" (header, class picker, browser title, install name).
- A new or changed school announcement rings the phone (bell + popup) on every device; a new or changed class
  announcement rings on the device that has that class open. Each version rings once per device; the admin who
  typed it is not rung. Needs the app open and online (see APK-NOTES.md for closed-app alerts).
- Admin: "Ring All Devices" button rings every online phone for 3 seconds with an optional message
  (phones pick it up within ~20 seconds). The admin's own phone stays quiet.
- Print Class Bio (Students tab) and Print Pupil Bio Data in Admin (one class, or all classes): A4 sheets with
  the school heading, S/N, name, gender and boys / girls / total.
- Admin tab: Sync is now second to last (just above App Version), with Connected Devices directly above it.

## 3.10.8 — Friday register reminder, new logo

- Every Friday at 12pm, 1pm and 2pm the app rings a loud bell, shows "Please, update your register now" on a
  full-screen popup and says it aloud (also vibrates). Works while the app is open; if opened up to 15 minutes
  after a slot it still rings once. Each slot rings once per day per device. Admin tab has a "Test the bell now"
  button and an optional phone-notification permission button. Bell is generated on the phone (no sound file).
- New logo (transparent cut-out) replaces the old one everywhere: header, login screens, watermark on report
  cards and broadsheets, background pattern, install/launch icons (192, 512, 1024, maskable, Apple touch).
- When packaged as an Android app with the Local Notifications plugin, the same three alarms are scheduled with
  Android so they ring even when the app is closed (see APK-NOTES.md).

## 3.10.7 — Admin workspace: every class one tap away

- While Admin is unlocked, a grid of small class cards (6 per row, same colours as the class picker) sits above
  the tabs. Tap a class to open its Students, Register, Score Entry, Class Report, Report Card and Broadsheet
  tabs; tap "Admin" to go to the settings. No class codes are asked and there is no trip back to the picker.
  "Classes" shows or hides the grid.
- Admin unlocked counts as unlocked for every class. Everything locks again the moment you tap Exit Admin or
  refresh the page.

## 3.10.6 — Make phones pick up the new launch icon

- The home-screen / launch icon files were already the new logo; phones keep the icon they saved when the app
  was installed. The icon links now carry a version tag and the app's launch colours match the app (white
  splash background, navy theme), so Android recognises the change and refreshes the icon. Reinstalling the app
  on the phone is still the surest way to see it immediately.

## 3.10.5 — Corrected logo with a 3D look

- Logo replaced with the corrected artwork ("PRIMARY" now spelled correctly), given a raised 3D look
  (bevelled rings and lettering, soft shadow). Used in the header, class picker, report-card watermark and the
  launch / home-screen icons. The plain flat version is kept as icons/logo-flat.png.

## 3.10.4 — New logo, more transparent picker panel

- New logo artwork (cut out on a transparent background, 715 px) used in the header, class picker and as the
  report-card watermark; launch / home-screen / splash icons rebuilt from it.
- Class picker: the panel behind the class cards is more see-through, so more of the school photo shows.

## 3.10.3 — Admin from the class picker only, sharper launch logo

- The Admin tab is no longer one of the class tabs. Admin is opened only from the Admin bar on the class
  picker (still behind the Admin PIN). Inside Admin, the bar at the top reads "Admin" with **Exit Admin**,
  which locks Admin again and returns to the picker.
- Launch / home-screen / splash logo rebuilt at higher resolution (new 1024 px icons, re-cut 512, 192 and
  180 px icons, cleaner edges). The source artwork is 471 px, so a higher-resolution original would sharpen it further.
  After updating, remove and re-add the app on the phone's home screen to see the new icon.

## 3.10.2 — New class picker cards

- Class picker: each class is now a white pill card with a coloured edge, its own icon in a coloured badge
  (a different icon for every class) and the class name; three cards per row on all screens. The mottos are
  removed. New "Select your class" heading, and the Admin link is now a full-width bar. Background picture,
  logo, lock marker, pop-up animation and the access-code step are unchanged. Display only: no class, score
  or sync data touched.
- The version label (header line and Admin > App Version) now reads "feg-tech 3.10.2" instead of "v3.10.2". Font size unchanged.

## 3.10.1 — New-session sync safeguard

- Each promotion now gives every class a new session number that syncs to all devices. A device that
  missed the promotion (offline, or still showing the old session) sets aside its old-session scores,
  registers and remarks on its next sync and takes the up-to-date copy instead of merging them in —
  even if scores were typed on it after the promotion, or its clock is wrong. The set-aside copy stays
  on that device (not deleted).
- Note: restoring a backup made before a promotion will be overridden by the newer session on the next sync.

## 3.10.0 — Promote pupils

- **Admin > Promote Pupils (end of session):** every pupil defaults to "Promote" to the next class; mark
  repeaters ("Repeat") and pupils who have left. The last class (SS 3) graduates. Bio data moves with the pupil.
  Scores, registers and teacher remarks are cleared for the new session and the class session label is updated.
  A backup file downloads first and a typed confirmation is required. Graduates/leavers are kept under hidden classes.
- **Mid-year move (Term 2 or Term 3):** Term 1 (and 2) stay in the old class exactly as issued. From the join term
  the pupil is off the old class's roll, ranking and Annual, and on the new class's roll. Their Annual in the new
  class averages only the terms attended (÷2 or ÷1) and they are ranked with the whole class on that average.
- Class Report, Report Card, Broadsheet, attendance summaries and Excel/PDF exports now use the roll for the
  selected term.

## 3.9.12 — Percent precision, logo, class picker

- Attendance percentages now show two decimal places (Register tab, gender summary, weekly totals,
  Admin student view, and Excel/PDF exports). Scores and averages are unchanged.
- Register tab: the "%" column heading now reads "Percent".
- Logo re-cut from the high-resolution artwork (471 px instead of 160 px) so it is sharp on all screens.
- Class picker: classes appear one after another over about 1.5 seconds, and the tapped class briefly
  changes colour before opening.

## 3.9.11 — Register entry order

- On the Register tab, the keyboard's Next / Enter key now moves down the week's column, from one
  student to the next in the same week, and after the last student continues at the first student
  of the next week. Previously it moved across the row (week 1 to week 2 for the same student).

## 3.9.10 — Register typing fix

- Fixes the Register tab "refreshing" while typing days present (or School Opens): the whole
  table was rebuilt after every entry, which destroyed the box you had just tapped into and
  closed the keyboard, so you had to tap again. The table is no longer rebuilt; only Present /
  Absent / % / Rating and the summary below update, exactly as the Score Entry tab already does.
  The value shown is still the saved one (e.g. a number above School Opens is adjusted down).

## 3.9.9 — Standardize Classes fix

- Fixes a bug in **Admin › Standardize Classes**: when merging attendance from a duplicate class,
  a week correctly recorded as "school was closed" (0 school-opens) could be silently overwritten
  by the other copy's number for that same week, because the merge treated 0 the same as "not set
  yet." It now only fills in a week that was genuinely never recorded. Only affects schools that
  had duplicate classes with different attendance recorded for the same week — running Standardize
  Classes again after this update will not "fix" already-merged weeks, since the wrong value is by
  then the only one left; check any weeks you know had 0 opens if you ran it before this fix.

## 3.9.8 — Sync fix

- Fixes "sync loader key is not a function" introduced in 3.9.6: the new School Announcement field
  (`gateAnnouncement`) was added to the list of things that sync, but sync's own internal loader map
  was missed, so every sync attempt crashed before it reached the network. Sync is back to normal.

## 3.9.7

- **New: Admin › Find a Student.** Search any pupil's name across every class — no need to know
  which class they're in first. Each result shows the pupil's class, subjects, every term's total,
  average, position and attendance, and their latest comment, all in one card, with a button to
  jump straight to their class. Typing stays smooth: only the results box redraws as you type, the
  search box itself is never rebuilt, and the search runs after a brief pause in typing rather than
  on every letter.
- **New: live clock in the header** — today's date and the current time, updating every second.
- **New: every printed or exported document is timestamped** — Report Card, Class Report, Broadsheet,
  the PDF export and the Excel export (which also gets an "Info" sheet with the generated time) all
  now carry the same "Printed <date> at <time>" line, for reference.

## 3.9.6

- **Login banner fixed:** it now shows only on the class-select screen — not on the access-code screen —
  and it fully clears the screen edge to edge before it repeats. Slowed down to a steady, readable pace.
- **New: Admin › School Announcement** — the banner's text is now editable from Admin, separate from the
  per-class announcements below it. It syncs to every device like everything else. Leave it blank to turn
  the banner off.

## 3.9.5

- **Fixed class-name matching:** names with a hyphen *and* a space together, like "PRE- NURSERY", were
  not recognised as PRE-NUR and stayed as a separate, unmerged class at the end of the list. Any mix of
  spaces, hyphens, dots or underscores is now treated as a single separator.
- If you already have a stray class like this, run **Admin › Standardize Classes** once on that device
  after updating, then sync the others.

## 3.9.4

- Student list: the drag-to-reorder handle is now the very last item on the right, after Remove.

## 3.9.3

- **Student list:** the drag-to-reorder handle moved from the left of each row to the right, next to Remove.
- **Login screen:** added a scrolling banner (right to left) telling teachers to select their class and
  key in their password.
- **Access code entry:** shows 🙁 for a wrong code and 😊 for a correct one, just before entering the class.

## 3.9.2 — APK / hosting fix

- Fixes the installed Android APK hanging on its opening screen when the site is hosted somewhere that
  redirects `/index.html` to `/` (e.g. Cloudflare Pages). The service worker now stores and serves
  clean, non-redirected pages, and the manifest starts at `./` instead of `./index.html`.
- **After updating the hosted site, rebuild the APK** (PWABuilder reads the manifest when it builds).

## 3.9.1

- **Fixed class list updated:** CRECHE, PRE-NUR, NUR 1–3, PRY 1–5, JSS 1–3, SS 1–3 (16 classes, in that order).
  Senior secondary is now "SS" (was "SSS"), and PRY 6 is no longer in the list. Classes already made
  with the old SSS ids or PRY 6 are picked up by Admin › Standardize Classes (SSS → SS); PRY 6 is left as it is.

## 3.9.0 — Fixed class list, capitals, roomier names

- **Classes are now picked from a fixed list, not typed.** Admin › **+ Class** shows PRE-NUR, NUR 1–2,
  the fixed class list, in order. Each has a permanent built-in id, so the same class added on
  two devices is the *same* class: sync merges it field by field (e.g. the newest access code wins)
  instead of creating a duplicate. The login screen and Admin list show classes in this same order.
- **New: Admin › Standardize Classes** — a one-time fix for classes that are already duplicated or
  old-style. Classes whose names match the list are merged into the fixed class (pupils, subjects,
  scores, attendance, announcements move across; extra copies are removed). A backup downloads first.
  Run it on one device, then sync the others.
- **Everything is in capitals.** All text now displays in capitals, text is converted as it's typed,
  and existing pupil and class names are converted (and synced). Access codes and the Sync URL stay
  case-sensitive. Adding a subject now matches an existing one ignoring case, so no twins.
- **Removed the initials circle before pupil names** everywhere, giving names more room.
- **Removed "Rename" for classes** — names come from the fixed list.

## 3.8.0 — Class picker redesign

- **Class list is now a floating 3-column grid** on the login screen, with every class visible at once
  (no scrolling for up to 15 classes) and raised, rounded buttons.
- **Short class labels** on the buttons — PRE-NUR, NUR 1, PRY 1, JSS 1, SSS 1 and so on. This is display
  only: the real class names in Admin and on reports are unchanged, and unrecognised names show as typed.
- **School photo as a faint watermark** behind the login screen instead of the plain dark background
  (`icons/school-bg.jpg`, cached for offline use).

## 3.7.1

- **Fixed: the "Admin" link on the login screen didn't respond** unless a class had already been
  unlocked earlier in the session. The gate was also re-checking the currently-selected class's lock
  status even while switching to Admin — and since the app quietly defaults to the first class when
  nobody's explicitly picked one, a locked first class made the gate reappear and cancel the switch
  right after it happened. The login gate now never applies while the Admin tab is the active one,
  since Admin already has its own independent PIN gate.

## 3.7.0 — Login gate

- **A proper front door.** Opening the app now shows a full-screen class picker before anything else —
  no class names, and no "+ Class" button, exposed up front any more. Pick a class; if it has an access
  code, enter it on a dedicated screen with segmented code boxes (sized to match whatever code is
  already set — nothing about existing codes needs to change). A class with no code opens straight away.
  This happens once per app session, same as the old inline code prompt did.
- **Admin is now a quiet link** under the class list on that same screen, leading straight to the
  existing Admin PIN prompt — unchanged otherwise.
- **"+ Class" moved into the Admin tab**, under Classes & Access Codes. Adding a class is an admin
  action now, not something available before anyone has logged in.
- **"Switch Class"** replaces the old always-visible class dropdown in the header. It reopens the login
  gate's class picker; picking a class already unlocked this session skips straight back in.

## 3.6.2

- **Fixed: the 3.6.1 cleanup missed a case.** Before 3.6.0, deleting a class removed only the class —
  its pupils stayed in the students list, pointing at a classId that no longer existed. 3.6.1's cleanup
  removed the leftover scores/attendance for a deleted class but not those orphaned pupil records
  themselves. It now does.

## 3.6.1

- **Admin tab → Old Hidden Data → Clean up old hidden data.** A one-time sweep for data that pre-3.6.0
  deletions left behind — scores, attendance, "Not taking" ticks and announcements for a pupil, class or
  subject that no longer exists. Safe to run any time, including more than once (it does nothing once
  there's nothing left); there's no Undo for this one, since it only removes data the app hasn't been
  able to show or restore for a long time already. Runs through the normal sync path, so it also cleans
  the copy on the Worker and every other device once they sync.

## 3.6.0 — Deleting really deletes, with Undo and History

- **Deleting now removes everything that belongs to the item.** A pupil takes their scores and attendance with them; a class takes its pupils, subjects, scores, register, announcement and access code; a subject takes its scores in every term and every pupil's "Not taking" tick for it. Before, only the pupil / class / subject itself was hidden and everything else stayed stored on every device, in backups and on the sync server. (Data hidden by older versions is left exactly as it was.)
- **Admin tab → Deleted Items & Undo.** Every deletion (pupil, class, subject, register week) is listed with when and on which device. **Undo last delete** puts back the most recent one; **Restore** on any entry puts that one back. Restore never overwrites what is on screen now, works from any synced device, and is refused (with a reason) if it could not be put back cleanly, e.g. a pupil whose class is also deleted (restore the class first). Entries are kept for 60 days (at most 50) and are then gone for good. If an undo copy cannot be saved, nothing is deleted.
- Deleted-items history syncs between devices but is never written into Backup files.
- **Fixed: a removed subject could come back.** If one device removed a subject while another added a different subject to the same class, the removed subject reappeared in the list and any marks typed into it were silently deleted on the next sync. Removal now wins in the list too.
- **Fixed: re-adding a removed subject brought back old "Not taking" ticks.**
- Sync no longer leaves empty `{}` shells behind where data was deleted.
- New file `history.js` (listed in `index.html` and the offline cache).

## 3.5.1

- Removed **Wipe All Data** from the Admin tab (and the code behind it). Classes, students and subjects are still removed one at a time.

## 3.5.0 — Grading and report cards

- **Subjects a pupil does not take.** Score Entry has a "Not taking" tick per pupil for the subject on screen (electives such as Yoruba / Hausa). Those pupils are left out of that subject's ranking and class average, the subject does not appear on their report card (the rest are numbered 1, 2, 3…), and their overall average is worked out over the subjects they do take.
- **Overall position is now by average** (total ÷ subjects taken). For a class where everyone takes the same subjects this is the same order as before; it only matters when pupils take different numbers of subjects.
- **Class teacher's comment** is now chosen from the pupil's average (same bands as the grade letters, the school's own wording) instead of from class position, and is editable: on the Report Card tab, type your own and it is kept for that pupil and that term (Annual has its own) and printed. "Use the suggested comment" goes back. Comments are stored on the pupil, so they sync and back up.
- **Print all** on the Report Card tab prints every pupil's report card for the selected term, one per page. Pupils with no scores that term are skipped.
- Printing: the report card's purple column headings and the "Class Teacher / Principal" label cells now print (they were dropped by browsers' default print settings, leaving white text on white).
- Class Report and Excel use the same comments and leave out subjects a pupil does not take.

## 3.4.1

- Security is exactly as it was in 3.3.x (Admin PIN, class access codes, private Worker URL). The token / hashed-PIN / snapshot design that was briefly tried is removed.
- Fixed: on every tab except Students, typing the right class code and tapping Unlock did nothing (all locked tabs shared the same element ids and only the first was wired up). Each tab's lock screen now works.

## 3.4.0 — Phase 0 fixes

**Speed**
- Grade calculations are built once per class/term/subject and reused (v3.3.x recomputed everything for every cell). Annual views that took over a minute now take milliseconds.
- Only the tab you are looking at is redrawn after an edit or sync (was: all seven).
- Score Entry no longer rebuilds the table after each score; the cursor stays where you put it and only Total / Position / Grade update.

**Correct results**
- A score of 0 is a real score (ranked, graded, included in the class average, and shown as 0). A blank box still means "not entered / absent".
- Attendance is per term. Each Register week carries a term; a report card counts only its own term's weeks, Annual counts all. Existing weeks count as Term 1 until you set the term on the Register (a notice tells you).
- PDF export / Print Preview prints the preview itself (it used to print whichever tab was underneath). Landscape pages print landscape.

**Access & safety**
- Backup & Restore moved to the Admin tab. Backup files never contain the Admin PIN, and restoring never changes it.
- Excel / Preview / PDF on Class Report, Report Card and Broadsheet export only the current class. "All classes" export is on the Admin tab only.
- Ids are escaped wherever they are put into a page, and records arriving from sync with an unsafe id are discarded.
- The Admin tab warns while the default PIN is still in use.

**Sync**
- A device only writes to the server when it has something new. Idle devices no longer write every 10 s.
- Device presence ("Online") refreshes every 5 minutes instead of every 10 seconds, and never redraws the screen by itself.
- Checks run every 20 s and only while the app is on screen.
- Order-only differences between devices are no longer treated as changes.

**Worker (backend/worker.js) — re-paste into Cloudflare and Deploy**
- Replies "not modified" (304) when nothing changed, so idle checks download almost nothing.
- Replies with a tiny "ok" after saving instead of echoing the whole database.
- Rejects requests that are not the app's own payload, and oversized ones.
- The app works with the old Worker too, but without the bandwidth savings.
