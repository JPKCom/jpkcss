/* JPKCSS — theme switch: automatic, light, dark — © Jean Pierre Kolb — MIT License
 *
 * Load it in the <head> without defer, so that a stored theme applies before the first paint.
 * It expects <select id="theme"> with the values "", "light" and "dark" in a hidden <label>.
 */
(() => {
	const KEY = "jpkcss-theme";
	const root = document.documentElement;
	const apply = (theme) => {
		if (theme === "light" || theme === "dark") root.dataset.theme = theme;
		else delete root.dataset.theme;
	};

	try {
		apply(localStorage.getItem(KEY));
	} catch {
		/* Storage is blocked: the system setting applies. */
	}

	document.addEventListener("DOMContentLoaded", () => {
		const select = document.getElementById("theme");
		if (!select) return;
		select.value = root.dataset.theme ?? "";
		select.closest("[hidden]")?.removeAttribute("hidden");
		select.addEventListener("change", () => {
			apply(select.value);
			try {
				if (select.value) localStorage.setItem(KEY, select.value);
				else localStorage.removeItem(KEY);
			} catch {
				/* The choice then lasts until the page is closed. */
			}
		});
	});
})();
