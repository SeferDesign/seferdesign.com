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
			'<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"></path></svg>' +
		'</button>' +
		'<figure class="lightbox__figure"><img alt=""><figcaption></figcaption></figure>';
	document.body.appendChild(dialog);

	var largeImage = dialog.querySelector('img');
	var caption = dialog.querySelector('figcaption');
	var opener = null;

	function open(image, trigger) {
		var figure = image.closest('figure');
		var figcaption = figure && figure.querySelector('figcaption');
		opener = trigger;
		largeImage.src = image.currentSrc || image.src; // shown at once, replaced by the sharper copy below
		largeImage.alt = image.alt;
		var sharp = new Image();
		sharp.onload = function() {
			// The viewer may have moved on to another image while this one loaded.
			if (dialog.open && opener === trigger) {
				largeImage.src = sharp.src;
			}
		};
		// Every figure has a dedicated large copy (see imageShortcode).
		sharp.src = image.dataset.full || image.currentSrc;
		caption.textContent = figcaption ? figcaption.textContent.trim() : '';
		caption.hidden = !caption.textContent;
		dialog.setAttribute('aria-label', image.alt || 'Enlarged image');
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
		largeImage.removeAttribute('src');
		if (opener) {
			opener.focus();
		}
	});
})();
