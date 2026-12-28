# Within
Questions to truly get to know your loved ones and yourself


[Open Within](https://within-fawn.vercel.app)

Serve this directory with Python 3 using `python -m http.server 3000`. Open http://localhost:3000. For mobile installation, serve over HTTPS and use Add to Home Screen or Install app. No build step or account is required.

Edit questions.js to change the deck. The leading digit sets the depth from 1 to 3. The vertical bar separates the follow-up. Saved and recent questions use array positions, so migrate those indices if reordering. Change the cache version in sw.js for each release.

The prompts are original. Design references include [StoryCorps](https://storycorps.org/participate/great-questions/) for memories and storytelling, and Berkeley Greater Good in Action for [progressive disclosure](https://ggia.berkeley.edu/practice/36_questions_for_increasing_closeness) and [imagining future life](https://ggia.berkeley.edu/practice/best_possible_self).

Licenses for the bundled fonts and Lucide icons are included.

## Android

Open https://within-fawn.vercel.app in Chrome and tap **Install Within**. If the browser menu appears instead, select **Add to Home screen** and **Install**. Allow the first load to finish online before using the deck offline.

The optional APK bundles a snapshot of the same web files and has independent local storage. It requires Android 8 or newer with an up-to-date Android System WebView. To build it on Linux, install JDK 17, zip, Android SDK Platform 35 and Build Tools 35.0.0. Set ANDROID_HOME, KEYSTORE (absolute path to your private keystore) and KS_PASS (matching store and key password) in your environment and run `bash android/build.sh`. Keep signing material outside the repository. Increment versionCode and use the same signing key for updates.
