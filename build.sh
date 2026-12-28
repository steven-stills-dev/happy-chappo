#!/bin/sh
# Bundle the animation from ../tiger-studio into site/stage.js, with the website's copy of esbuild.
# film.ts can also be run by itself in Node. The banner and the stubs switch that part off in a browser.
cd "$(dirname "$0")" || exit 1
../stevenstills.com/node_modules/.bin/esbuild stage.ts --bundle --minify --format=esm --target=es2022 --charset=utf8 \
  "--alias:node:url=./node-stub.js" "--alias:node:path=./node-stub.js" \
  --banner:js='const process={argv:[]};' --outfile=site/stage.js
