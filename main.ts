import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
for (const name of readdirSync('/input')) writeFileSync('/output/' + name, readFileSync('/input/' + name, 'utf8').replace(/([^\n])([^\n])/gu, '$2$1'));
