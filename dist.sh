#!/bin/bash
# Collects just the app into dist/. SITE makes the link preview picture work, e.g. SITE=https://name.github.io/cert-scroll/
set -e; cd "$(dirname "$0")"; rm -rf dist; mkdir dist
cp -r index.html usage.js game.js friends.js art.js cards.js lessons.js plus.js plus-cards.js toons.js toon.js path.js drop.js story-q.js path.css sw.js app.webmanifest fonts icons art lib sim voice dist/
mkdir -p dist/video/pics && for p in $(sed -n "s/^const PICS='\(.*\)'.split.*/\1/p" sw.js); do cp video/pics/$p.webp dist/video/pics/; done
sed -i "s#content=\"icons/share.png\"#content=\"${SITE}icons/share.png\"#" dist/index.html
# a new cache name per build, so installed apps pick up the new version
sed -i "s/cs-app-[0-9]*/cs-app-$(cat index.html *.js | sha256sum | cut -c1-8)/" dist/sw.js
