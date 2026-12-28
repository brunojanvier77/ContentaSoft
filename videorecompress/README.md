# VideoRecompress Studio

Shrink phone, camera, drone and screen-recording videos by re-encoding them to H.265, AV1 or VP9 on Windows, one file or a whole folder at a time. The same install gives you the desktop app, the `videorecompress` CLI and an MCP server for AI agents.

[Download the free trial](https://www.contenta-software.com/videorecompress/) | [CLI reference](cli.md) | [MCP server reference](mcp-server.md)

Documented version: **2026.2.44**.

## What it does

- **Codecs**: H.264, H.265 (HEVC), AV1, VP9, or `copy` to keep the video stream.
- **Hardware encoding** on NVIDIA (NVENC), Intel (QSV) and AMD (AMF) when available, software encoding otherwise.
- **27 named presets** for common jobs (phone archive, wedding archive, dashcam, screen recordings, WhatsApp, Discord, YouTube Shorts, web MP4/AV1 WebM and more; `mcp-server.md` lists all 27 IDs and `videorecompress presets` prints their settings).
- **Batch** a folder with parallel workers; **watch** a folder and compress new files.
- **Checks every output** (duration, streams) before reporting success.
- **Extras**: resize, denoise, deinterlace, frame rate, trim, text or image watermark, SSIM/VMAF measurement.

## Install and PATH

The CLI is installed with the desktop app. A default install is per-user, in `%LOCALAPPDATA%\Programs\VideoRecompressStudio\`, and the installer adds that folder to your user `PATH`. Open a new terminal after installing, then check:

```powershell
videorecompress --version    # 2026.2.44 or later (prints the build id after a +)
videorecompress status       # license, clean files left, bundled tools, GPU encoders
```

If `videorecompress` is not found, or `--version` prints an older number, call the exe by its full path or remove the older copy that comes first on `PATH`.

Inputs, `--output`, `--profile` and watermark images can be relative or full paths.

## Commands

Options available on every command (except `catalog` and `serve`): `--json` (one JSON object on stdout; logs go to stderr), `--plain`, `--quiet`, `-v`/`--verbose` and `--progress`. The [CLI reference](cli.md) lists every option of every command.

| Command | What it does |
|---------|--------------|
| `info <file>` | Codec, resolution, duration, HDR, audio and subtitles |
| `recompress <input>` | Re-encode one video |
| `batch <input-dir>` | Re-encode every video in a folder |
| `presets` | List the named presets (`--preset <id>` for one preset's full settings) |
| `formats` | List the containers and codecs it reads and writes (`--input` / `--output` to filter) |
| `profile save\|load\|validate <file>` | Save settings to JSON and reuse them |
| `watch <dir>` | Compress new videos that appear in a folder |
| `register <email> <key>` | Register a license key |
| `status` | License state, bundled tools, GPU encoders |
| `serve` | Start the MCP server (stdio) |

## Examples

The examples use the 2026.2.44 spellings.

```powershell
# What is in the file?
videorecompress info video.mp4
videorecompress info video.mp4 --json

# Defaults: H.265, CRF 23, output keeps the source name
videorecompress recompress video.mp4 --output .\compressed

# Archive quality: H.265 CRF 18 with the slower encoder preset
videorecompress recompress video.mp4 --codec h265 --crf 18 --encoder-preset slow --output .\archive

# Start from a named preset
videorecompress recompress video.mp4 --preset phone_archive --output .\phone

# A whole folder with a named preset, 2 files at a time
videorecompress batch .\videos --preset phone_archive --workers 2 --output .\compressed

# A whole folder to AV1, with JSON progress lines for scripts
videorecompress batch .\videos --codec av1 --crf 35 --output .\av1 --json --progress

# Text watermark in the top-right corner
videorecompress recompress video.mp4 --watermark-text "Draft" --watermark-position TopRight --output .\review

# Keep only the first 10 seconds
videorecompress recompress video.mp4 --trim-mode keep-first --trim-duration 10 --output .\first10

# Keep 0:05 to 0:12 of the source
videorecompress recompress video.mp4 --trim-mode custom --trim-start 5 --trim-end 12 --output .\clip

# Save a preset plus your own audio settings, then reuse it
videorecompress profile save wedding.json --preset wedding_archive --audio-mode reencode --audio-codec aac --audio-bitrate 192
videorecompress profile validate wedding.json
videorecompress recompress video.mp4 --profile wedding.json --output .\wedding

# See one preset's settings
videorecompress presets --preset wedding_archive

# Compress new files dropped into a folder (Ctrl+C to stop)
videorecompress watch .\incoming --preset phone_archive --output .\compressed
```

`--output` is a folder, not a file name. Outputs keep the source file name.

## Two kinds of "preset"

- `--preset <id>` on `recompress`, `batch`, `watch` and `profile save` picks one of the named presets below. Any flag you also pass (for example `--crf 20`) overrides that one setting.
- `--encoder-preset` is the encoder speed: `ultrafast` to `veryslow`, or an SVT-AV1 number 0-13. Default `medium`.
- The MCP tools take a `preset` parameter with the same IDs.

## recompress / batch options

| Option | Values | Default |
|--------|--------|---------|
| `--codec` | `h264`, `h265`, `av1`, `vp9`, `copy` | `h265` |
| `--crf` | 0-63, lower = better quality | `23` |
| `--quality-mode` | `crf`, `cbr`, `twopass` | `crf` |
| `--bitrate` | kbps, for `cbr` / `twopass` | |
| `--encoder-preset` | `ultrafast`..`veryslow`, or 0-13 for SVT-AV1 | `medium` |
| `--preset` | named preset used as the base settings | |
| `--hw-accel` | `auto`, `nvenc`, `qsv`, `amf`, `software` | `auto` |
| `--audio-mode` | `copy`, `reencode`, `remove` | `copy` |
| `--audio-codec` | `aac`, `opus`, `mp3`, `flac`, `ac3`, `eac3` | `aac` |
| `--audio-bitrate` | kbps | `128` |
| `--container` | `mp4`, `mkv`, `webm` | `mp4` |
| `--width` / `--height` | maximum size in pixels, 0 = keep; smaller videos are not enlarged | `0` |
| `--denoise` | `off`, `light`, `medium`, `strong` | `off` |
| `--deinterlace` | `off`, `yadif`, `yadif-bob` | `off` |
| `--watermark-text` / `--watermark-image` | text, or a PNG/JPG path | |
| `--watermark-position` | `TopLeft`, `TopCenter`, `TopRight`, `CenterLeft`, `Center`, `CenterRight`, `BottomLeft`, `BottomCenter`, `BottomRight` | `BottomRight` |
| `--watermark-opacity` / `--watermark-scale` | 0-100 / 5-100 % of the video width | `70` / `25` |
| `--trim-mode` + `--trim-start` / `--trim-end` / `--trim-duration` | `none`, `skip-start`, `skip-end`, `keep-first`, `custom`; seconds of the source | `none` |
| `--fps` / `--fps-mode` | target frame rate / `auto`, `cfr`, `vfr` | / `auto` |
| `--overwrite` | replace an existing output | off |
| `--skip-existing` | skip a file whose output already exists, so a re-run only does what is missing | off |
| `--profile` | load settings from a JSON profile | |
| `--measure-quality` | measure SSIM/VMAF after encoding | off |

`batch` adds `--include` / `--exclude` (glob, e.g. `"*.mp4"`), `-r/--recursive`, `-w/--workers` and `--report <file.csv>` (one row per input: file, status, output, output codec, trial watermark, error).

### Option checks

Since 2026.2.22 a value the CLI does not know is refused with exit code 2 and a sentence that names the option and the valid values. Before that, `--codec h264x` quietly encoded H.265 and exited 0.

- Unknown `--codec`, `--hw-accel`, `--container`, `--quality-mode`, `--audio-mode`, `--audio-codec`, `--denoise`, `--deinterlace`, `--trim-mode`, `--fps-mode` and `--watermark-position` values exit 2. `hevc` is accepted as `h265` and `sw` as `software`.
- `--crf` must be 0-63. `--quality-mode cbr` or `twopass` needs `--bitrate`.
- H.264 or H.265 into `--container webm` is refused; WebM takes VP9 or AV1.
- `--fps` alone sets a constant frame rate. A `--fps-mode` that would ignore it is an error.
- A trim with no length (`keep-first`, `skip-start`, `skip-end` without `--trim-duration`), an end before the start, or a trim that removes the whole video is refused before encoding starts.
- `--preset gif_creator`, `youtube_thumbnails` and `video_contact_sheet` produce several files, so only `batch` accepts them (MCP: `batch_recompress`). `recompress` refuses them.
- A broken profile JSON and an output folder that cannot be created exit 2; a profile path that cannot be written exits 1. Each gives a message, not a stack trace.

Trim times are measured on the source video. `keep-first` keeps the first `--trim-duration` seconds, `skip-start` and `skip-end` drop that many seconds from the start or the end, and `custom` keeps `--trim-start` to `--trim-end`. The output check compares the result with the trimmed length.

## Presets

`videorecompress presets` lists them; the savings column is the app's own estimate, and real results depend on the source. If re-encoding would make a file bigger, the original video is kept and the CLI says so. Presets with a fixed output size (for example `whatsapp` or `4k_to_1080p`) treat that size as a maximum: a smaller video keeps its resolution.

| ID | Codec | CRF | Est. savings |
|----|-------|-----|--------------|
| `phone_archive` | H.265 | 23 | 40-50% |
| `youtube_raw` | H.265 | 20 | 30-40% |
| `security_archive` | H.265 | 28 | 50-60% |
| `wedding_archive` | H.265 | 18 | 25-35% |
| `max_savings` | AV1 | 35 | 55-70% |
| `av1_max_savings` | AV1 | 33 | 60-75% |
| `quick_h264` | H.264 | 23 | 20-30% |
| `web_optimized` | VP9 | 30 | 45-55% |
| `drone_footage` | H.265 | 21 | 50-65% |
| `screen_recording` | H.265 | 26 | 55-70% |
| `4k_to_1080p` | H.265 | 22 | 65-80% |
| `dashcam_archive` | H.265 | 27 | 50-60% |
| `gaming_clips` | H.265 | 22 | 45-60% |
| `old_video_rescue` | H.265 | 20 | 40-60% |
| `whatsapp` | H.264 | 28 | 60-75% |
| `email_attachment` | H.264 | 28 | 55-70% |
| `discord_free` | H.264 | 32 | 70-85% |
| `twitter_x` | H.264 | 23 | 30-45% |
| `instagram_reels` | H.264 | 23 | 30-45% |
| `tiktok` | H.264 | 23 | 30-45% |
| `iphone_to_mp4` | H.264 | 20 | 10-25% |
| `youtube_shorts` | *(see `videorecompress presets`)* | | |
| `web_mp4` | *(see `videorecompress presets`)* | | |
| `web_av1_webm` | *(see `videorecompress presets`)* | | |
| `gif_creator` | tool | | |
| `youtube_thumbnails` | tool | | |
| `video_contact_sheet` | tool | | |

The last three are desktop-app tools (GIF, thumbnails, contact sheet) rather than re-encodes.

## JSON output

With `--json`, every command prints one JSON object on stdout and nothing else; logs go to stderr, so piping is safe. Every object has `success`, `exitCode`, `error` (one sentence, or `null`), `warnings[]`, `errors[]` and `outputs[]`, beside the command's own fields. During the trial it also carries `trialWatermarked`, `trialNotice`, `freeFilesRemaining` and `buyUrl` when they apply.

`recompress --json` adds `input`, `output`, `inputSize`, `outputSize`, `reductionPercent`, `keptOriginal`, `durationMs` and `integrityOk`.

`batch --json` prints one summary object at the end (`totalFiles`, `processed`, `failed`, `skipped` and the keys above), even when there is nothing to do: an empty folder or a folder of videos that already use the target codec gets a `message` such as `No video files found matching criteria.` or `All files skipped (same codec as target).`. Add `--progress` to get one line per finished file before the summary, `{"type":"progress","file":...,"completed":N,"total":T}`; a script that wants only the result skips the lines that start with `{"type":"progress"`.

## Watch folder

`videorecompress watch <dir>` scans the folder every 30 seconds and compresses new videos with a named preset. `--preset` defaults to `phone_archive`, `-o/--output` defaults to the source folder, and `-r/--recursive`, `--include`, `--exclude` and the watermark options are available.

## Exit codes

The four ContentaSoft CLIs share one table; `--help` ends with it and the [CLI reference](cli.md#exit-codes) lists it.

| Code | Name | Meaning |
|------|------|---------|
| 0 | `ok` | Everything asked for was done |
| 1 | `unexpected_error` | An error with no specific code (a bug or a broken install); see the log |
| 2 | `invalid_arguments` | Unknown option, missing or malformed value; nothing was done |
| 3 | `input_not_found` | Input not found or unreadable; nothing was done |
| 4 | `partial_failure` | Some items succeeded, some failed |
| 5 | `all_failed` | No item succeeded (a single-file command whose file failed) |
| 6 | `license_refused` | The license or the trial refused the run (also a key the server rejected in `register`) |
| 130 | `cancelled` | Cancelled (Ctrl+C) |

A failed `recompress` exits 5; a `batch` in which some files failed exits 4, and the other files are still written. `info` on a file that cannot be read exits 3.

A `watch` that cannot start (missing folder, unknown preset, bad watermark option) exits non-zero, so a service wrapper can tell it from a clean stop.

## Trial and license

- **No end date, no account, no card.** The trial converts every video you give it. Each computer gets **10 files without restrictions for life** (plus 10 more after you confirm the newsletter in the app); every later file carries a watermark and is cut at 10 minutes. The count is per computer, never per batch.
- The CLI, `watch` and the MCP server all spend the same allowance, and nothing stops working when it runs out: output is watermarked and capped.
- `videorecompress status` shows how many clean files are left. In `videorecompress status --json` the `license` object has `state` (`Trial` or `Registered`), `freeFilesRemaining`, `nextOutput` (`clean` or `watermark`) and `afterFreeFiles`; the MCP tool `get_license_status` returns the same object. Registering removes the watermark and the 10-minute cap.
- License: **$79 one-time** for a lifetime license; the [buy page](https://www.contenta-software.com/videorecompress/buy.php) also lists higher tiers and a quarterly plan.
- Register from the CLI with `videorecompress register <email> <key>`, or in the desktop app.

## MCP server

`videorecompress serve` starts an MCP server with 8 tools: `batch_recompress`, `estimate_savings`, `get_file_info`, `get_license_status`, `list_formats`, `list_presets`, `recompress_video` and `register_license`, each with a title and read-only, destructive and network hints. The legacy alias `analyze_video` is still accepted for `get_file_info`. See the [MCP reference](mcp-server.md).
