// What a visitor without a pass gets instead of the page: a bare document with
// Cloudflare's widget and nothing of the site for a robot to read. Passing it
// reloads the same address.
export const humanCheckPage = (siteKey) => `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex, nofollow">
<title>Checking you are human | WonderPupil</title>
<style>
  body { margin: 0; min-height: 100vh; display: grid; place-items: center; background: #122b63; font-family: system-ui, sans-serif; color: #122b63 }
  main { box-sizing: border-box; width: min(26rem, calc(100vw - 2rem)); background: #fff; border-radius: 24px; padding: 2rem 1rem; text-align: center; box-shadow: 0 20px 50px rgb(0 0 0 / .35) }
  img { width: 64px; height: 64px; object-fit: contain }
  h1 { font-size: 1.5rem; margin: .75rem 0 .5rem }
  p { margin: .5rem 0; color: #475569; line-height: 1.5 }
  #widget { display: flex; justify-content: center; margin-top: 1rem; min-height: 65px }
  button { min-height: 44px; padding: 0 1.25rem; border: 0; border-radius: 12px; background: #1d5bd0; color: #fff; font-weight: 700; cursor: pointer }
</style>
</head>
<body>
<main>
  <img src="/logo-mark.png" alt="">
  <h1>Are you human?</h1>
  <p>A quick security check keeps robots away from children&#39;s learning.</p>
  <div id="widget"></div>
  <p id="status" role="status"></p>
  <button id="retry" type="button" hidden onclick="location.reload()">Try again</button>
  <noscript><p>Please turn on JavaScript to continue.</p></noscript>
</main>
<script>
  function say(text) { document.getElementById('status').textContent = text; }
  function failed(text) { say(text); document.getElementById('retry').hidden = false; }
  function blocked() { failed('The check could not load. Turn off any blocker for this site and try again.'); }
  function start() {
    turnstile.render('#widget', {
      sitekey: ${JSON.stringify(siteKey)},
      size: 'flexible',
      callback: function (token) {
        say('Checking...');
        fetch('/api/human-check', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ token: token }) })
          .then(function (res) {
            if (!res.ok) return failed('That did not pass. Please try again.');
            if (!navigator.cookieEnabled) return failed('Please allow cookies for this site, then try again.');
            location.reload();
          })
          .catch(function () { failed('No connection. Please try again.'); });
      },
      'error-callback': function () { failed('The check did not finish. Please try again.'); }
    });
  }
</script>
<script src="https://challenges.cloudflare.com/turnstile/v0/api.js?onload=start&amp;render=explicit" async defer onerror="blocked()"></script>
</body>
</html>`;
