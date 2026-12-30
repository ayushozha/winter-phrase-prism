# Phrase Prism

How literal is a compound in this sentence? Compare its context to labeled examples on a zero-to-five scale.

[Open Phrase Prism](https://winterlabs.srv1165436.hstgr.cloud/phrase-prism/) · [Watch the 18-second film](https://winterlabs.srv1165436.hstgr.cloud/phrase-prism/watch.html) · [Read the project notes](projects/phrase-prism/README.md)

[![Phrase Prism film poster](projects/phrase-prism/poster.jpg)](https://winterlabs.srv1165436.hstgr.cloud/phrase-prism/watch.html)

Built for [SemEval 2027 Task 5 · ComPartMent](https://sites.google.com/view/semeval-compartment). OpenAI Codex developed the project and tests at Ayush Ojha’s request. See the [full credits and limitations](projects/phrase-prism/README.md) for the methods, data and tools used.

## Run locally

Use Node.js 22 or newer and Python 3.12 from the repository root. The browser build uses Node's built-in modules.

```sh
npm test
npm run build
npm start
```

Open [the local app](http://127.0.0.1:8090/phrase-prism/). The server binds to loopback. The film streams from Winter Labs.

## Browser checks

In a Python virtual environment, run these commands after the build. The test starts its own server for desktop and mobile checks.

```sh
python -m pip install -r test/requirements.txt
python -m playwright install chromium
python test/flows.py phrase-prism
```

To test the hosted app and film playback, run `python test/flows.py phrase-prism --url https://winterlabs.srv1165436.hstgr.cloud --video`.

## Source and film

The [application source](projects/phrase-prism/) matches the [deployed project snapshot](https://github.com/ayushozha/winter-labs-2026/tree/b629026505c9d953a981ae38e6973d7a48311fbb/projects/phrase-prism/) byte for byte. The per-project build and test runner are adapted for this repository.

The [Motion Studio composition](https://github.com/ayushozha/winter-labs-2026/tree/b629026505c9d953a981ae38e6973d7a48311fbb/motion/phrase-prism) includes the creative brief and render checks. [Download the MP4](https://winterlabs.srv1165436.hstgr.cloud/films/phrase-prism.mp4). The film’s SHA-256 digest is `bc995b7adf1a9c8a6cc605b38cb3e5bf67972d59cf0f79905ccee033f7be101f`.
