# Netsa (ነፃ) Landing Page

## Run locally

Start the built-in Node.js web server from this directory:

```sh
node index.js
```

Then open `http://localhost:3000` in your browser. To use a different port, set
the `PORT` environment variable before starting the server.

Place your app build files inside the `downloads/` directory with the following names (or update the `href` links in `index.html`):

- `downloads/netsa.apk` — Android application package
- `downloads/netsa.jad` — Keypad (Java ME / J2ME) descriptor file for web/OTA installation
- `downloads/netsa.jar` — Keypad (Java ME / J2ME) archive file (referenced by `MIDlet-Jar-URL` inside `netsa.jad`)

> **Tip:** Make sure `MIDlet-Jar-URL` inside `downloads/netsa.jad` points to `netsa.jar` (or its full hosted URL) so keypad phones automatically fetch and install `netsa.jar` when downloading `netsa.jad`.
