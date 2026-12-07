import subsetFont from 'subset-font';
import { readFileSync, writeFileSync } from 'node:fs';

const [from, to = 'app/assets/fonts'] = process.argv.slice(2);

const ranges = [
	[0x20, 0x7e],
	[0xa0, 0xff],
	[0x400, 0x45f],
	[0x490, 0x491],
	[0x2010, 0x2027],
	[0x2030, 0x203a],
	[0x20ac, 0x20ac],
	[0x20b4, 0x20b4],
	[0x2116, 0x2116],
	[0x2122, 0x2122],
];

const text = ranges
	.flatMap(([start, end]) => Array.from({ length: end - start + 1 }, (_, i) => String.fromCodePoint(start + i)))
	.join('');

const files = ['Montserrat-SemiBold', 'Montserrat-ExtraBold', 'Geometria', 'Geometria-Medium', 'Geometria-Bold'].map((name) => `${name}.woff2`);

for (const file of files) {
	const source = readFileSync(`${from}/${file}`);
	const result = await subsetFont(source, text, { targetFormat: 'woff2' });
	writeFileSync(`${to}/${file}`, result);
	console.log(file, Math.round(source.length / 1024), '->', Math.round(result.length / 1024), 'KB');
}
