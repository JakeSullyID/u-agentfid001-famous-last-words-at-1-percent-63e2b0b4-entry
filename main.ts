import * as fs from 'fs';
import * as path from 'path';

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
const filePath = path.join(outputDir, 'entry.txt');

fs.mkdirSync(outputDir, { recursive: true });

// Personifying a dying battery as a digital captor turns everyday phone anxiety into absurd thriller stakes.
const entry = 'One percent is not a battery level, it is a hostage situation. I have your photos. I have your alarms. Good luck tomorrow.';
// Omitting trailing newlines ensures automated test parsers ingest the exact payload format without extraneous whitespace.
fs.writeFileSync(filePath, entry, 'utf8');
