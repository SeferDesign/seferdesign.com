import 'dotenv/config';
import Image from '@11ty/eleventy-img';
import fs from 'fs';
import * as sass from 'sass';
import * as esbuild from 'esbuild';

async function imageShortcode(src, alt, klass = '', loading = 'lazy', sizes = null, enlargeable = false) {
	let extension = src.split('.').pop();
	let formats = ['webp', 'jpeg']; // JPEG stays as the fallback
	if (extension === 'svg') {
		formats = ['svg'];
	}
	const attributes = {
		alt,
		sizes,
		loading: loading,
		decoding: 'async',
		class: klass
	};
	// Images that load straight away are the likely largest-contentful-paint element.
	if (loading === 'eager') {
		attributes.fetchpriority = 'high';
	}
	const output = {
		outputDir: './_site/dist/images/',
		urlPath: '/dist/images/'
	};
	if (enlargeable && extension !== 'svg') {
		// A larger copy for the click-to-enlarge viewer. It is not part of the
		// srcset, so it only downloads when someone opens the viewer.
		const large = await Image(src, { widths: [2400], formats: ['webp'], ...output });
		attributes['data-full'] = large.webp[0].url;
	}
	return Image.generateHTML(await Image(src, {
		widths: [200, 480, 800, 1500],
		formats: formats,
		...output
	}), attributes);
}

// The "sizes" that most figures use: a reading column on desktop, wider on phones.
const FIGURE_SIZES = '(min-width: 70rem) 45rem, (min-width: 48rem) 60vw, 100vw';

async function imageFigureShortcode(src, alt, caption = null, sizes = FIGURE_SIZES) {
	return `<figure>
		<div>
			${await imageShortcode(src, alt, '', 'lazy', sizes, true)}
		</div>
		${caption ? `<figcaption>${caption}</figcaption>` : ''}
	</figure>`;
}

// URL of a 1200px-wide social-share image for a page (og:image / twitter:image).
async function socialImageShortcode(src) {
	const metadata = await Image(src, {
		widths: [1200],
		formats: ['jpeg'],
		outputDir: './_site/dist/images/',
		urlPath: '/dist/images/'
	});
	return metadata.jpeg[0].url;
}

export default (eleventyConfig) => {

	eleventyConfig.addShortcode('image', imageShortcode);
	eleventyConfig.addShortcode('imageFigure', imageFigureShortcode)
	eleventyConfig.addShortcode('socialImage', socialImageShortcode);
	eleventyConfig.addPassthroughCopy({ '_src/static': '.' });
	eleventyConfig.addPassthroughCopy({ '_src/fonts': '/dist/fonts' });
	eleventyConfig.addWatchTarget('_src/style');
	eleventyConfig.addWatchTarget('_src/scripts');
	// Eleventy sets ELEVENTY_RUN_MODE to build, serve or watch. Compiling per page
	// would repeat identical work, so each file is compiled once per (re)build.
	const compiled = new Map();
	const memoize = (path, compile) => {
		if (!compiled.has(path)) {
			compiled.set(path, compile());
		}
		return compiled.get(path);
	};
	eleventyConfig.on('eleventy.before', () => compiled.clear());
	const isDevelopment = () => process.env.ELEVENTY_RUN_MODE !== 'build';
	eleventyConfig.addFilter('sass', (sassFilePath) => memoize(sassFilePath, () => sass.compile(sassFilePath, {
		style: isDevelopment() ? 'expanded' : 'compressed',
		sourceMap: isDevelopment()
	}).css.toString()));
	eleventyConfig.addFilter('js', (jsFilePath) => memoize(jsFilePath, () => esbuild.transformSync(fs.readFileSync(jsFilePath, 'utf8'), {
		minify: !isDevelopment(),
		loader: 'js'
	}).code));

	eleventyConfig.addCollection('activePages', function(collectionsApi) {
		return collectionsApi.getAll().filter(function(item) {
			return item.data?.layout != 'redirect' && !item.data?.noindex;
		});
	});
	eleventyConfig.setServerOptions({
		port: 3000,
		https: process.env.SSL_KEY_PATH && process.env.SSL_CRT_PATH ? {
			key: process.env.SSL_KEY_PATH,
			cert: process.env.SSL_CRT_PATH
		} : false
	});
	return {
		dir: {
			input: '_src/',
			includes: 'includes',
			data: 'data',
			output: '_site'
		}
	};
};
