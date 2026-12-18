# Snowy Records

A tiny Christmas record shop where friends leave songs for each other. Type a song and an artist, pick a painted sleeve, and it lands on the shelf with a link to YouTube.

![Snowy Records, painted](screenshot.png)

![Snowy Records, retro](screenshot-retro.png)

It comes in two looks that share the same shelf: hand-painted, and a 1950s Christmas card.

## Features

- No sign-in: anyone with the link can add a record.
- 8 hand-painted sleeve designs and 6 sleeve colors.
- Leave the YouTube link empty and the sleeve links to a YouTube search for the song.
- Made a mistake? The person who added a record can remove it from the same browser.
- No server to run. It lives on Google Sheets and Apps Script, for free.

## Setup

1. Create a new Google Sheet at [sheets.new](https://sheets.new) and open **Extensions > Apps Script**.
2. Replace the contents of `Code.gs` with this repo's `Code.gs`.
3. Click **+ > HTML**, name the file `index`, paste in `index.html`, and save. Do the same for `retro.html`, naming it `retro`.
4. Click **Deploy > New deployment**, choose **Web app**, set *Execute as* to **Me** and *Who has access* to **Anyone**, then deploy.
5. Share the web app URL (it ends in `/exec`) with your friends. Add `?theme=retro` to the end for the retro look. To change the default, set `DEFAULT_THEME` in `Code.gs`.

Songs are stored in the sheet's **Records** tab. Delete a row there to take a record off the shelf.

After editing the code, use **Deploy > Manage deployments > Edit > New version** so the URL stays the same.

## Files

| File | What it does |
|---|---|
| `Code.gs` | Saves, lists and removes records in the sheet |
| `index.html` | The painted page: layout, illustrations and sleeve art |
| `retro.html` | The 1950s Christmas card page |

## A note on privacy

Anyone who has the web app URL can add a record. Share it only with the people you want on the shelf.

## Fonts

[Caprasimo](https://fonts.google.com/specimen/Caprasimo), [Montserrat](https://fonts.google.com/specimen/Montserrat), [Do Hyeon](https://fonts.google.com/specimen/Do+Hyeon), [Outfit](https://fonts.google.com/specimen/Outfit), [Caveat](https://fonts.google.com/specimen/Caveat), [Jua](https://fonts.google.com/specimen/Jua) and [Gowun Dodum](https://fonts.google.com/specimen/Gowun+Dodum), loaded from Google Fonts.

## Credits

Built with Claude. Illustrations are drawn in code.
