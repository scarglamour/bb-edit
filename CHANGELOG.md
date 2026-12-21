# Changelog

## 1.9.0

### Added

- Executioner background in the background picker.
- Company resources on the Stash tab: gold, tools, ammunition and healing herbs.
- Item picker for stash and bag slots. Bags accept only weapons, shields, ammunition and consumables.
- Warning before unsaved changes are discarded by loading or reloading a save, or by closing the window.

### Changed

- Saves are parsed as soon as you select them.
- One SAVE button (or Ctrl+S) writes your changes to all brothers and the stash. It replaces PARSE, "Save Brother" and "Save Stash".
- "Replace Hex" no longer writes to the file right away, and rejects incomplete characters.
- Popups also close on right-click or a click outside them.
- The item editor shows durability, icon and ammo only for items that use them, and lists the valid icon numbers.
- Throwing weapons, quivers and powder bags start with their normal ammo.
- Backgrounds, traits and permanent injuries are sorted alphabetically. Arena and Davkul cult ranks stay in rank order.

### Fixed

- F1 opens help without holding Ctrl.
- Loading a second save can no longer cause a brother from the first one to be written into it.
- Changing an item to a different type no longer leaves broken data behind.
