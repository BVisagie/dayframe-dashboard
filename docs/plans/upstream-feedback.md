# Bootstrap 6.0.0-alpha.2 follow-up drafts

Checked 22 December 2026. The maintainer already published the
[Show & Tell](https://github.com/orgs/twbs/discussions/43152) and
[linked both reports](https://github.com/twbs/bootstrap/discussions/43152#discussioncomment-19131029).
Another contributor opened the Prose issue. Use the existing threads below.
These replies are drafts for the maintainer. Check for new replies and fixes
before posting. The [October research and original drafts](https://github.com/BVisagie/dayframe-dashboard/blob/a6d7d1b085d167af48bc72ae5a6df5c6a24193a3/docs/plans/upstream-feedback.md)
record the alpha.1 results.

## Show & Tell launch draft

Optional update to [Dayframe’s launch thread](https://github.com/orgs/twbs/discussions/43152).

> [Dayframe](https://bvisagie.github.io/dayframe-dashboard/) now runs Bootstrap
> 6.0.0-alpha.2. The most useful changes for us are the workarounds we could
> delete. Datepicker preserves the original input and its listeners, the
> checked switch uses its indicator token, and chip buttons have their own
> focus ring.
>
> Try the Calendar date field or the Feeds filters with a keyboard. For a tour
> of what Bootstrap handles, turn on the Bootstrap lens. Our
> [upgrade log](https://github.com/BVisagie/dayframe-dashboard/blob/main/docs/bootstrap-log.md)
> covers what changed and where we still need application code. I’d welcome
> feedback on the integration, especially from anyone using these components
> with Svelte.

## How to reproduce

The examples use the stock npm distribution, including the default `--bs-`
prefix. Save each HTML block separately beside a `node_modules` directory
containing `bootstrap@6.0.0-alpha.2`. Serve that directory over local HTTP
so the module can load. The SHA-384 hashes match the package files.
These examples are independent of the dashboard.

All three examples ran in the pinned Playwright 1.66.1 Resolute image on
Linux with local assets. Chromium 161.0.8219.4, Firefox 162.0.1 and WebKit
27.2 agreed on the results below. Measurements are in CSS pixels. The
upstream links point to the source reviewed on 22 December. Browser results
cover the published alpha.2 build.

## Navigation in a column

Reply to [Bootstrap issue #43162](https://github.com/twbs/bootstrap/issues/43162).
The [wrapper rule](https://github.com/twbs/bootstrap/blob/21505adff2131b279d8ebff3b91fc1f9d5ba7350/scss/_nav-overflow.scss#L10-L15)
still sets `flex: 1 1 0` regardless of the parent’s direction.

> I retested this in alpha.2 on Chromium, Firefox and WebKit. At 1920×1080
> the initialized nav is 46px high. Its wrapper takes 500px, leaving 454px
> between the nav and the main content. Adding `.flex-grow-0` to the wrapper
> leaves just the 1px border. Could the Nav overflow docs show that utility
> for column parents? It lets row layouts keep their current behaviour.

Run the example, then add `flex-grow-0` to `#wrapper` and reload.

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>.nav-overflow grows in a column flex container</title>
    <link
      rel="stylesheet"
      href="./node_modules/bootstrap/dist/css/bootstrap.min.css"
      integrity="sha384-MKn5NWVBEuQXJE7TSKSgPUmMiSCmVTfCsR+VSSeQpHnoyJQZZFn/kBn+Ht5jZDPQ"
      crossorigin="anonymous"
    />
  </head>
  <body>
    <!-- A common page shell: header, nav, main that fills the rest of the viewport -->
    <div class="d-flex flex-column min-vh-100">
      <header class="p-3 border-bottom">Header</header>
      <div
        class="nav-overflow border-bottom"
        data-bs-toggle="nav-overflow"
        id="wrapper"
      >
        <ul class="nav nav-pills">
          <li class="nav-item">
            <a class="nav-link active" aria-current="page" href="#">Overview</a>
          </li>
          <li class="nav-item"><a class="nav-link" href="#">Activity</a></li>
          <li class="nav-item"><a class="nav-link" href="#">Settings</a></li>
        </ul>
      </div>
      <main class="flex-grow-1 p-3" id="main">
        Main content should start directly below the nav.
      </main>
    </div>

    <script
      type="module"
      src="./node_modules/bootstrap/dist/js/bootstrap.bundle.min.js"
      integrity="sha384-+PW0IDVGGwmpaBQvcXY+W0BcpHpITFB3dSfSoGvDdHtLbrLpSbpGcvtQRM/BJpz+"
      crossorigin="anonymous"
    ></script>
    <script>
      window.addEventListener('load', () => {
        const wrapper = document.getElementById('wrapper');
        const nav = wrapper.querySelector('.nav');
        const main = document.getElementById('main');
        console.log('nav height:', nav.offsetHeight, 'px');
        console.log('.nav-overflow height:', wrapper.offsetHeight, 'px');
        console.log(
          'gap between nav and main:',
          main.getBoundingClientRect().top - nav.getBoundingClientRect().bottom,
          'px',
        );
      });
    </script>
  </body>
</html>
```

## Raised cards on a tinted page

Reply to [v6 Feedback #43163](https://github.com/orgs/twbs/discussions/43163).
The [background scale](https://github.com/twbs/bootstrap/blob/21505adff2131b279d8ebff3b91fc1f9d5ba7350/scss/_theme.scss)
still uses the same body and numbered steps. The original Sass configuration
still compiles with alpha.2. The [suggested local scale](https://github.com/twbs/bootstrap/discussions/43163#discussioncomment-19219578)
also works for the nested components below.

> Thanks for the suggestion to set the background scale on the card. I
> tried it with alpha.2 in both schemes across Chromium, Firefox and WebKit.
> In dark mode the page is #080a0c, the card, list item and table cell are
> #0f1214, and the header is #171a1d. Light mode keeps the white card and
> tinted header. That solves this example without changing each component’s
> token map. Would a scoped scale make a useful example in the theme guide?

Switch the browser colour scheme between light and dark. From top to bottom,
A uses a `.bg-2` canvas, B changes the card background on a custom scale,
and C scopes two steps to the card. Values below are sRGB samples of the
computed backgrounds. This example covers only the listed components.
Aliases and focus ring colours resolved on `:root` can still use the page
scale. Check them separately before applying this pattern to controls.

| Case    | Canvas    | Card      | Header    | List item and table cell |
| ------- | --------- | --------- | --------- | ------------------------ |
| A light | `#f1f2f3` | `#ffffff` | `#f6f7f8` | `#ffffff`                |
| A dark  | `#171a1d` | `#080a0c` | `#0f1214` | `#080a0c`                |
| B light | `#f1f2f3` | `#ffffff` | `#ffffff` | `#f1f2f3`                |
| B dark  | `#080a0c` | `#0f1214` | `#0f1214` | `#080a0c`                |
| C light | `#f1f2f3` | `#ffffff` | `#f6f7f8` | `#ffffff`                |
| C dark  | `#080a0c` | `#0f1214` | `#171a1d` | `#0f1214`                |

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Tinted canvas with raised cards</title>
    <link
      rel="stylesheet"
      href="./node_modules/bootstrap/dist/css/bootstrap.min.css"
      integrity="sha384-MKn5NWVBEuQXJE7TSKSgPUmMiSCmVTfCsR+VSSeQpHnoyJQZZFn/kBn+Ht5jZDPQ"
      crossorigin="anonymous"
    />
    <style>
      .option-b {
        --bs-bg-body: light-dark(var(--bs-gray-050), var(--bs-gray-975));
        --bs-bg-1: light-dark(var(--bs-white), var(--bs-gray-950));
      }
      .option-b .card { --bs-card-bg: var(--bs-bg-1); }
      .option-c {
        background-color: light-dark(var(--bs-gray-050), var(--bs-gray-975));
      }
      .option-c .card {
        --bs-bg-body: light-dark(var(--bs-white), var(--bs-gray-950));
        --bs-bg-1: light-dark(var(--bs-gray-025), var(--bs-gray-900));
      }
    </style>
  </head>
  <body>
    <div class="p-3 bg-2 option-a"></div>
    <div class="p-3 bg-body option-b"></div>
    <div class="p-3 option-c"></div>
    <template>
      <div class="card">
        <div class="card-header">Header</div>
        <div class="card-body">
          <ul class="list-group"><li class="list-group-item">Item</li></ul>
          <table class="table"><tbody><tr><td>Cell</td></tr></tbody></table>
        </div>
      </div>
    </template>
    <script>
      const sample = document.querySelector('template');
      for (const canvas of document.querySelectorAll('body > div')) {
        canvas.append(sample.content.cloneNode(true));
      }
    </script>
  </body>
</html>
```

## Prose in a wide feed row

Reply to [Bootstrap issue #43530](https://github.com/twbs/bootstrap/issues/43530).
The [Prose styles](https://github.com/twbs/bootstrap/blob/21505adff2131b279d8ebff3b91fc1f9d5ba7350/scss/content/_prose.scss#L22-L30)
still cap and centre the block. The [guide](https://github.com/twbs/bootstrap/blob/21505adff2131b279d8ebff3b91fc1f9d5ba7350/site/src/content/docs/content/prose.mdx)
doesn’t explain that behaviour.

> We hit this with a short Markdown excerpt below a feed heading. In this
> alpha.2 example, the excerpt starts 435px to the right of the heading at
> 1920px and 115px at 1280px. At 1024px they line up, which makes the issue
> easy to miss. Adding `.max-w-100` to `.prose` aligns the two at all three
> widths in Chromium, Firefox and WebKit. Could the docs mention the 1000px
> cap and this opt-out while you consider changing the default?

Compare the logged offset at each width with and without `max-w-100` on
`#excerpt`. The available row widths are 1870, 1230 and 974px respectively.

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>.prose centres itself in a wide parent</title>
    <link
      rel="stylesheet"
      href="./node_modules/bootstrap/dist/css/bootstrap.min.css"
      integrity="sha384-MKn5NWVBEuQXJE7TSKSgPUmMiSCmVTfCsR+VSSeQpHnoyJQZZFn/kBn+Ht5jZDPQ"
      crossorigin="anonymous"
    />
  </head>
  <body class="p-3">
    <!-- Short Markdown-rendered excerpts inside list rows. View in a window wider than 1100px. -->
    <ul class="list-group">
      <li class="list-group-item">
        <h3 class="h6 mb-1" id="title">Release notes</h3>
        <div class="prose" id="excerpt">
          <p>
            A short excerpt rendered from Markdown, with a <a href="#">link</a>.
          </p>
        </div>
      </li>
    </ul>
    <script>
      window.addEventListener('load', () => {
        const title = document.getElementById('title').getBoundingClientRect();
        const excerpt = document
          .getElementById('excerpt')
          .getBoundingClientRect();
        console.log(
          'heading left:',
          title.left,
          'excerpt left:',
          excerpt.left,
          'offset:',
          excerpt.left - title.left,
          'px',
        );
      });
    </script>
  </body>
</html>
```
