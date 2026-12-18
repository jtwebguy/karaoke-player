# 🎤 Karaoke Player

A browser karaoke machine that plays YouTube karaoke videos. Every song has a 6-digit number (`000001`, `000002`, …), the same way a KTV song book works.

## Features
- **Remote with a number pad**: type a number, then **Reserve** (add to the queue), **Priority** (play it next) or **Play Now**
- **Queue**: reorder, remove, clear. Shows what's playing now and what's next
- **Controls**: play/pause, stop, restart, skip, volume, mute, tempo (0.75×–1.25×), fullscreen, seek bar
- **Score screen** after each song (just for fun, it can be turned off)
- **Song book** you can search by number, title or artist
- **Add your own songs**: paste any YouTube link. Your songs get numbers from `900001` and are saved in your browser. Export and import them as JSON
- **Keyboard**: `0–9` number · `Enter` reserve · `Backspace` delete · `Space` play/pause · `N` skip · `R` restart · `+`/`-` volume · `M` mute · `F` fullscreen

## Run it
Open `index.html` through a web server, not as a file (YouTube embeds won't play from `file://`). Any of these works:
- GitHub Pages: Settings → Pages → Deploy from branch `main`
- `python3 -m http.server`, then open http://localhost:8000

## Add songs to the built-in list
Edit `songs.js` and add a line:
```js
{ no: "000023", title: "Song title", artist: "Artist", yt: "YouTubeVideoId" },
```

Some videos can't play: their owners don't allow them on other sites. The player shows a message and skips to the next song.
