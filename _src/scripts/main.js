// Mobile menu: toggles a full-screen nav panel below the header.
(function() {
	var toggle = document.querySelector('.site-menu-toggle');
	if (!toggle) {
		return;
	}
	var openClass = 'site-menu-open';
	var desktop = window.matchMedia('(min-width: 48rem)');

	function isOpen() {
		return document.body.classList.contains(openClass);
	}

	function setOpen(open) {
		document.body.classList.toggle(openClass, open);
		toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
		toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
		if (open) {
			window.scrollTo(0, 0);
		}
	}

	toggle.addEventListener('click', function() {
		setOpen(!isOpen());
	});

	document.addEventListener('keydown', function(event) {
		if (event.key === 'Escape' && isOpen()) {
			setOpen(false);
			toggle.focus();
		}
	});

	desktop.addEventListener('change', function(event) {
		if (event.matches) {
			setOpen(false);
		}
	});
})();
