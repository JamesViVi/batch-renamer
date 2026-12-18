# Batch Renamer for macOS

**English** | [繁體中文](README.zh-TW.md)

A free, lightweight batch file renamer for photographers and visual workers. See how your images relate to each other before you name them.

![Batch Renamer screenshot](screenshot.png)
*The interface is currently in Traditional Chinese. English UI may be added if there is demand.*

## Why

Most renamers show only a list of filenames. When you're sequencing photos, you need to see the images. This app puts thumbnails first, so you can order your files by what they look like, then name them.

## Features

- Thumbnail preview; double-click or press Space for a large preview (RAW and HEIC supported where macOS can render them)
- Drag to reorder; multi-select with ⌘ / Shift and drag the group together
- Block-based filename builder: original name, custom text, date, sequence number
  - Date from EXIF capture time, file modified date, or today; many formats or custom
  - Sequence with start, step, and 1–6 digits
- Live preview of the first result; duplicate names are flagged in red
- Rename in place, or copy to a new folder
- Your filename structure is remembered between launches

## Download

Get the latest version from [Releases](../../releases):

- Apple silicon (M1 or later): `BatchRenamer-arm64.zip`
- Intel: `BatchRenamer-x64.zip`

Unzip and drag the app into Applications.

### First launch

The app is not notarized by Apple, so macOS will block it the first time.

- Try right-click → Open.
- If it is still blocked, go to **System Settings → Privacy & Security**, scroll down, and click **Open Anyway**.

You only need to do this once.

## Shortcuts

| Action | Shortcut |
|---|---|
| Select | Click |
| Add / remove from selection | ⌘ + Click |
| Select a range | Shift + Click |
| Select all | ⌘ A |
| Preview | Double-click or Space |
| Previous / next | ← / → |
| Remove from list | Delete |

"Remove from list" only removes files from the app's list. It never deletes files on your disk.

## Important

Renaming cannot be undone. Try it on a copy of your files first.

## Build from source

```bash
npm install
npm start        # run in development
npm run build    # package the macOS app into dist/
```

## License

MIT
