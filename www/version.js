/* THE ONLY PLACE TO BUMP THE VERSION.
   Shared by the app (shown on the Admin tab, stamped into backups) and by
   service-worker.js (which names its offline storage after it). Changing
   this number is what tells every device "a new version is available". */
const APP_VERSION = "3.25.0";

/* Where the app looks for "is there a newer version?". The build on GitHub fills this in by itself (see
   UPDATES-SETUP.md); while it is empty the app simply never checks. */
const UPDATE_INFO_URL = "";
