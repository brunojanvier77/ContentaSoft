# Checking a Windows report archive before conversion

Start with copies of non-sensitive files and an empty output folder. Record the Windows version, Contenta Photo Converter build, trial or licensed mode, and output settings. Check format support in the installed build first. These are suggested checks, not measured results.

## QuickReport QRP to PDF

1. Pick a genuine QuickReport file with at least three pages. Use a trusted reference export or viewer to identify a different line on each page. Include a table near a page break.
2. Export one PDF per report. Compare page count, order, table borders and the final line on every page. Check trial-marked and clean exports separately when available. Record how many clean pages the trial allows.
3. Search for each line with Ctrl+F and copy it into a text editor. Report visual accuracy and searchable text separately. An image of a page can look correct and still fail search.
4. Put different reports named `invoice.qrp` in two subfolders. Include both folders and verify that both PDFs survive. Record any skipped files, renaming or folder changes.
5. On a clean test machine, record additional installation downloads and the available printers, including Microsoft Print to PDF. If you have a printer-free test environment, repeat the export there. Leave that result open otherwise.

## Multi-page TIFF to PDF

Try a one-page fax, a three-page fax and a longer document with a blank middle page. Choose a separate PDF for each input. Check small print, rotation and the blank page against the originals.

For a larger test, list the relative path and page count of each of 100 TIFFs before conversion. Match each to a distinct PDF and compare page counts individually. The target is 100 readable PDFs with every page in order. A matching total alone can hide a missing document.

Record the first mismatch with its input path, page number and expected result. Keep the originals until you have checked the archive.

See also [image batch tests](image-batch-tests.md).
