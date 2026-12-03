// Right-hand list: "Table 8. Direction agreement ..." is shown as "Table 8"; the full title stays in the page.
document$.subscribe(function(){document.querySelectorAll(".md-nav--secondary .md-nav__link").forEach(function(a){var m=a.textContent.trim().match(/^(Table \d+)\./);if(m){a.title=a.textContent.trim();a.textContent=m[1]}})});
