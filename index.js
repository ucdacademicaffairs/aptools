'use strict';

// Keep every tool available without JavaScript; enhance the folders into tabs.
const folderBrowser = document.querySelector('.folder-browser');
if (folderBrowser) {
	const tablist = folderBrowser.querySelector('[role="tablist"]');
	const tabs = [...tablist.querySelectorAll('[role="tab"]')];
	const activate = tab => {
		tabs.forEach(item => {
			const selected = item === tab;
			item.setAttribute('aria-selected', String(selected));
			item.tabIndex = selected ? 0 : -1;
			const panel = document.getElementById(item.getAttribute('aria-controls'));
			panel.hidden = !selected;
		});
	};
	tabs.forEach((tab, index) => {
		const panel = document.getElementById(tab.getAttribute('aria-controls'));
		const toolCount = panel.querySelectorAll('.tool-card').length;
		panel.querySelector('.folder-count').textContent = `${toolCount} ${toolCount === 1 ? 'tool' : 'tools'}`;
		panel.setAttribute('role', 'tabpanel');
		panel.setAttribute('aria-labelledby', tab.id);
		panel.removeAttribute('aria-label');
		panel.tabIndex = 0;
		tab.addEventListener('click', () => activate(tab));
		tab.addEventListener('keydown', event => {
			let next;
			if (event.key === 'ArrowRight') next = tabs[(index + 1) % tabs.length];
			else if (event.key === 'ArrowLeft') next = tabs[(index + tabs.length - 1) % tabs.length];
			else if (event.key === 'Home') next = tabs[0];
			else if (event.key === 'End') next = tabs[tabs.length - 1];
			if (!next) return;
			event.preventDefault();
			activate(next);
			next.focus();
		});
	});
	activate(tabs[0]);
	folderBrowser.classList.add('is-ready');
	tablist.hidden = false;
}
