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

async function imageFigureShortcode(src, alt, klass = '', loading = 'lazy', sizes = null, caption = null) {
	const classTokens = (klass || '').split(/\s+/).filter(Boolean);
	const divClassTokens = classTokens.filter((token) => token === 'ipad');
	const imageClassTokens = classTokens.filter((token) => token !== 'ipad');
	const divClassAttr = divClassTokens.length ? ` class="${divClassTokens.join(' ')}"` : '';
	const imageKlass = imageClassTokens.join(' ');

	return `<figure>
		<div${divClassAttr}>
			${await imageShortcode(src, alt, imageKlass, loading, sizes, true)}
		</div>
		${caption ? `<figcaption>${caption}</figcaption>` : ''}
	</figure>`;
}

// URL, width and height of a 1200px-wide social-share image for a page, joined
// by "|" so Liquid can split it. Used for per-page og:image / twitter:image.
async function socialImageShortcode(src) {
	const metadata = await Image(src, {
		widths: [1200],
		formats: ['jpeg'],
		outputDir: './_site/dist/images/',
		urlPath: '/dist/images/'
	});
	const file = metadata.jpeg[0];
	return `${file.url}|${file.width}|${file.height}`;
}

export default (eleventyConfig) => {

	eleventyConfig.addShortcode('image', imageShortcode);
	eleventyConfig.addShortcode('imageFigure', imageFigureShortcode)
	eleventyConfig.addShortcode('socialImage', socialImageShortcode);
	eleventyConfig.addPassthroughCopy({ '_src/static': '.' });
	eleventyConfig.addPassthroughCopy({ '_src/fonts': '/dist/fonts' });
	eleventyConfig.addWatchTarget('_src/style');
	eleventyConfig.addWatchTarget('_src/scripts');
	eleventyConfig.addFilter('sass', function(sassFilePath) {
		return sass.compile(sassFilePath, {
			style: process.env.ELEVENTY_ENV == 'development' ? 'expanded' : 'compressed',
			sourceMap: process.env.ELEVENTY_ENV == 'development' ? true : false
		}).css.toString();
	});
	eleventyConfig.addFilter('js', async function(jsFilePath) {
		return esbuild.transformSync(fs.readFileSync(jsFilePath, 'utf8'), {
			minify: process.env.ELEVENTY_ENV == 'development' ? false : true,
			loader: 'js'
		}).code;
	});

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
