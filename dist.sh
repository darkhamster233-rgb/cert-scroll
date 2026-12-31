#!/bin/bash
# Collects just the app into dist/. SITE makes the link preview picture work, e.g. SITE=https://name.github.io/cert-scroll/
set -e; cd "$(dirname "$0")"; rm -rf dist; mkdir dist
cp -r index.html game.js friends.js art.js cards.js lessons.js sw.js app.webmanifest fonts icons art lib dist/
sed -i "s#content=\"icons/share.png\"#content=\"${SITE}icons/share.png\"#" dist/index.html
# a new cache name per build, so installed apps pick up the new version
sed -i "s/cs-app-1/cs-app-$(cat index.html *.js | sha256sum | cut -c1-8)/" dist/sw.js
