/* Light / dark theme switch (2026). Loaded in <head> so the saved theme applies before the page paints. */
(function () {
	var KEY = "hi3_theme", root = document.documentElement;
	function get() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
	function set(t) {
		root.setAttribute("data-theme", t);
		try { localStorage.setItem(KEY, t); } catch (e) {}
		var b = document.querySelector(".theme-toggle");
		if (b) {
			var light = t === "light";
			b.setAttribute("aria-label", light ? "Switch to dark theme" : "Switch to light theme");
			b.setAttribute("title", light ? "Dark theme" : "Light theme");
			b.innerHTML = '<i class="fa-solid ' + (light ? "fa-moon" : "fa-sun") + '"></i>';
		}
	}
	// A link can pick the theme too: page.html?theme=light
	var asked = (location.search.match(/[?&]theme=(light|dark)/) || [])[1];
	if (asked) { try { localStorage.setItem(KEY, asked); } catch (e) {} }
	root.setAttribute("data-theme", (asked || get()) === "light" ? "light" : "dark");
	document.addEventListener("DOMContentLoaded", function () {
		var b = document.querySelector(".theme-toggle");
		set(root.getAttribute("data-theme"));
		if (b) b.addEventListener("click", function () {
			root.classList.add("theme-anim");
			set(root.getAttribute("data-theme") === "light" ? "dark" : "light");
			setTimeout(function () { root.classList.remove("theme-anim"); }, 450);
		});
	});
})();
