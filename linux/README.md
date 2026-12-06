# linux/: the x86-64 Linux terminal (test only)

Until 2026-12-06 InkShell (InkDOSHub/InkShell) could run Alpine Linux x86-64 on this engine with a Linux
personality (`engine-src/src/linux.rs`), first as its main engine and later as a reserve. The owner retired it
from InkShell (item X86-OUT): InkShell now runs only the unkernel (a real Linux kernel in WebAssembly) and its
WASM programs. The x86 part lives here only, as a test.

| Path | What |
|---|---|
| `engine-src/` | The engine with the Linux personality (Rust, `wasm32-unknown-unknown`) |
| `worker.js` | The page-side worker that ran it in InkShell |
| `linux.patch`, `engine-base.txt` | The engine's changes against the InkSoC base |
| `tests/linux-test.mjs` | Boots Alpine x86-64 in Node and runs 20+ checks (shell, apk, WASM catalog, network) |
| `ENGINE.md` | The engine notes from InkShell |

`.github/workflows/linux-x86.yml` (manual, or a PR touching `linux/`) builds `engine-src` and runs the test. The
runtime files (Alpine rootfs, overlay, catalog) come from InkShell pinned at the last commit that had them
(`INKSHELL_PIN`). No new work is planned here: bug fixes only.
