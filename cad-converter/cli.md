# 3D CAD Converter: command-line reference

`cadconvert` is the command line of 3D CAD Converter. It is installed with the desktop app, in `%LOCALAPPDATA%\Programs\CadConverter\`, and the installer adds that folder to your user `PATH`.

Generated from `cadconvert catalog`, version 1.2.11. The same reference is on the website: [www.contenta-software.com/3dcadconverter/docs/cli.html](https://www.contenta-software.com/3dcadconverter/docs/cli.html).

```powershell
cadconvert <command> [arguments] [options]
cadconvert convert part.step -o part.stl --quality fine
```

Every command has `--help`. Older spellings of some commands and options still work, so existing scripts keep running, but this reference and `--help` leave them out. The MCP server (`cadconvert serve`) is documented in [mcp-server.md](mcp-server.md).

## Commands

| Command | What it does |
|---|---|
| [`cadconvert bake-ao <file> --out <out>`](#cadconvert-bake-ao) | Bake per-vertex ambient occlusion into a static copy of the model (.ao.glb: geometry, base colour, metallic and roughness factors; no skins, animations or other texture maps) and a ground contact-shadow decal (.shadow.png). |
| [`cadconvert bake-env <file> --out <out>`](#cadconvert-bake-env) | Prefilter an HDR/EXR sky panorama into a Babylon .env v2 IBL environment. |
| [`cadconvert bake-impostor <file> --out <out>`](#cadconvert-bake-impostor) | Render N orthographic azimuth views into a far-card impostor atlas, JSON descriptor and optional GLB. |
| [`cadconvert bake-pbr <file> --out <out>`](#cadconvert-bake-pbr) | Synthesize seamless PBR maps (albedo, normal, ORM) and optional standalone KTX2 from one texture. |
| [`cadconvert batch <input>`](#cadconvert-batch) | Batch convert a folder of 3D files. A 2D drawing (DXF/DWG without 3D faces) is left out: JSON leftOut, line "{n} 2D drawings left out, {m} 3D files converted", exit code unchanged. After the free conversions an unlicensed PC writes 3 trial exports a day; a file past them is left out: JSON trialLeftOut, line "Left out by the trial's daily number: {n} of {total}", exit code 4. Neither is counted as failed. |
| [`cadconvert catalog`](#cadconvert-catalog) | Print every CLI command and MCP tool as JSON (for AI agents, docs and the website). |
| [`cadconvert convert <input>`](#cadconvert-convert) | Convert a 3D file, or several in one run (cadconvert convert a.step b.step c.step -f glb): one run for many files is much faster than one run per file. For a whole folder use batch. A 2D drawing (DXF/DWG without 3D faces) is left out: JSON leftOut, line "{n} 2D drawings left out, {m} 3D files converted", exit code unchanged. After the free conversions an unlicensed PC writes 3 trial exports a day; a file past them is left out: JSON trialLeftOut, line "Left out by the trial's daily number: {n} of {total}", exit code 4. Neither is counted as failed. |
| [`cadconvert formats`](#cadconvert-formats) | List all supported 3D formats. |
| [`cadconvert info <file>`](#cadconvert-info) | Display information about a 3D file. |
| [`cadconvert register <email> <key>`](#cadconvert-register) | Register your license. |
| [`cadconvert render <file> --out <out>`](#cadconvert-render) | Draw a lit PNG thumbnail of a 3D file from one or more views. |
| [`cadconvert serve`](#cadconvert-serve) | Start MCP server for AI agent integration. |
| [`cadconvert status`](#cadconvert-status) | Show the license and trial state: registered or trial, free conversions left (the trial has no end date), and trial exports left today after them (Draft quality with a trial note). |
| [`cadconvert watch <input>`](#cadconvert-watch) | Watch a folder and auto-convert new 3D files. After the free conversions an unlicensed PC writes 3 trial exports a day; a file past them is left out: JSON trialLeftOut, line "Left out by the trial's daily number: {n} of {total}", exit code 4. It is not counted as failed. |
| [`cadconvert web <input>`](#cadconvert-web) | Convert a 3D file to a compressed Y-up GLB under a size budget (default 1 MB). |

## Output options

These options work the same way in the four ContentaSoft command lines. `catalog` and `serve` take none of them: `catalog` always prints JSON and `serve` keeps stdout for the MCP protocol.

| Option | Description |
|---|---|
| `--json` | Print one JSON object on stdout (success, exitCode, error, warnings, errors, outputs + the command's fields); nothing else goes to stdout. |
| `--plain` | Plain text: no colours, no escape codes, ASCII tables. Automatic when stdout is a pipe or a file, or when NO_COLOR is set. |
| `--quiet` | Print errors only. |
| `--verbose` | Verbose output: details and, on an error, the stack trace. |
| `--progress` | With --json: before the result object, one line per finished item, {"type":"progress","file":NAME,"completed":N,"total":T}. |

## Exit codes

The same table in the four ContentaSoft command lines. `--help` ends with it and `catalog` lists it.

| Code | Name | Meaning |
|---|---|---|
| 0 | `ok` | OK: everything asked for was done. |
| 1 | `unexpected_error` | Unexpected error (a bug or a broken install); see the log. |
| 2 | `invalid_arguments` | Invalid arguments: unknown option, missing or malformed value; nothing was done. |
| 3 | `input_not_found` | Input not found or unreadable; nothing was done. |
| 4 | `partial_failure` | Partial failure: some items succeeded, some failed. |
| 5 | `all_failed` | All failed: no item succeeded. |
| 6 | `license_refused` | License or trial refused the run. |
| 130 | `cancelled` | Cancelled (Ctrl+C). |

## JSON output

With `--json` a command prints one JSON object on stdout and nothing else; logs go to stderr. Every object has these keys, beside the fields of the command itself:

| Key | Meaning |
|---|---|
| `success` | `true` when the run did everything it was asked to do |
| `exitCode` | the process exit code (see Exit codes) |
| `error` | one sentence when the run failed, otherwise `null` |
| `warnings` | notes about the run that did not stop it |
| `errors` | one entry per item that failed (a batch keeps going) |
| `outputs` | the files the run wrote |

Trial keys, present only when they apply:

| Key | Meaning |
|---|---|
| `trialWatermarked` | the output carries the trial watermark |
| `trialExport` | the output is a trial export |
| `trialNotice` | one sentence about the trial, for the user |
| `freeFilesRemaining` | free full-quality files left on this computer |
| `buyUrl` | where to buy a licence |
| `listPriceUsd` |  |

With `--json --progress` a long command first prints one progress line per finished item (NDJSON), then the result object last. A script that wants only the result skips the lines that start with `{"type":"progress"`. Progress keys:

| Key | Meaning |
|---|---|
| `type` | always `"progress"` |
| `file` | the file that finished |
| `completed` | items finished so far |
| `total` | items in the run |

## Command reference

### cadconvert bake-ao

Bake per-vertex ambient occlusion into a static copy of the model (.ao.glb: geometry, base colour, metallic and roughness factors; no skins, animations or other texture maps) and a ground contact-shadow decal (.shadow.png).

```
cadconvert bake-ao <file> --out <out> [options]
```

| Argument | Description |
|---|---|
| `<file>` | 3D model to bake (.glb, .gltf, .obj, .fbx, .step, .stl, ...) |

| Option | Type | Description |
|---|---|---|
| `--out` | string, required | Output prefix or directory (writes \<prefix\>.ao.glb, \<prefix\>.shadow.png, \<prefix\>.shadow.json). |
| `--samples` | integer | Hemisphere occlusion ray count (8 to 256). |
| `--max-distance` | number | Max ray occlusion distance in world units (0 = auto 35% of model diagonal). |
| `--strength` | number | Ambient occlusion contrast exponent (0.1 to 3). |
| `--no-vertex-ao` | boolean | Skip baking per-vertex AO into .ao.glb (emit only the contact-shadow decal). |
| `--no-shadow` | boolean | Skip baking the ground contact-shadow decal (emit only .ao.glb). |
| `--shadow-size` | integer | Square contact-shadow decal size in pixels (64 to 1024). |
| `--shadow-padding` | number | Extra shadow quad margin around model XZ footprint (0.0 to 1.5). |

Output options: `--json`, `--plain`, `--quiet`, `--verbose`, `--progress`.

### cadconvert bake-env

Prefilter an HDR/EXR sky panorama into a Babylon .env v2 IBL environment.

```
cadconvert bake-env <file> --out <out> [options]
```

| Argument | Description |
|---|---|
| `<file>` | Equirectangular HDR sky panorama (.hdr or .exr). |

| Option | Type | Description |
|---|---|---|
| `--out` | string, required | Output .env file path (for example sky.env). |
| `--size` | integer | Cubemap face size in pixels (power of two, 64 to 512). |
| `--samples` | integer | GGX importance sample count per roughness mip texel (8 to 512). |

Output options: `--json`, `--plain`, `--quiet`, `--verbose`, `--progress`.

### cadconvert bake-impostor

Render N orthographic azimuth views into a far-card impostor atlas, JSON descriptor and optional GLB.

```
cadconvert bake-impostor <file> --out <out> [options]
```

| Argument | Description |
|---|---|
| `<file>` | 3D model file to bake into an impostor atlas (any format `formats --input` lists). |

| Option | Type | Description |
|---|---|---|
| `--out` | string, required | Output directory or file prefix (writes \<prefix\>.impostor.png/webp, \<prefix\>.impostor.json, and optional .impostor.glb). |
| `--angles` | integer | Evenly spaced azimuth angles (4 to 16). |
| `--pitch` | number | Camera elevation angle in degrees (-45 to 45). |
| `--tile-size` | integer | Square tile resolution in pixels (64 to 1024). |
| `--format` | string | Atlas image format: png (default) or webp. |
| `--emit-glb` | boolean | Also write a ready-to-instance crossed-card \<prefix\>.impostor.glb billboard mesh (needs an even --angles). |

Output options: `--json`, `--plain`, `--quiet`, `--verbose`, `--progress`.

### cadconvert bake-pbr

Synthesize seamless PBR maps (albedo, normal, ORM) and optional standalone KTX2 from one texture.

```
cadconvert bake-pbr <file> --out <out> [options]
```

| Argument | Description |
|---|---|
| `<file>` | Source albedo/diffuse texture (.png, .jpg, .webp, .ktx2). |

| Option | Type | Description |
|---|---|---|
| `--out` | string, required | Output prefix or directory (writes \<prefix\>.albedo.png, .normal.png, .orm.png, .pbr.json and optional .ktx2). |
| `--seamless` | boolean | Make the texture seamlessly tileable with toroidal cross-blending before generating maps. |
| `--normal-strength` | number | Normal map slope strength (0.1 to 10). |
| `--invert-normal-y` | boolean | Flip normal green channel for DirectX (-Y) instead of OpenGL/glTF (+Y). |
| `--roughness-min` | number | Minimum roughness value (0.0 to 1.0). |
| `--roughness-max` | number | Maximum roughness value (roughness-min to 1.0). |
| `--metallic` | number | Constant metallic channel written into ORM blue (0.0 to 1.0). |
| `--ao-strength` | number | Cavity ambient occlusion strength (0 to 2). |
| `--invert-roughness` | boolean | Invert luminance-to-roughness mapping (bright areas rougher instead of smoother). |
| `--ktx2` | boolean | Also emit standalone KTX2 textures (ETC1S for albedo, UASTC for normal and ORM) via gltfpack. |
| `--ktx2-quality` | integer | KTX2 encoding quality (1 to 10). |

Output options: `--json`, `--plain`, `--quiet`, `--verbose`, `--progress`.

### cadconvert batch

Batch convert a folder of 3D files. A 2D drawing (DXF/DWG without 3D faces) is left out: JSON leftOut, line "{n} 2D drawings left out, {m} 3D files converted", exit code unchanged. After the free conversions an unlicensed PC writes 3 trial exports a day; a file past them is left out: JSON trialLeftOut, line "Left out by the trial's daily number: {n} of {total}", exit code 4. Neither is counted as failed.

```
cadconvert batch <input> [options]
```

| Argument | Description |
|---|---|
| `<input>` | Input folder. |

| Option | Type | Description |
|---|---|---|
| `--format` | string | Target format. |
| `--report` | string | Write a CSV report of the batch to this file: one row per input with input and output file, formats, triangles before and after, output size, size budget, within budget yes/no, duration and result or error. |
| `--output` | string | Output folder. Default: \<input\>\_converted next to the input folder. |
| `--include` | string[] | Only files matching this pattern, e.g. \*.step or parts\\\*.stp; repeat the option or separate patterns with ';' or ','. A pattern with \* or ? is matched against the file name and the path below the folder; other text is part of that path. |
| `--exclude` | string[] | Leave out files matching this pattern, e.g. \*\_old.step or archive; repeat the option or separate patterns with ';' or ','. Same matching as --include. |
| `--recursive` | boolean | Include subfolders (the default; -r false converts the folder itself only). |
| `--workers` | integer | Parallel workers (default: the number of processors). |
| `--quality` | string | Mesh quality for STEP/IGES/BREP sources: a preset (draft, standard, fine, ultrafine) or a linear deflection in mm (0.1 = standard; lower = finer). Default: standard. |
| `--angular` | string | Angular deflection in radians (0.5 = about 29 degrees; lower = smoother curves). Default: the preset's value (0.5 for standard and for a numeric --quality). |
| `--repair` | boolean | Repair STEP/IGES/BREP surfaces before meshing: fixes broken edges and faces and closes small gaps. No effect on mesh sources (STL, OBJ ...) |
| `--units` | string | Target units (mm, cm, in, m, ft). |
| `--binary` | boolean | Binary output for STL/PLY. |
| `--up-axis` | string | Rotate the model so this axis points up: y (game engines, glTF, three.js) or z (CAD, 3D printing). Default: unchanged, except that a STEP/IGES/BREP source written as glTF/GLB (Y-up by specification) is turned Y-up so it stands upright. Use z or unchanged to keep the CAD axes. A STEP/IGES/BREP re-export cannot be rotated and says so. |
| `--decimate` | string | Reduce mesh sources (STL, OBJ, PLY, glTF, FBX, 3MF ...) to this share of their triangles: 0.25 or 25% keeps about a quarter. STEP/IGES/BREP are tessellated, not reduced - use --quality. |
| `--max-size` | string | glTF/GLB only: the largest file to write, in MB (5, 0.5 or 15MB; 1 MB = 1,000,000 bytes). A file over it is written again with fewer triangles until it fits, down to 5% of its triangles. One that still does not fit is written at the smallest size reached, reported as over budget, and the exit code is 4 (partial). On a glTF/GLB source the textures come first: with --textures their size limit is lowered; with textures kept as they are, they are converted to WebP (then scaled down) before any triangle goes. |
| `--compress` | boolean | glTF/GLB only: compress the meshes with meshopt (gltfpack); the file is often 5 to 10 times smaller. The viewer must support EXT_meshopt_compression (three.js, Babylon.js, Blender 3.0+, Unity glTFast). |
| `--assembly` | string | STEP assemblies: preserve (default) writes one file per top-level body of a STEP that has several; merge writes every body into one file. A one-root assembly is one file either way, except with parts: one file per placed part at every depth of the assembly, in assembly position, named after the part (a repeated part gets \_1, \_2 ...); a glTF/GLB keeps every part as a named node of one file. For glTF/GLB output, merge also joins the meshes into one (node names are not kept), but only together with a web option (--textures, --lods, --quantize, --compress-fallback, --keep-extras); a plain conversion or --compress alone keeps the nodes. |
| `--textures` | string | glTF/GLB only: keep (default), ktx2 or webp. ktx2 converts every texture to KTX2 (Basis Universal), the one format that stays compressed in GPU memory; the viewer needs a KTX2 transcoder (three.js KTX2Loader, Babylon.js). webp makes the download smaller only. |
| `--keep-textures` | string | glTF/GLB only: all (default, keep all texture maps), base-color (keep baseColorTexture only and strip normal, metallic-roughness, occlusion, emissive and KHR material texture maps) or none (strip all textures). |
| `--texture-mode` | string | With --textures ktx2: auto (default: ETC1S for colour textures, UASTC for normal and data maps), etc1s (smallest) or uastc (best quality, larger). |
| `--base-color` | string | glTF/GLB output from FBX, OBJ, DAE and other mesh sources: a PNG or JPEG put on every material that has texture coordinates, with a white base colour (an asset pack's shared colour atlas, which its FBX files do not link). |
| `--texture-dir` | string | glTF/GLB output from FBX, OBJ, DAE and other mesh sources: a folder searched by file name (and for a PNG or JPEG of the same name) for a texture the source links but that is not where the link says. A link found nowhere is removed with a note. |
| `--texture-quality` | string | Texture encoding quality, 1 (smallest) to 10 (best). Default: 8. |
| `--texture-max-size` | string | Largest texture side in pixels when textures are converted, such as 2048. Default: no limit; 0 or none removes a limit a preset sets. |
| `--texture-pow2` | boolean | Resize converted textures to the nearest power of two (WebGL 1). With --texture-max-size the result can be one step above the limit. |
| `--lods` | string | glTF/GLB only: also write LOD files, one per ratio: 0.5,0.25 (or 0.5 0.25, or 50%,25%) writes name.lod1 and name.lod2. Each ratio is a target share of the main file's triangles; a mesh that cannot be simplified further without visible damage keeps more: the result says how many triangles each LOD file kept (lods in --json). With --max-size the LOD files are made from the already reduced main file. LOD files are written without textures by default (skins and animations stay). Ratios must fall; at most four; none removes the LOD files a preset sets. |
| `--lod-textures` | string | For glTF/GLB --lods, strip (default) omits textures. Use keep to include the main file's textures in each standalone LOD. |
| `--instancing` | boolean | glTF/GLB only: write a mesh that is placed several times once (EXT_mesh_gpu_instancing). Node names are not kept. |
| `--quantize` | string | With --compress or --compress-fallback: standard (default), fine (more precise positions and normals, slightly larger) or off. A quantized mesh moves into a new unnamed child of its node, which carries the scale that undoes the quantization: node names stay, but code that expects the mesh directly on the named node must look one level down. off keeps the structure. |
| `--simplify-mode` | string | For glTF/GLB --decimate and --lods, quality (default) stops at the error limit and may keep more triangles than requested. Aggressive pushes past the error limit to reach the target ratio. --max-size always forces its size. |
| `--max-error` | string | Maximum normalized simplification error for glTF/GLB --decimate and --lods in quality mode (0.001 to 1.0, gltfpack -se, default 0.01). |
| `--lock-border` | boolean | For glTF/GLB --decimate and --lods, keep open mesh borders in place by default. Pass --lock-border false to let them move. |
| `--compress-fallback` | boolean | glTF/GLB only: compress with a fallback for viewers without meshopt support (a larger file). Implies --compress. |
| `--keep-extras` | boolean | glTF/GLB only: keep the source's extras data. Extras are dropped only when the file is compressed, textures are converted, or meshes are instanced or merged; a plain conversion keeps them. |
| `--strict` | boolean | Fail a file when compression, texture conversion or a LOD file could not be applied, instead of writing it with a warning (exit code 5; 4 when other files of a batch succeeded). For build scripts. |
| `--profile` | string | Start from a saved conversion profile (JSON, as the app saves it in %APPDATA%\\CadConverter\\profiles). Options given on the command line override the profile's values. |
| `--preset` | string | Start from a built-in preset: web-game (GLB, meshopt compression, KTX2 textures up to 2048 px), 3d-printing, visualization, engineering or mesh-review. Options given on the command line override the preset's values; --profile wins when both are given. |
| `--overwrite` | boolean | Replace an output file that already exists. |
| `--skip-existing` | boolean | Leave an input alone when its output file already exists, so a re-run only converts what is missing (a skipped file is not converted and costs no free conversion). |

Output options: `--json`, `--plain`, `--quiet`, `--verbose`, `--progress`.

### cadconvert catalog

Print every CLI command and MCP tool as JSON (for AI agents, docs and the website).

```
cadconvert catalog
```

### cadconvert convert

Convert a 3D file, or several in one run (cadconvert convert a.step b.step c.step -f glb): one run for many files is much faster than one run per file. For a whole folder use batch. A 2D drawing (DXF/DWG without 3D faces) is left out: JSON leftOut, line "{n} 2D drawings left out, {m} 3D files converted", exit code unchanged. After the free conversions an unlicensed PC writes 3 trial exports a day; a file past them is left out: JSON trialLeftOut, line "Left out by the trial's daily number: {n} of {total}", exit code 4. Neither is counted as failed.

```
cadconvert convert <input> [options]
```

| Argument | Description |
|---|---|
| `<input>` | Input 3D file. Several files may follow (then -f is needed and -o is a folder). |

| Option | Type | Description |
|---|---|---|
| `--format` | string | Target format (stl, obj, step, iges, etc.) |
| `--workers` | integer | Several inputs: files converted side by side (default: the number of processors). |
| `--output` | string | Output file or folder. Default: next to the input, with the -f format's extension. |
| `--quality` | string | Mesh quality for STEP/IGES/BREP sources: a preset (draft, standard, fine, ultrafine) or a linear deflection in mm (0.1 = standard; lower = finer). Default: standard. |
| `--angular` | string | Angular deflection in radians (0.5 = about 29 degrees; lower = smoother curves). Default: the preset's value (0.5 for standard and for a numeric --quality). |
| `--repair` | boolean | Repair STEP/IGES/BREP surfaces before meshing: fixes broken edges and faces and closes small gaps. No effect on mesh sources (STL, OBJ ...) |
| `--units` | string | Target units (mm, cm, in, m, ft). |
| `--binary` | boolean | Binary output for STL/PLY. |
| `--up-axis` | string | Rotate the model so this axis points up: y (game engines, glTF, three.js) or z (CAD, 3D printing). Default: unchanged, except that a STEP/IGES/BREP source written as glTF/GLB (Y-up by specification) is turned Y-up so it stands upright. Use z or unchanged to keep the CAD axes. A STEP/IGES/BREP re-export cannot be rotated and says so. |
| `--decimate` | string | Reduce mesh sources (STL, OBJ, PLY, glTF, FBX, 3MF ...) to this share of their triangles: 0.25 or 25% keeps about a quarter. STEP/IGES/BREP are tessellated, not reduced - use --quality. |
| `--max-size` | string | glTF/GLB only: the largest file to write, in MB (5, 0.5 or 15MB; 1 MB = 1,000,000 bytes). A file over it is written again with fewer triangles until it fits, down to 5% of its triangles. One that still does not fit is written at the smallest size reached, reported as over budget, and the exit code is 4 (partial). On a glTF/GLB source the textures come first: with --textures their size limit is lowered; with textures kept as they are, they are converted to WebP (then scaled down) before any triangle goes. |
| `--compress` | boolean | glTF/GLB only: compress the meshes with meshopt (gltfpack); the file is often 5 to 10 times smaller. The viewer must support EXT_meshopt_compression (three.js, Babylon.js, Blender 3.0+, Unity glTFast). |
| `--assembly` | string | STEP assemblies: preserve (default) writes one file per top-level body of a STEP that has several; merge writes every body into one file. A one-root assembly is one file either way, except with parts: one file per placed part at every depth of the assembly, in assembly position, named after the part (a repeated part gets \_1, \_2 ...); a glTF/GLB keeps every part as a named node of one file. For glTF/GLB output, merge also joins the meshes into one (node names are not kept), but only together with a web option (--textures, --lods, --quantize, --compress-fallback, --keep-extras); a plain conversion or --compress alone keeps the nodes. |
| `--textures` | string | glTF/GLB only: keep (default), ktx2 or webp. ktx2 converts every texture to KTX2 (Basis Universal), the one format that stays compressed in GPU memory; the viewer needs a KTX2 transcoder (three.js KTX2Loader, Babylon.js). webp makes the download smaller only. |
| `--keep-textures` | string | glTF/GLB only: all (default, keep all texture maps), base-color (keep baseColorTexture only and strip normal, metallic-roughness, occlusion, emissive and KHR material texture maps) or none (strip all textures). |
| `--texture-mode` | string | With --textures ktx2: auto (default: ETC1S for colour textures, UASTC for normal and data maps), etc1s (smallest) or uastc (best quality, larger). |
| `--base-color` | string | glTF/GLB output from FBX, OBJ, DAE and other mesh sources: a PNG or JPEG put on every material that has texture coordinates, with a white base colour (an asset pack's shared colour atlas, which its FBX files do not link). |
| `--texture-dir` | string | glTF/GLB output from FBX, OBJ, DAE and other mesh sources: a folder searched by file name (and for a PNG or JPEG of the same name) for a texture the source links but that is not where the link says. A link found nowhere is removed with a note. |
| `--texture-quality` | string | Texture encoding quality, 1 (smallest) to 10 (best). Default: 8. |
| `--texture-max-size` | string | Largest texture side in pixels when textures are converted, such as 2048. Default: no limit; 0 or none removes a limit a preset sets. |
| `--texture-pow2` | boolean | Resize converted textures to the nearest power of two (WebGL 1). With --texture-max-size the result can be one step above the limit. |
| `--lods` | string | glTF/GLB only: also write LOD files, one per ratio: 0.5,0.25 (or 0.5 0.25, or 50%,25%) writes name.lod1 and name.lod2. Each ratio is a target share of the main file's triangles; a mesh that cannot be simplified further without visible damage keeps more: the result says how many triangles each LOD file kept (lods in --json). With --max-size the LOD files are made from the already reduced main file. LOD files are written without textures by default (skins and animations stay). Ratios must fall; at most four; none removes the LOD files a preset sets. |
| `--lod-textures` | string | For glTF/GLB --lods, strip (default) omits textures. Use keep to include the main file's textures in each standalone LOD. |
| `--instancing` | boolean | glTF/GLB only: write a mesh that is placed several times once (EXT_mesh_gpu_instancing). Node names are not kept. |
| `--quantize` | string | With --compress or --compress-fallback: standard (default), fine (more precise positions and normals, slightly larger) or off. A quantized mesh moves into a new unnamed child of its node, which carries the scale that undoes the quantization: node names stay, but code that expects the mesh directly on the named node must look one level down. off keeps the structure. |
| `--simplify-mode` | string | For glTF/GLB --decimate and --lods, quality (default) stops at the error limit and may keep more triangles than requested. Aggressive pushes past the error limit to reach the target ratio. --max-size always forces its size. |
| `--max-error` | string | Maximum normalized simplification error for glTF/GLB --decimate and --lods in quality mode (0.001 to 1.0, gltfpack -se, default 0.01). |
| `--lock-border` | boolean | For glTF/GLB --decimate and --lods, keep open mesh borders in place by default. Pass --lock-border false to let them move. |
| `--compress-fallback` | boolean | glTF/GLB only: compress with a fallback for viewers without meshopt support (a larger file). Implies --compress. |
| `--keep-extras` | boolean | glTF/GLB only: keep the source's extras data. Extras are dropped only when the file is compressed, textures are converted, or meshes are instanced or merged; a plain conversion keeps them. |
| `--strict` | boolean | Fail a file when compression, texture conversion or a LOD file could not be applied, instead of writing it with a warning (exit code 5; 4 when other files of a batch succeeded). For build scripts. |
| `--profile` | string | Start from a saved conversion profile (JSON, as the app saves it in %APPDATA%\\CadConverter\\profiles). Options given on the command line override the profile's values. |
| `--preset` | string | Start from a built-in preset: web-game (GLB, meshopt compression, KTX2 textures up to 2048 px), 3d-printing, visualization, engineering or mesh-review. Options given on the command line override the preset's values; --profile wins when both are given. |
| `--overwrite` | boolean | Replace an output file that already exists. |
| `--skip-existing` | boolean | Leave an input alone when its output file already exists, so a re-run only converts what is missing (a skipped file is not converted and costs no free conversion). |

Output options: `--json`, `--plain`, `--quiet`, `--verbose`, `--progress`.

### cadconvert formats

List all supported 3D formats.

```
cadconvert formats [options]
```

| Option | Type | Description |
|---|---|---|
| `--input` | boolean | Only the formats it reads (import). |
| `--output` | boolean | Only the formats it writes (export). |

Output options: `--json`, `--plain`, `--quiet`, `--verbose`, `--progress`.

### cadconvert info

Display information about a 3D file.

```
cadconvert info <file> [options]
```

| Argument | Description |
|---|---|
| `<file>` | 3D file to inspect. |

| Option | Type | Description |
|---|---|---|
| `--bom` | boolean | STEP only: also list the parts (name, quantity, solids, faces, size in mm), one row per unique part. |
| `--bom-csv` | string | STEP only: write the part list as CSV to this file (the same columns as the app's BOM export). |
| `--assembly-tree` | boolean | STEP only: show each placement with its parent and full assembly path. |
| `--extract-textures` | string | glTF/GLB only: write every texture image into this folder (PNG and JPEG as they are, WebP and KTX2 decoded to PNG); each texture in the JSON names its file. |
| `--check-colours` | boolean | STEP over 10 MB: also count the colours a conversion carries (a second OpenCascade pass, about as long as the info itself). Smaller STEP files are always checked; without it a larger one reports the colours as not checked (hasMaterials and materialCount left out, coloursChecked false). IGES and BREP carry no colours. |

Output options: `--json`, `--plain`, `--quiet`, `--verbose`, `--progress`.

### cadconvert register

Register your license.

```
cadconvert register <email> <key>
```

| Argument | Description |
|---|---|
| `<email>` | The email address the license was bought with. |
| `<key>` | License key. |

Output options: `--json`, `--plain`, `--quiet`, `--verbose`, `--progress`.

### cadconvert render

Draw a lit PNG thumbnail of a 3D file from one or more views.

```
cadconvert render <file> --out <out> [options]
```

| Argument | Description |
|---|---|
| `<file>` | 3D file to draw (any format `formats --input` lists). |

| Option | Type | Description |
|---|---|---|
| `--out` | string, required | PNG to write; with several views each gets -\<view\> before .png; an existing folder gets \<model\>-\<view\>.png. |
| `--views` | string | Comma-separated views: front, side, top, iso, back, bottom (Y up, the model's front facing +Z). |
| `--size` | integer | Width and height of each PNG in pixels (64 to 4096). |

Output options: `--json`, `--plain`, `--quiet`, `--verbose`, `--progress`.

### cadconvert serve

Start MCP server for AI agent integration.

```
cadconvert serve
```

### cadconvert status

Show the license and trial state: registered or trial, free conversions left (the trial has no end date), and trial exports left today after them (Draft quality with a trial note).

```
cadconvert status
```

Output options: `--json`, `--plain`, `--quiet`, `--verbose`, `--progress`.

### cadconvert watch

Watch a folder and auto-convert new 3D files. After the free conversions an unlicensed PC writes 3 trial exports a day; a file past them is left out: JSON trialLeftOut, line "Left out by the trial's daily number: {n} of {total}", exit code 4. It is not counted as failed.

```
cadconvert watch <input> [options]
```

| Argument | Description |
|---|---|
| `<input>` | Folder to watch. |

| Option | Type | Description |
|---|---|---|
| `--format` | string | Target format. |
| `--report` | string | Keep a CSV report of this watch session in this file, rewritten after every file: one row per input with input and output file, formats, triangles before and after, output size, size budget, within budget yes/no, duration and result or error. |
| `--output` | string | Output folder. Default: \<input\>\_converted next to the watched folder. |
| `--include` | string[] | Only files matching this pattern, e.g. \*.step or parts\\\*.stp; repeat the option or separate patterns with ';' or ','. A pattern with \* or ? is matched against the file name and the path below the folder; other text is part of that path. |
| `--exclude` | string[] | Leave out files matching this pattern, e.g. \*\_old.step or archive; repeat the option or separate patterns with ';' or ','. Same matching as --include. |
| `--recursive` | boolean | Include subfolders (the default; -r false converts the folder itself only). |
| `--workers` | integer | Parallel workers (default: the number of processors). |
| `--quality` | string | Mesh quality for STEP/IGES/BREP sources: a preset (draft, standard, fine, ultrafine) or a linear deflection in mm (0.1 = standard; lower = finer). Default: standard. |
| `--angular` | string | Angular deflection in radians (0.5 = about 29 degrees; lower = smoother curves). Default: the preset's value (0.5 for standard and for a numeric --quality). |
| `--repair` | boolean | Repair STEP/IGES/BREP surfaces before meshing: fixes broken edges and faces and closes small gaps. No effect on mesh sources (STL, OBJ ...) |
| `--units` | string | Target units (mm, cm, in, m, ft). |
| `--binary` | boolean | Binary output for STL/PLY. |
| `--up-axis` | string | Rotate the model so this axis points up: y (game engines, glTF, three.js) or z (CAD, 3D printing). Default: unchanged, except that a STEP/IGES/BREP source written as glTF/GLB (Y-up by specification) is turned Y-up so it stands upright. Use z or unchanged to keep the CAD axes. A STEP/IGES/BREP re-export cannot be rotated and says so. |
| `--decimate` | string | Reduce mesh sources (STL, OBJ, PLY, glTF, FBX, 3MF ...) to this share of their triangles: 0.25 or 25% keeps about a quarter. STEP/IGES/BREP are tessellated, not reduced - use --quality. |
| `--max-size` | string | glTF/GLB only: the largest file to write, in MB (5, 0.5 or 15MB; 1 MB = 1,000,000 bytes). A file over it is written again with fewer triangles until it fits, down to 5% of its triangles. One that still does not fit is written at the smallest size reached, reported as over budget, and the exit code is 4 (partial). On a glTF/GLB source the textures come first: with --textures their size limit is lowered; with textures kept as they are, they are converted to WebP (then scaled down) before any triangle goes. |
| `--compress` | boolean | glTF/GLB only: compress the meshes with meshopt (gltfpack); the file is often 5 to 10 times smaller. The viewer must support EXT_meshopt_compression (three.js, Babylon.js, Blender 3.0+, Unity glTFast). |
| `--assembly` | string | STEP assemblies: preserve (default) writes one file per top-level body of a STEP that has several; merge writes every body into one file. A one-root assembly is one file either way, except with parts: one file per placed part at every depth of the assembly, in assembly position, named after the part (a repeated part gets \_1, \_2 ...); a glTF/GLB keeps every part as a named node of one file. For glTF/GLB output, merge also joins the meshes into one (node names are not kept), but only together with a web option (--textures, --lods, --quantize, --compress-fallback, --keep-extras); a plain conversion or --compress alone keeps the nodes. |
| `--textures` | string | glTF/GLB only: keep (default), ktx2 or webp. ktx2 converts every texture to KTX2 (Basis Universal), the one format that stays compressed in GPU memory; the viewer needs a KTX2 transcoder (three.js KTX2Loader, Babylon.js). webp makes the download smaller only. |
| `--keep-textures` | string | glTF/GLB only: all (default, keep all texture maps), base-color (keep baseColorTexture only and strip normal, metallic-roughness, occlusion, emissive and KHR material texture maps) or none (strip all textures). |
| `--texture-mode` | string | With --textures ktx2: auto (default: ETC1S for colour textures, UASTC for normal and data maps), etc1s (smallest) or uastc (best quality, larger). |
| `--base-color` | string | glTF/GLB output from FBX, OBJ, DAE and other mesh sources: a PNG or JPEG put on every material that has texture coordinates, with a white base colour (an asset pack's shared colour atlas, which its FBX files do not link). |
| `--texture-dir` | string | glTF/GLB output from FBX, OBJ, DAE and other mesh sources: a folder searched by file name (and for a PNG or JPEG of the same name) for a texture the source links but that is not where the link says. A link found nowhere is removed with a note. |
| `--texture-quality` | string | Texture encoding quality, 1 (smallest) to 10 (best). Default: 8. |
| `--texture-max-size` | string | Largest texture side in pixels when textures are converted, such as 2048. Default: no limit; 0 or none removes a limit a preset sets. |
| `--texture-pow2` | boolean | Resize converted textures to the nearest power of two (WebGL 1). With --texture-max-size the result can be one step above the limit. |
| `--lods` | string | glTF/GLB only: also write LOD files, one per ratio: 0.5,0.25 (or 0.5 0.25, or 50%,25%) writes name.lod1 and name.lod2. Each ratio is a target share of the main file's triangles; a mesh that cannot be simplified further without visible damage keeps more: the result says how many triangles each LOD file kept (lods in --json). With --max-size the LOD files are made from the already reduced main file. LOD files are written without textures by default (skins and animations stay). Ratios must fall; at most four; none removes the LOD files a preset sets. |
| `--lod-textures` | string | For glTF/GLB --lods, strip (default) omits textures. Use keep to include the main file's textures in each standalone LOD. |
| `--instancing` | boolean | glTF/GLB only: write a mesh that is placed several times once (EXT_mesh_gpu_instancing). Node names are not kept. |
| `--quantize` | string | With --compress or --compress-fallback: standard (default), fine (more precise positions and normals, slightly larger) or off. A quantized mesh moves into a new unnamed child of its node, which carries the scale that undoes the quantization: node names stay, but code that expects the mesh directly on the named node must look one level down. off keeps the structure. |
| `--simplify-mode` | string | For glTF/GLB --decimate and --lods, quality (default) stops at the error limit and may keep more triangles than requested. Aggressive pushes past the error limit to reach the target ratio. --max-size always forces its size. |
| `--max-error` | string | Maximum normalized simplification error for glTF/GLB --decimate and --lods in quality mode (0.001 to 1.0, gltfpack -se, default 0.01). |
| `--lock-border` | boolean | For glTF/GLB --decimate and --lods, keep open mesh borders in place by default. Pass --lock-border false to let them move. |
| `--compress-fallback` | boolean | glTF/GLB only: compress with a fallback for viewers without meshopt support (a larger file). Implies --compress. |
| `--keep-extras` | boolean | glTF/GLB only: keep the source's extras data. Extras are dropped only when the file is compressed, textures are converted, or meshes are instanced or merged; a plain conversion keeps them. |
| `--strict` | boolean | Fail a file when compression, texture conversion or a LOD file could not be applied, instead of writing it with a warning (exit code 5; 4 when other files of a batch succeeded). For build scripts. |
| `--profile` | string | Start from a saved conversion profile (JSON, as the app saves it in %APPDATA%\\CadConverter\\profiles). Options given on the command line override the profile's values. |
| `--preset` | string | Start from a built-in preset: web-game (GLB, meshopt compression, KTX2 textures up to 2048 px), 3d-printing, visualization, engineering or mesh-review. Options given on the command line override the preset's values; --profile wins when both are given. |
| `--overwrite` | boolean | Replace an output file that already exists. |
| `--skip-existing` | boolean | Leave an input alone when its output file already exists, so a re-run only converts what is missing (a skipped file is not converted and costs no free conversion). |

Output options: `--json`, `--plain`, `--quiet`, `--verbose`, `--progress`.

### cadconvert web

Convert a 3D file to a compressed Y-up GLB under a size budget (default 1 MB).

```
cadconvert web <input> [options]
```

| Argument | Description |
|---|---|
| `<input>` | Input 3D file (STEP, IGES, BREP, STL, OBJ, glTF/GLB, FBX ...) |

| Option | Type | Description |
|---|---|---|
| `--max-mb` | string | Largest GLB to write, in MB (from 0.1 to 100). Default: 1. |
| `--output` | string | Output GLB file or folder. Default: next to the input with a .glb extension. |

Output options: `--json`, `--plain`, `--quiet`, `--verbose`, `--progress`.
