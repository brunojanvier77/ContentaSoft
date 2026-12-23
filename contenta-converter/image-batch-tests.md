# Testing Windows image batches

Use copies of files you can share and a fresh destination for each run. Check the installed build's format support. Start with a few representative inputs before scaling up. The sizes and times below are suggested test goals, not performance claims.

| Workflow | Suggested test | What to inspect |
| --- | --- | --- |
| WMF to PNG for a software migration | 5,000 files in 30 minutes | Compare thin lines, labels, fonts and transparent regions against a trusted render at the same size. Record peak memory and missing outputs. |
| EPS to PNG for a client preview | 100 files in 5 minutes | Include embedded fonts, clipped artwork and unusual bounding boxes. Compare edges and colors with a reference preview. Check any contact sheet separately. |
| Kodak Photo CD to TIFF for restoration | 100 standard-resolution scans | Match the chosen resolution and color space to a trusted decode. Compare shadow detail and highlight clipping on the same regions. Flag any additional clipping. |
| WebP to JPEG for marketplace listings | 500 files in 5 minutes | Include transparency and SKU names with leading zeros. Check white backgrounds, edge halos and exact filename stems. |

## Run and record

1. List each source path and expected output path. Resolve duplicate names before timing. If a format or option is unavailable, record that limitation.
2. Note the build, licence mode, Windows version, CPU, RAM, storage, output dimensions and settings. Label repeated fixtures so a throughput run is distinguishable from a test of diverse files.
3. Time from starting conversion until the last output closes. Match paths, open each result with an independent decoder and list missing, unreadable or overwritten files. Inspect representative images and record how many you checked visually.
4. Report elapsed time and quality separately. If you tried only a small sample, give the actual sample size and leave the larger target unverified.

For document grouping and page checks, see [archive tests](archive-tests.md).
