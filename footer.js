'use strict';

// One source for the Academic Affairs footer and automatically current year.
(() => {
	const footer = document.getElementById('footer-placeholder');
	if (!footer) return;

	footer.innerHTML = `
		<div class="site-container footer-content">
			<p>UC Davis <span aria-hidden="true">&middot;</span> Academic Affairs</p>
			<p class="copyright">&copy; ${new Date().getFullYear()} Regents of the University of California, Davis campus. All rights reserved.</p>
		</div>
	`;
})();
