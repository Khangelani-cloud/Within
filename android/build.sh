#!/bin/bash
set -eu
cd "$(dirname "$0")/.."
: "${ANDROID_HOME:?Set ANDROID_HOME}" "${KEYSTORE:?Provide the signing keystore}" "${KS_PASS:?Set KS_PASS}"
tools=${BUILD_TOOLS:-$ANDROID_HOME/build-tools/35.0.0}
platform=${ANDROID_JAR:-$ANDROID_HOME/platforms/android-35/android.jar}
out=$(mktemp -d)
mkdir -p "$out"/{assets,res/drawable-nodpi,classes}
cp *.js *.png *.webp *.svg *.woff2 *.css *.html *.webmanifest *LICENSE.txt "$out/assets/"
cp maskable.png "$out/res/drawable-nodpi/within.png"
"$tools/aapt2" compile --dir "$out/res" -o "$out/res.zip"
"$tools/aapt2" link -I "$platform" --manifest android/AndroidManifest.xml -A "$out/assets" -o "$out/base.apk" "$out/res.zip"
if [[ -n "${ECJ:-}" ]]; then
  java -jar "$ECJ" -8 -proc:none -classpath "$platform" -d "$out/classes" android/MainActivity.java
else
  javac --release 8 -classpath "$platform" -d "$out/classes" android/MainActivity.java
fi
"$tools/d8" --lib "$platform" --min-api 26 --output "$out" "$out"/classes/app/within/conversationcards/*.class
(cd "$out" && zip -q base.apk classes.dex)
"$tools/zipalign" -f -p 4 "$out/base.apk" "$out/aligned.apk"
"$tools/apksigner" sign --ks "$KEYSTORE" --ks-pass env:KS_PASS --out Within.apk "$out/aligned.apk"
"$tools/apksigner" verify --verbose Within.apk
