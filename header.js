'use strict';

// One source for the non-clickable Academic Affairs logo header on every page.
(() => {
	const header = document.getElementById('header-placeholder');
	if (!header) return;

	const container = document.createElement('div');
	container.className = 'site-container header-content';
	const logo = document.createElement('img');
	logo.className = 'site-logo';
	// Resolve against this script so the logo also works from nested tool pages.
	logo.src = new URL('assets/AA%20Logo%20-%20white.png', document.currentScript.src).href;
	logo.alt = 'UC Davis Academic Affairs';
	logo.width = 1164;
	logo.height = 333;
	container.append(logo);
	header.replaceChildren(container);
})();
