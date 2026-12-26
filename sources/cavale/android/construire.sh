#!/bin/bash
# Fabrique Cavale.apk sans Gradle. Il faut ANDROID_HOME (build-tools 35, platform 35) et la clé de signature (CLE, MDP).
set -e; cd "$(dirname "$0")"; BT=$ANDROID_HOME/build-tools/35.0.0; PF=$ANDROID_HOME/platforms/android-35/android.jar; T=$(mktemp -d); P=../../../cavale/public
python3 - "$P" <<'PY'
import sys; from PIL import Image, ImageDraw
i = Image.open(sys.argv[1] + '/icone-512.png').convert('RGBA'); i.resize((144, 144), Image.LANCZOS).save('res/mipmap-xxhdpi/icone.png')
f = Image.new('RGBA', (324, 324)); f.paste(i.resize((196, 196), Image.LANCZOS), (64, 64)); f.save('res/mipmap-xxhdpi/icone_devant.png')
n = Image.new('RGBA', (288, 288)); d = ImageDraw.Draw(n); d.arc((36, 36, 252, 252), 45, 315, fill='white', width=54); d.ellipse((168, 108, 240, 180), fill='white'); n.resize((72, 72), Image.LANCZOS).save('res/drawable-xxhdpi/notif.png')
PY
$BT/aapt2 compile --dir res -o $T/res.zip; $BT/aapt2 link -o $T/base.apk -I $PF --manifest AndroidManifest.xml --java $T/gen $T/res.zip --auto-add-overlay
javac -nowarn -source 11 -target 11 -classpath $PF -d $T/cls $(find src $T/gen -name '*.java') 2>&1 | grep -vE "^(Picked|warning|Note|[0-9]+ warn)" || true
$BT/d8 --release --min-api 26 --lib $PF --output $T $(find $T/cls -name '*.class'); (cd $T && zip -q base.apk classes.dex); $BT/zipalign -f 4 $T/base.apk $T/ok.apk
$BT/apksigner sign --ks "$CLE" --ks-pass "pass:$MDP" --out $P/Cavale.apk $T/ok.apk; rm -f $P/Cavale.apk.idsig; $BT/apksigner verify --print-certs $P/Cavale.apk 2>/dev/null | head -2; ls -la $P/Cavale.apk; rm -rf $T
