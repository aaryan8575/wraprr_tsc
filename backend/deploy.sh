#!/bin/bash

rm -r public

rm -r .medusa

npx medusa build

cd .medusa/server && yarn install

cp ../../.env .env.production

export NODE_ENV=production

yarn start