#!/bin/bash
rm -rf .vitepress/dist
npm run docs:build
scp -r ./docs/.vitepress/dist/* root@47.107.47.84:/root/caddy/webdist/book-blog
