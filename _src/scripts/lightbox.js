// Click-to-enlarge for case study images, using a native <dialog>.
// Without JavaScript (or <dialog> support) the images simply stay as they are.
(function() {
	var images = document.querySelectorAll('.article-body figure img');
	if (!images.length || typeof HTMLDialogElement === 'undefined') {
		return;
	}

	var dialog = document.createElement('dialog');
	dialog.className = 'lightbox';
	dialog.innerHTML =
		'<button type="button" class="lightbox__close" aria-label="Close">' +
			'<svg width="22" height="22" viewBox="0 0 22 22" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" aria-hidden="true"><path d="M4 4l14 14M18 4L4 18"></path></svg>' +
		'</button>' +
		'<figure class="lightbox__figure"><img alt=""><figcaption></figcaption></figure>';
	document.body.appendChild(dialog);

	var largeImage = dialog.querySelector('img');
	var caption = dialog.querySelector('figcaption');
	var opener = null;

	// The widest version available, in case a figure has no dedicated large copy.
	function widestSource(image) {
		if (image.dataset.full) {
			return image.dataset.full;
		}
		var picture = image.closest('picture');
		var source = picture && picture.querySelector('source[type="image/webp"]');
		var srcset = (source || image).getAttribute('srcset') || '';
		var best = { width: 0, url: image.currentSrc || image.src };
		srcset.split(',').forEach(function(candidate) {
			var parts = candidate.trim().split(/\s+/);
			var width = parseInt(parts[1], 10) || 0;
			if (width > best.width) {
				best = { width: width, url: parts[0] };
			}
		});
		return best.url;
	}

	function open(image, trigger) {
		var figure = image.closest('figure');
		var figcaption = figure && figure.querySelector('figcaption');
		opener = trigger;
		largeImage.src = image.currentSrc || image.src; // shown at once, replaced by the sharper copy below
		largeImage.alt = image.alt;
		var sharp = new Image();
		sharp.onload = function() {
			if (dialog.open) {
				largeImage.src = sharp.src;
			}
		};
		sharp.src = widestSource(image);
		caption.textContent = figcaption ? figcaption.textContent.trim() : '';
		caption.hidden = !caption.textContent;
		dialog.setAttribute('aria-label', image.alt || 'Enlarged image');
		document.documentElement.classList.add('lightbox-open');
		dialog.showModal();
	}

	images.forEach(function(image) {
		var picture = image.closest('picture') || image;
		var trigger = document.createElement('button');
		trigger.type = 'button';
		trigger.className = 'lightbox-trigger';
		trigger.setAttribute('aria-haspopup', 'dialog');
		trigger.setAttribute('aria-label', 'View larger: ' + image.alt);
		picture.parentNode.insertBefore(trigger, picture);
		trigger.appendChild(picture);
		trigger.addEventListener('click', function() {
			open(image, trigger);
		});
	});

	// A click anywhere except the picture, its caption, or the close button closes it.
	dialog.addEventListener('click', function(event) {
		if (!event.target.closest('img, figcaption')) {
			dialog.close();
		}
	});

	dialog.addEventListener('close', function() {
		document.documentElement.classList.remove('lightbox-open');
		largeImage.removeAttribute('src');
		if (opener) {
			opener.focus();
		}
	});
})();
