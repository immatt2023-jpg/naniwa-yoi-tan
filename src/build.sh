cd "$(dirname "$0")"
cat assets.js fxspr.js fxspr2.js fxspr3.js fxspr4.js fxspr5.js fxspr6.js fxspr7.js fxspr8.js fxspr9.js fxspr10.js gearspr.js herospr.js lobimg.js sprA.js sprB.js sfx.js > spr.js
{ cat head.html; echo '<script>'; cat spr.js; cat g1.js g2.js g3.js g5.js g4.js; echo '</script>'; } > naniwa2.html
{ cat spr.js g1.js g2.js g3.js g5.js g4.js; } > all.js
node --check all.js && echo SYNTAX_OK; wc -c naniwa2.html
