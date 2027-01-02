import{a as e}from"./jsx-runtime-DvAYcjxM.js";var t=`# StageWay

A simple live presentation app for church services on macOS. You get video, images and lyrics, background loops, a stage screen and a phone remote, without layers or screen "looks" to set up.

## Run it on your Mac

You need Node.js 22 or newer (\`brew install node\`).

\`\`\`bash
cd presenter
npm install
npm run dev
\`\`\`

To build an installable app (\`dist/StageWay-0.1.0-arm64.dmg\`):

\`\`\`bash
npm run dist:mac
\`\`\`

The build isn't code-signed, so the first time you open it, right-click **StageWay.app → Open**. If macOS still blocks it, run \`xattr -cr /Applications/StageWay.app\`.

### Extra tools download themselves

\`npm run dev\` downloads the Electron app first if it's missing. When StageWay opens, it checks its extra tools and fetches or builds what's missing, with a progress bar at the top of the window:
- ffmpeg, for streaming and recording;
- NDI, which needs Apple's command-line tools.

To run the check again, use **Help → Check Components…**.

## How it works

**Playlist (left).** Use **+ Song** to paste a song's lyrics, **+ Slides** for other text, **+ Header** for section names like "Worship" or "Announcements", or drop videos and images anywhere in the window. Drag items to reorder them.

**Select multiple slides or service items.** Shift-click extends a range. Ctrl-click (⌘-click on Mac) toggles individual cards. Drag from a gap across cards to select without going live. Dragging a card still reorders it. Selection follows the cards after reordering. Copy selected slides in order, or delete with confirmation. Escape clears selection.

**Slides (center).** Clicking a slide puts it live. **Edit song** (on songs) and **Add Lyrics** (on a new, empty item) change the words; **Paste lyrics** there lets you paste a whole song: a blank line starts a new slide, and a line like \`[Chorus]\` or \`Verse 1:\` starts a section. Bible passages, the sermon and pictures don't have it. Bible slides can't be edited in the Slide panel: change their version with the buttons there instead. The **Live** panel shows the preview and what's next; move with the clicker, the arrow keys or the phone remote. The **Media** panel's **Clear** takes the playing video or picture and the background loop off the screens. Every panel header is light gray, so the colours left on screen mean something: red is live, green is next.

**The Layout menu under each screen's preview** changes what that screen shows right now, without changing its default. Pick one of your layouts, or a simple view: on a stage screen **Notes + media** (notes on the left, the picture or video on the right, without the words), **Slide** (what the audience sees, full screen, words too) or **Media** (just the picture or video); on an audience screen **Just the slide**. The change stays on that screen, through every item, until you press **Back to default**; an amber note reminds you it's on. **Make this the default for…** in the same menu keeps it for that kind of content on that screen. When a video is live, **Video plays on** sends it to the audience, the stage, or both. Without a stage screen, the **Stage screen** buttons do the same for phones on the stage page; with one, phones follow the first stage screen's simple view.

**Live (right).** Shows a preview, the next slide, Prev/Next, your timers, a stage message and the slide editor. The column of buttons beside the preview clears one layer at a time (everything, text, media, background, logo/prop, stage message); a button lights up while its layer is on screen. Anything you change in the editor shows on screen immediately. Changing the text, style or notes of the live slide never restarts its video.

**Media (bottom).** Click a video or image to make it the background loop, which crossfades at its loop point so there's no visible jump. Video slides have a Loop checkbox in the editor.

**Video and sound:** while a video is live, the Live panel shows play/pause, a scrub bar with the time remaining, and what happens when it ends: hold the last frame, loop, clear, or go to the next slide. The volume slider and **Fade out** (then the media clears) work for both video and audio.

**Text boxes:** in the Slide panel, drag the boxes on the small layout canvas to move them and drag the corner to resize. They snap to the centre and the edges. **+ Box** adds more text boxes to one slide, which is handy for a speaker name or a scripture reference.

**Transitions:** Fade, Cut, Push, Zoom or Wipe. Set a playlist default, and override the transition and its duration on any slide.

**Logo / Props:** click **Choose logo…** and pick your church logo (a PNG with a see-through background works best, or a short video). It's copied into StageWay Library → Logos and used by every playlist, so you choose it once; **Change…** picks another. Choose a corner, centre or full screen, set the size and opacity (remembered too), and press **Show**. It sits above everything on the audience screens, including screens that use a screen layout (it isn't shown on stage screens). Clear All (F1) hides it.

**Undo:** ⌘Z or Ctrl+Z undo playlist changes; ⇧⌘Z or Ctrl+Shift+Z redo them. While you're typing in a text field, they undo the typing instead.

**Crash recovery:** the app saves a snapshot continuously. If it quits or crashes, it reopens with the same playlist, live slide, background and logo. After a crash or force-quit it also puts back the stage message and any cleared layers, and says so. If the operator window itself stops working, StageWay reloads it on the same slide while the screens keep showing what's live; if it hangs, you're asked whether to wait or reload. A screen whose window dies is reopened straight away with the live slide.

Choose both English and Spanish before adding Bible passages or showing them now. If you switch versions, reload any queued passages missing either text.

**Scripture (⇧⌘B or Bible in the toolbar):** type a reference in English or Spanish: \`John 3:16-18\`, \`Juan 3:16\`, \`Ps 23\`, \`1 Cor 13:4-7\`, \`John 3:36-4:2\` or \`Rom 8:28; 12:1-2\`. StageWay comes with no Bibles: import the ones your church has permission to use with **+ Add a Bible** (see Licensed Bibles from the publisher); they work with no internet. New passages default to one verse per slide, including when the old setting was Auto. Galatians 6:2–3 gives two slides, each with both languages and its own reference. Choose **Verses per slide** to group verses manually. To split an existing passage, select **1** and add it again.

*Licensed translations (CEB, NIV, NVI, RVR 1960...)* are copyrighted. When your church has permission, import the publisher's files with **+ Add a Bible** at the top of the Bible window (see Licensed Bibles from the publisher, below).

**Library (⌘L or Library tab):** organised in folders: **Songs**, **Presentations**, **Videos** and **Preachings** to start, plus any you add with **+ Folder** (double-click or right-click to rename or delete; deleting moves its contents to another folder). Drag an entry onto a folder, or right-click → Move to. **Save to Library** puts songs in Songs, media in Videos and everything else in Presentations; right-click an item → **Save to Library In** to pick the folder. Saving never makes a duplicate: if the title (or Planning Center song) is already there, you're asked to replace it. The Library opens the last selected folder, or the first available folder if none is selected. Search still looks in every folder. Stored in \`~/Documents/StageWay Library\`.

**Show a song straight from the Library:** click a song to look at it, then click any of its slides to put it on screen right away, without adding the song to the playlist. Next and Previous move through that song only, and the slide on screen has a coloured outline. Clicking a playlist slide goes back to the playlist; the library song is never saved into it.

**Cloud Library (songs and layouts shared between your church's computers):** click **Cloud Library** in the toolbar, or under the library folders. The first time, sign in with the email and password you were given (the same ones as StageCue, if you use it). With a temporary password you choose your own first. That computer then stays signed in. The rest of StageWay never needs it.
- **Send:** open **Not sent yet**, tick songs and click **Send**. Or right-click a song in the Library → **Send to Cloud…**.
- **Send many at once:** **Send all to cloud…** at the bottom of the window sends all your songs, all your layouts, or both. To send only some songs, open Library → Songs, click **Select multiple**, tick them and click **Send … to cloud…**. Either way you first see how many are new, changed or already up to date. Anything someone else changed in the cloud is left out, so nobody's work is overwritten.

**Getting and updating songs from the Cloud Library:** a song that isn't here yet or has something new shows it in the list.
- **Get:** a song marked **Not on this computer** has a **Get** button. It's saved in your Songs folder and works without internet.
- **Get every song at once:** **Get all from cloud…** at the bottom of the window adds every cloud song this computer doesn't have and updates the ones with a newer version. You first see how many of each. Songs you changed here and didn't send stay as they are and are listed, and nothing is deleted.
- **Update:** when someone sends a newer version, the **Cloud Library** button in the toolbar shows how many updates there are, and clicking it opens them. StageWay looks when it opens and every 15 minutes, on a computer that's signed in and online. Songs you don't have yet aren't counted. Nothing changes until you open the song, look at both versions side by side with the differences marked, and click **Update**. Playlists keep the copy they already have.
- **Changed in both:** if you and someone else changed the same song, choose **Keep mine and send it**, **Use the cloud version** (yours goes to Recently deleted) or **Keep both songs**.
- **Older versions and removing:** a song's older versions are listed at the bottom, with **Bring back**. **Remove from cloud…** takes it out for everyone who doesn't have it yet, and anyone can bring it back from **Removed**.

**Sharing layouts in the Cloud Library:** the **Layouts** switch at the top shares screen layouts. Getting one and sending one both give you the choice: **Save as new**, or **Overwrite** a layout you pick from the list. **Send to cloud…** is also at the top of the layout editor, once the layout is saved. A layout you overwrite keeps its place on the screens that use it. One from the cloud can't overwrite a layout while your screens are on, because it would change on them right away; saving it as new is always fine. A layout brings its own picture or logo with it, up to about 3 MB.

**Editing songs in a browser (iPad, phone or any computer):** open <https://saulo95.github.io/StageWay-releases/songs/> and sign in with your Cloud Library email and password. It has the songs in the Cloud Library and the same **Edit song** window as StageWay: lyrics, arrangements and chords. Tap a slide and type on it. Tap a part in the blue Order box to move it. **Get chords** brings a song's chords from Planning Center, after you sign in there too; if the song isn't linked to one in Planning Center, you pick it once. **Save to cloud** shares the song, and each computer then shows it under **Updates** in Cloud Library. Unsaved changes stay on that device until you save or cancel. If someone saved a newer version meanwhile, you choose whose to keep. The page needs the internet, and only sees songs that were sent to the cloud.

**What the Cloud Library shares, and with whom:** words, sections, arrangements, notes and the text look are shared. A song's pictures, videos and backgrounds stay on each computer. The owner chooses who can use it on the portal's **Cloud Library** page. Everyone there can add, change and remove songs and layouts.

**Section labels in songs:** songs whose lyrics had the section name typed as a line of its own ("VERSO:", "CORO:", "Puente", "Verse 1", "Chorus"…) no longer show that word as its own slide. The label becomes the section name, in English or Spanish, and Planning Center's order matches it (V1 finds Verso, C finds Coro). Songs already in the library are fixed when you open them.

**Toolbar:** Layouts, Macros, Creator, Bible, Preaching, Web Studio (the Web Preaching Studio), Browser, Cloud Library, Outputs, Camera, Timers, Message, Logo, Search, Phone, Screens and Settings start in the toolbar, and all but Macros and Cloud Library are permanent: take those off, or put them back, from **⋯**. Other tools start hidden; use **⋯** (or **View → Customize Toolbar…**) to pin optional tools or open Follow, OBS and Media. **Reset toolbar** returns to the starting set. If another button will not fit, StageWay says **Toolbar full**. New playlists are created from the Playlists header; Undo and Redo are available in Edit or by keyboard.

**Browse the Bible:** in the Bible window, **Browse…** opens books (filter by typing, English or Spanish names), then chapters, then verses. Hover a book to see its chapters and a chapter to see its verses (or click). Click a verse to pick it, then click another (or shift-click) for a range, or take the **Whole chapter**. Hovering a verse shows its words. Each pick fills in the reference and looks it up.

**Themes:** in the Slide panel, choose a theme to restyle a whole song in one click. Built-in themes are Classic, Lower lyrics, Bold caps, Left aligned and Clean. **Save as theme** stores your own.

**Auto-advance:** turn it on in the slide header or by right-clicking an item. Pick every 3 to 30 seconds, and optionally loop back to the first slide, for a pre-service announcement loop. The Live panel shows the countdown and has a Pause button. Pictures and words stay for the time you picked. A video plays to its end, however long it is, and a looping one plays once and moves on. A loop with words over it plays as many whole times as the time you picked needs.

**ProPresenter import (⇧⌘I, or drop files on the window):** handles \`.pro\` songs, \`.probundle\` bundles and \`.proplaylist\` playlists from ProPresenter 7. Slide text, groups, the chosen arrangement order, stage notes and media come across, and bundled media is unpacked into \`StageWay Library/Imported Media\`. Blank slides, pictures placed on slides and timer actions ("start the countdown when this slide goes live") come across too. You can also save the imported songs to your library. If a file was made on another computer, its media shows in the Media bin with a ⚠: click it (or right-click → Locate Missing File…) and pick the file, and any other missing files in that same folder are found automatically. Once a file is found, its ⚠ card goes away and nothing is listed twice. Importing a file again uses the pictures that are already in the playlist, and if a ProPresenter playlist with the same name is already in the sidebar, StageWay asks whether to replace it (the old one stays in its earlier versions) or keep both. Custom layouts and effects don't come across, and ProPresenter 6 files aren't supported. The importer uses the community-maintained ProPresenter file definitions (MIT licence, in \`resources/proto\`), which are unofficial, so a future ProPresenter update could break it.

**Planning Center (⇧⌘P or the PCO button):** click **Sign in with Planning Center**, sign in in your browser, and come back: your service types and plans appear. Sign-in tokens are kept in the macOS keychain and refresh on their own; after 90 days without use Planning Center asks you to sign in again.

*One-time setup:* sign-in needs a Planning Center app registered to your church. An Organization Administrator opens api.planningcenteronline.com/oauth/applications, clicks **New Application** (name it "StageWay"), enters the redirect URI \`http://localhost:47816/pco/callback\`, and pastes the Client ID and Secret into the PCO dialog. After that, anyone on this Mac can sign in with their own account. A Personal Access Token still works too ("Use a personal access token instead").

The window lists every service in the next two weeks by date, whatever its service type, and opens on the next one with its order of service showing. A practice or rehearsal is listed too, but it's never the one it opens on unless there's nothing else. **Later services** and **Past services** are under the list. Choose **Make a new playlist** or **Add to the open playlist**, then click **Import**. Songs come from your own library; importing a service doesn't add songs to it. Import brings in:
- headers;
- songs: your library's version when you have one (see below), otherwise built from the arrangement's lyrics with each section once. A **Planning Center** arrangement follows the plan's order, unless the song has a main arrangement (★), which is used instead (see **Song arrangements**). If a library song's sections don't fit that order (sections named "Group", or a part it doesn't have), it keeps its own order, so no words are left out;
- media and other items as placeholder slides with their notes.

**Matching songs to your library:** each song in the order of service shows what it will use.
- **✓ Library** means the same title is in your library (capitals, accents, spaces and "(Live)" don't matter). **Change** picks another one.
- **Is it "…"?** means a similar title, or the same words under another title. Click **Yes**, or **Find song…**. It isn't used until you say so; if you import without answering, Planning Center's lyrics are used in that playlist only.
- **Not in your library** has **Find song…**, where you choose a song from your library (search by title or words, and read it before you pick) or click **+ Create a new song**. That opens New song from lyrics; when you save, the song goes into your library and you come back to the same service with it already used.

Picks are remembered for the next services. For a song already in a playlist, right-click it → **Find Song in Library…**. When Sync brings in a new song it isn't sure about, it tells you.

**Sync:** every plan you import becomes its own playlist in the sidebar, named after the service (for example "Sunday Morning – November 23, 2026 – Grace"), and stays linked to Planning Center; import two services and you get two playlists. Import the same service again and StageWay offers to open the one you have and bring in what's new, instead of making a copy. Tick "Add to the open playlist instead" to merge one into the open playlist. A bar above the items shows the plan, and when the plan changes it says so (it checks when the playlist opens and when you come back to the app). Press **Sync** to pull the changes: new items are added, removed ones are dropped, the order follows the plan, titles update, and songs follow the plan's new section order. Everything you did here is kept: media, edits, your own arrangements, and items you added yourself stay where you put them. ⋯ → **Stop Following This Plan** unlinks it. Importing into an empty playlist links it too.

**Sections (Start/End):** right-click the first slide of a section → **Start Section Here**, then right-click the last one → **End Section Here** and pick a name (the next verse number is first, then Chorus, Bridge, Tag... or Other Name). Every slide in between becomes that section, ready for arrangements.

**Lower third on some screens:** in the Slide panel, under **Lower third on these screens**, tick the screens (e.g. Livestream) that should show this item's text in a bar along the bottom over the picture. Other screens keep showing it full. **Bottom third** next to it still moves the text box on every screen.

**Song arrangements:** a song's sections (Verse 1, Chorus, Bridge...) are stored once, and an arrangement is the order to play them in, with repeats. Use the **Arrangement** menu above the slides (or right-click the song → Arrangements…) to switch, or choose **Edit Arrangements…** to make one: click sections to add them, drag to reorder, × to remove, then **Use This Arrangement**. **Master** shows every section once. Editing a repeated slide (like the Chorus) changes every copy of it, and Edit song shows each section once. Arrangements are saved with the song in your library.

**One main arrangement for every service (★):** change a song's order in **Library → Edit song** or on the songs web page, and that order becomes its main one. Or, in a service, set the order in **Edit song** and click **☆ Use in every service**, with **Also update it in the Library** ticked. From then on each service you import uses it instead of Planning Center's order, and it goes to the other computers with the Cloud Library. Services you already imported don't change. If Planning Center has a different order just for one service, an orange **Use Planning Center's order this time** button shows beside ORDER. Songs without a ★ follow Planning Center as before; to go back to that, pick **Master** in the library's Edit song. An order you change by hand in a service also stays when you sync, unless the order changes in Planning Center.

ProPresenter arrangements import as named arrangements.

**Designed slides:** for welcome slides, announcements, sermon titles and so on, use a **Design template** in the Slide panel, or make the slide in Canva and bring it in (see **Pictures from Canva**). A slide can have its own background (colour or gradient), positioned text and pictures, all editable in the Slide panel under **Slide background** and **Pictures on this slide**.

**Design templates:** fourteen built-in looks (Welcome, Photo title, Sermon series, Split photo, Scripture, Announcement card, Event, Giving, Sermon points, Minimal light, plus **Bold & fun** with a huge stacked title on bright colour bars and a sticker label, **Photo collage** with three photos in a mosaic, **Photo strip** with three photos under a title, and **Duotone**, a photo washed in the accent colour behind a giant title). In the Slide panel under **Design template**, pick one and a colour pair and click **Apply**: the slide keeps its words and gets the layout, fonts, colours and your logo (any picture with "logo" in its name). Every bar, photo and line of text stays its own piece you can move, recolour or retype in the Slide panel.

**Canva backgrounds.** Open **Creator → Canva**. Connect Canva and describe a scene. Canva may use AI credits and create a design in your account. Pick an option to save, then click a page to add a backdrop layer and return to the editor. If your Canva connection lacks design generation, paste a Canva design link instead. The downloaded picture works offline and is independent of future Canva edits.

**Free background photos:** **+ Photo** in the Media bin, or **Find a photo…** in the Slide panel, searches public-domain photos on Openverse and Wikimedia Commons at the same time, showing results as each answers (no account, no credit needed on screen) and saves the one you click into \`StageWay Library/Photos\`. From the Slide panel the photo becomes that slide's background with a darkening layer; **Darken** sets how dark. Any image or video in the Media bin can be a slide's background through **Background photo or video**.

**Framing (what gets cropped):** photos and videos fill the screen, so a picture that isn't 16:9 loses its edges. Click the crop button under the clear buttons beside the Live preview (or right-click media → **Adjust Framing…**, or **Framing…** in the Slide panel). The whole picture shows with the on-screen part outlined: drag the outline or click where you want it, use the arrow keys to nudge (Shift for bigger steps), and zoom with the slider or the scroll wheel. The screens follow as you move it, even while it's live. Framing belongs to the photo, so it applies everywhere that photo is used and is saved with the playlist; **Reset** puts it back to centred.

**Themes:** **Settings → Appearance → Edit themes…**, **Edit…** next to Theme in the Slide panel, or **Edit look…** in the Bible window. Each theme has a **Songs & slides** tab (font, size, color, alignment, bold/italic/caps/shadow, line spacing, where the text sits) and a **Scripture** tab (one above the other or side by side, font, verse size, a color for each language and for the reference, left or centered, divider, line spacing, where the reference goes or hidden, and an optional background). The preview updates as you change things, and changes save as you go. Every item using the theme updates right away, including slides already on screen; a tweak you make to one item by hand stays until the theme itself is edited again. Tick **Default for new songs and slides** or **Default for new scripture** to choose what new items start with (the Bible window uses the scripture default). **Apply to all songs / all scripture in this playlist** restyles everything at once. **Duplicate** makes a new theme from the selected one.

**Creator (looping backgrounds):** click **Creator** in the top bar. Start from a preset (Warm bokeh, Night sky, Light rays, Aurora waves, Embers) or a blank canvas and stack layers: **Moving look** (bokeh, rising particles, light rays, stars, color waves, fog), **Photo / video** (from the Media bin, a free photo, stock video, or your Mac; photos get a slow push-in, and you choose the focus and crop), **Text**, **Picture / logo** (with "make white/black clear" for logos on a plain background), **Color** (gradients that sway) and **Darken** (darken, vignette, tint). The top of the layer list draws on top; the eye hides a layer. The preview plays live. **Export loop** renders it (10–60 seconds, 720p/1080p/4K) to \`StageWay Library/Loops\` and adds it to the Media bin; **Play as background now** puts it straight on screen. Every moving look is built to repeat exactly, and video clips dissolve their end into their start, so loops never jump. A video clip limits the loop to its own length minus one second. **See-through background** saves a .webm with transparency for overlays. Your design is kept between visits.

**Stock video:** in the Creator, a Photo / video layer's **Stock video…** searches Pixabay. It needs a free key, added once in that window: sign in at pixabay.com and copy the key shown on pixabay.com/api/docs. Hover a result to preview it; clips download to \`StageWay Library/Stock\`.

**Search and Help** are both under **Search** in the toolbar.

**Pictures from Canva:** make them in Canva and bring them in.

1. Open Canva in your browser and make the design.
2. In StageWay, choose **Import → Canva…**.
3. Search your designs or paste a Canva link, pick one and click **Import**. Every page comes in as a slide, linked to the design.

To change it later, right-click the item → **Edit in Canva**, then **Update from Canva** pulls the new version into the same place. Canva pages are pictures, so their words are edited in Canva. No AI key is needed.

**Without signing in to Canva:** in Canva, choose **Share → Download** and save a PNG (or an MP4 for a moving design). Then drag the file onto the StageWay window.

**Edit song** fills almost the whole window and has two areas. **Order**, the blue box at the top, is the arrangement: what's sung, numbered from first to last. **Parts** has each part once, with its slides beside its name: click a slide and type on it. The numbers under a part's name are its places in the order, and they light up in the Order box while you edit it. A part you don't sing is faded and says **Not in the order**, with **+ Add to the order**. **+ New part** adds a verse, chorus or other part, **+ Slide** adds a slide to one, and **Split here** at the bottom makes two slides where the cursor is. Click a part's name to rename it; **⋯** under it sets English or Spanish. The **A** slider makes the slides bigger, or smaller so more fit, and StageWay remembers it. **Words and chords** shows the chords on the same slides. The order bar above the live grid takes the selected occurrence live.

**Change the order of a song's parts:** in the Order box, drag a part to a new spot, or click it to move it, sing it again or take it out. **+ Sing a part again** adds one at the end. If the song is on Master, the first change makes a new arrangement, and Master stays as it was. Parts are listed in the order they're first sung. You can also move a part there with the dots beside its name, or with **⋯**, which puts it above or below the part you choose.

**Move or copy lyrics to another part:** in Edit song, click a slide, or tick several (the box shows up when you point at one), click **Move to** or **Copy to** at the bottom, and pick a part or make a new one. To move only some lines, highlight them: the same buttons show up, and **Split into its own slide** too. **Delete** beside them removes everything you picked from every repeat, after asking. You can also drag a slide by its dots; a line shows where it will land. Chords go along with the words. A copy is separate, so changing it doesn't change the first one. **Undo** at the bottom takes back the last changes.

**Chords for the band.** A stage screen can show each song's chords over its words. The audience never sees them. Turn it on in **Settings → Default layouts**: next to **Songs**, under Stage screens, pick **Stage: lyrics and chords**. Your other layouts stay as they are. Chords come from the chord chart typed in Planning Center when you import or sync a service. StageWay finds the chart's words on your slides, so the slides can be in another order or split another way. Chart files attached as PDFs aren't read. A service you imported before this gets its chords the next time you press **Sync**.

**Change the key at the last minute:** use **KEY** above the slides. The stage changes right away, for this service only, and Planning Center isn't changed. A later sync leaves the key you picked. To go back, click **Back to D** (it names Planning Center's key) next to **KEY**. It works without internet and changes only that song. It's the key from the last import or sync, so if the key was changed in Planning Center since then, press **Sync** first.

**Fix or add chords:** open **Edit song → Words and chords**. Click a word and type its chord, or pick one of the common ones. Click a chord to change it, move it with ‹ and ›, or remove it. For a quick change, put two chords on one word: type them with a space between, like \`G D\`, or click **+ Another on this word**. Slides outlined in orange have no chords yet. Chords you type are saved with the song, change with the key, and aren't replaced by a sync. **Get chords again**, at the top, asks Planning Center for the chart.

**Chords without words** (an intro, or \`// A D //\` before a bridge) show in a yellow box above the words, like **PLAY FIRST A D 2 times**, and go away on the next slide. To type or change them, click **+ Chords to play first** (or **Change these chords**) at the bottom, after clicking the slide in **Edit song → Words and chords**. **Remove play-first chords** takes them off; the chords over the words stay. Put each line of chords on its own line, and add \`x2\` to play one twice.

**A slide with only chords** (an intro or an instrumental, nothing for the audience to read): in **Edit song**, click **+ Chords only** and pick where it goes: at the start, or after any part. If the Planning Center chart has those chords, they fill in by themselves; otherwise type them. Chords you type there are played instead of the chart's own before the words right after, so that line goes away by itself. The stage layout with chords shows them large. The audience sees the background with no words. It stays where you put it when you edit the song or sync. To put chords above a slide in the middle of a part, click that slide, type them as chords to play first, and click **Put on their own slide**.

**Edit a song in the library:** open Library → Songs, click a song, then **Edit song** (or right-click it → **Edit Song…**). Saving changes the library's song, so every playlist you add it to from then on has the new words. Playlists that already have the song keep their own copy: to update one, right-click the song there → **Find Song in Library…**. When you edit a song in a playlist, **Also update it in the Library** next to Save changes saves it in both places at once. Untick it for a change meant for one service. It starts unticked when the library's song already has different words, so nothing there is replaced by accident. If you share the song in the Cloud Library, send it again so other computers can get the change.

**Follow the singer** in Auto · English / Spanish mode uses the section language first, then checks the slide text. Mixed or unclear lyrics can use automatic recognition. A manual language selection overrides the section.

**Right-click menus:**
- **Slide:** Go Live, Edit, Insert, Duplicate, Copy (⌘C), Paste After (⌘V), Group, Media, Set Media as Background, Loop, Delete.
- **Playlist item:** Go Live, Edit Lyrics (songs), Arrangements, Paste Here, Duplicate, Insert Header, Move Up/Down, Remove.
- **Backgrounds tab (Media bin)** — Drag media onto the tab, choose **Import as background**, or right-click media and choose **Save as background**. Playing a background, exporting a loop and syncing media leave this collection alone. Existing entries stay until you choose **Take Out of Backgrounds**.
- **Backgrounds that come with StageWay:** 13 moving backgrounds (Summit, Midnight, Tide, Iris, Halo, Ember-Soft, Bloom, Canopy, Facet, Fjord, Prism, Silk and Solstice) are in the Backgrounds tab from the start. If you added the same videos by hand, StageWay uses those cards instead of adding second ones. **Remove from Media Bin…** takes one off the list but never deletes its file, and it stays off until you ask for it back. **Add backgrounds folder** → **Put StageWay’s Backgrounds Back** returns all of them; **Choose a Folder…** adds every picture and video in a folder of yours as backgrounds. They're kept in \`StageWay Library/Backgrounds/StageWay\`, and one deleted there is put back the next time StageWay opens. Transfer files leave them out of the list, since the other computer's StageWay has them too.
- **Media bin file:** clicking a video plays it to the audience with full controls in the Live panel (play/pause, scrubber, volume, ■ stop). One that's also in the **Backgrounds** tab goes behind your slides instead, whichever tab you click it in; click it again to stop it, or right-click it in the Media bin → **Play Now** to play it on its own. The ⟲ button loops it as a background behind your slides instead. Right-click: Set as Background, Add to Playlist, Use on Selected Slide, Show in Finder, Remove.

Setting a slide's media as the background moves it off the slide and onto the background loop, so the slide's text plays over it.

**Toolbar:** permanent presentation tools stay available; extra commands can be pinned from ⋯. Everything you can tab to shows a clear focus ring.

**Playlists (sidebar):** every playlist in \`StageWay Library/Playlists\` is listed above the items, plus any you've opened from elsewhere. Click one to switch; a saved playlist keeps its changes automatically when you switch away. **+ New** makes one, double-click renames, and right-click has Move to Trash. Importing a ProPresenter \`.proplaylist\` adds it here as its own playlist, like in ProPresenter; importing songs (\`.pro\`) adds them to the open playlist.

**Timers:** make as many as you like with **+ New Timer**: a countdown (minutes and seconds), a countdown to a time of day (e.g. 10:30 AM service start), or a count-up timer. Each has Start/Pause and Reset, and **Edit** sets its name, type and length and whether it shows on the stage screen. To put a timer on a slide, type \`{timer:Name}\` in the slide text (\`{clock}\` shows the time of day). It counts live on every screen. A slide can also start, stop, reset or restart a timer when it goes live (Slide panel → Timer when live). Timers are kept between launches, and ProPresenter timer actions link to a timer of the same name (one is created if needed).

**Hide panels:** the **View** menu in the Mac menu bar lists every panel, plus the Media Bin and the YouTube Media Player. Uncheck one to hide it and check it to bring it back. A panel's ⋯ menu also has **Hide Panel**, and **View → Show All Panels** brings everything back.

**Sidebar folding:** the ▾ next to **Playlists**, **Service** and **Media** folds that list. Section headers (Pre-Service, Worship…) have no arrow: right-click one → **Hide the Items Under It** to fold it (a count shows how many are hidden; the live item always shows). Items show a small green dot.

**Media panel:** the Media bin is a panel under the slides. Collapse it with ▾, drag the small handle on the line above it to make it taller or shorter, or move it to the left, right or a sidebar tab with its ⋯ menu. The slider at the top right of the panel makes the cards bigger or smaller (double-click resets); this computer remembers it. The panel is just tall enough for one row of cards, whatever their size and however many you add: scroll inside it for the rest. Once you drag it, it keeps your height; double-click the handle to go back to one row. Point at a card to see its buttons (⟲, ✎ and +) in place of its name. The smallest cards leave out ✎; right-click for **Edit…**.

**Slide size:** the slider above the slides makes the slide thumbnails bigger or smaller (double-click resets). Preaching has the same slider above its slides, with its own size: until you move it, the slides there fill their column, and double-clicking goes back to that. This computer remembers both.

**Media team slides:** the small button beside that slider chooses how media team notes look among the slides: **Strips** (a thin line across the row, the usual choice), **Small Cards** (half as wide as a slide) or **Full Slides**. It shows when the item has any, and at the top of the slides in Preaching too. You can also right-click one of them → **Media Team Slides Look Like**. This computer remembers it, and only the operator's view changes. The Preaching Timer is always a regular card. Point at a long note to read all of it.

**Panels:** use a panel's **⋯** menu, or right-click its header, to **Move to** the right side, the left side, the bottom, or a **sidebar tab** next to Playlist/Library. You can also drag a panel by its header into another area; while you drag, each area shows a drop zone, and the sidebar shows **+ Pin as tab**.
- Double-click a header to collapse it.
- Drag the edges of the left and right columns to resize them. Double-click an edge to reset it.
- Everything is remembered. **Settings → General → Reset panels and column widths** puts it back.

**Top bar** includes Search and Settings. Settings includes the following options.
- the phone remote, PIN and stage display addresses;
- your saved keys, with a button to remove each one;
- the component check;
- the layout reset.

**Keys:**

| Key | Action |
| --- | --- |
| → / Space / ↓ / Page Down | Next slide |
| ← / ↑ / Page Up | Previous slide |
| F1 | Clear all |
| F2 | Clear background |
| F3 | Clear media |
| F4 | Clear text |
| ⌘1 | Show or hide outputs |
| ⌘⇧1 | Screens setup |
| Esc | Turn off a screen that's covering StageWay |

## Before the service (the check)

Under the playlist name, a small badge says whether you're ready: **✓ Ready**, **2 to check** or, in red, **3 to fix**. Click it for the list. It checks that each screen's display is connected and the screens are on, that every picture and video the service uses can be found, that the sermon's Bible passages are ready and its translations are on this Mac, that the camera answers and OBS is connected (when you use them), and that the playlist is saved. Each problem has a button that fixes it or takes you there (**Turn screens on**, **Find files**, **Open Screens**…). It checks by itself when you open a playlist, when a screen comes or goes, and every few minutes; **Check again** runs it now.

## Screens

Open **Screens** (⌘⇧1) and add an Audience or Stage output:

- **Independent screen:** tick one display.
- **One canvas:** tick several displays and the output spans them as one wide picture. For this to work, turn off **System Settings → Desktop & Dock → "Displays have separate Spaces"**, then log out and back in.
- **Stage:** shows the clock, the timers marked "show on stage", current and next slide, slide notes and the stage message.

- **Lower third (livestream):** set an Audience output's layout to *Lower third*. It shows just the text in a bar at the bottom, over black or chroma-key green, and the room keeps its full-screen slides.
- **Identify Displays** shows a big number on every screen. **Show Test Pattern** puts colour bars on every output so you can line up projectors.
- **Screens stay put.** Each output remembers its display by name and size, not just the order the Mac lists them in. Turn the projector on late, replug it or restart the Mac, and the slides go back to the right screen on their own; the audience and stage screens don't swap. If a screen's display goes away, a message says so, and another says when it's back. While slides are on the screens, the Mac and its displays don't sleep or dim.
- **If a screen covers StageWay:** press **Esc**. It turns off only the screen that hides the StageWay window; a projector on another display stays on. If you were using another app, click the covering screen first, then press Esc. StageWay also asks before it turns on a screen that would cover its own window.

- **Livestream computer (OBS, vMix):** see *StageWay in OBS* under *Live video, NDI and streaming*.
- **NDI output:** see *Live video, NDI and streaming* below.

Video sound plays from the first audience output only. Audio files play from the Mac's own output.

## Preaching mode

**Try Preaching mode.** When you click anything in the sermon's section of the playlist, a thin purple line above the slides suggests Preaching mode, and the **Preaching** button in the toolbar glows. **Open Preaching →** takes you there, and a slide that's already on screen stays on screen. **Not now**, or opening Preaching any way you like, hides both for the rest of that service; they're back with the next sermon. They show only when the section has a sermon made in StageWay or Web Studio, and only after a click in the playlist, not when **Next** moves into the sermon.

**Opening a sermon.** A service has one sermon. Opening Preaching on a service without one shows **Open this Sunday's sermon**: one list of the files in the church sermon folder (Google Drive) and the files attached to the preaching item in Planning Center (a StageWay sermon file opens as it is; the preacher's PDF or Word notes are read for you, colours and all), newest first, plus **Import a file…** (a sermon file or notes from this Mac) and **New blank sermon**. **Change folder…** picks the church folder. Sermons saved earlier in My Sermons are listed too, under **Saved on this computer**. **New blank sermon** opens Web Studio on an empty sermon for this service. The preacher's notes open in a review where you check what each part is; **Create draft** makes the slides and goes straight to Present. Opening another sermon later replaces this one, after asking.

**Deleting old sermons.** Choose **File → Delete Old Sermons…**, or **Delete old sermons…** on Preaching's first screen. It lists the sermons saved on this computer, the ones downloaded from Planning Center and the ones in the church sermon folder, newest first. Tick single sermons or a whole group and click **Delete**. StageWay asks before anything goes, and deleted files go to the Trash, so you can put them back. Services that already have a sermon in them keep it, and the file in Planning Center stays. The church folder is shared: a sermon deleted there is gone for everyone who uses that folder.

**Presenting.** Once a sermon is open, Preaching shows everything for running it (the notes, the slides with one **Add a verse** box and **Show now**, the audience and stage pictures, **Clear the screen**, and **Images and sounds**). Click the **Images and sounds** heading to fold that section away, and again to bring it back; StageWay remembers it on this computer. It searches free pictures and sound effects, or takes files from **This computer…**. Click a picture to show it now or add it; **▶ Play** plays a sound right away, over the slide on screen, and **+** adds it. Either can go after the slide on screen or at the end of the sermon.

**Settings**, at the top, has the rest: **Open another sermon…**, translations, layout, look, background, the sermon timer and the stage message. It also shows **All verses on the screens** and **Title and points on the screens**: click a layout to use it on every audience screen, or **Change this look in Layouts…**. The verses' layout is for every Bible slide, in the rest of the service too. **Prepare Bible slides** shows in the bar while verses are waiting. Right-click a slide to edit its notes. **Clear the screen** takes the words and the slide's picture off and keeps the preaching background playing.

**Themes** (at the top of Preaching) gives the sermon a look from the theme library: **One circle**, **Half and half**, **Just the number**, **The doorway**, **One path** and **Quiet cross**. Click one to see it with this sermon's own title, first point and verse, then **Use this theme**. It restyles the title, the points (each shows its number) and the verses, English and Spanish together, with the words as large as fit. Pictures, videos, and slides you designed by hand stay as they are, and so do songs and the rest of the service. Untick **Use on Bible verses too** and the verses keep their usual Bible look while the title and points wear the theme; tick it again any time. A sermon that got its theme before this choice existed keeps its usual verses until you tick it. **No theme** goes back to your usual slides. You can change a theme's **Colors** (four ready pairs, or your own two), **Font** and **Text size**, and **Save as my own** keeps it under **Your themes**; the original stays. The **Theme** menu above the sermon's slides on the main screen lists the same themes, yours included, with the one in use ticked; **Preaching themes…** at the bottom opens the library there. Songs keep their own themes in that menu, and the sermon's plain text style is in the Slide panel. Your themes are kept in \`StageWay Library/sermon-themes.json\`, and the sermon carries its look with it, in its file and on another computer. A looping background or video playing behind the sermon is covered while a themed slide is up. Lower-third screens keep their lower thirds, the **Layout** menu under a screen still changes that screen, and the stage screen's Current and Next pictures show the theme too.

**Edit preaching** (at the top of Present) opens this service's sermon in a Web Studio window of its own, older sermons included. An older sermon that never got its slides shows **Make slides** above its outline. Your own Web Studio draft isn't touched. Click **Save sermon** (or press ⌘S / Ctrl+S) to put the changes back in the service. **← Back to StageWay** closes the window without saving, and asks first if you changed something. It stays at the top while you scroll. (**Send to StageWay** is only in the other Web Studio window, the one with your own draft.) The slide on screen stays on screen, slides you added in Preaching stay where you put them, and so do the notes and formatting you changed there. If the sermon is on screen, it asks first. New verses are looked up on their own.

**Church sermon folder (Google Drive).** Pick a folder once (**Choose the folder…** on the opening screen), for example one in Google Drive for desktop that the pastor shares. The pastor prepares the sermon in Web Studio at home, clicks **Export preaching** and saves the file in that folder; Drive uploads it. At church, it's at the top of the list when you open Preaching. A sermon file (.swsermon) attached to the preaching item in Planning Center comes into the Preaching section by itself when you import or sync the plan, once per file.

**Seeing each screen.** The right side of Preaching mode shows the audience picture with the stage picture under it, each exactly as that screen shows it right now, layouts included. Beside each name is the layout that screen is using for this slide; **Edit layouts…** in that menu opens the layout designer. With more than one audience or stage screen turned on, the name is a menu: pick which one to see. The stage picture is there when a stage screen is turned on.

**Camera and OBS beside the sermon.** While presenting, click **Camera** or **OBS** in the top bar and it docks at the right edge of Preaching, so you can go to a camera shot or switch scenes without leaving the sermon. Open both and Camera sits above OBS. Drag the left edge to make them wider (double-click it to reset). **Float** moves one into a panel you can drag anywhere, and **Dock** puts it back. Click its top bar button again, or **✕**, to close it; the camera, tracking, stream and recording keep going. What you leave open is there the next time you present on this computer. The main window's own panels stay where you put them.

**Verses look like the screens.** In Preaching mode, verse slides (and the Live picture) are drawn the way the audience screen shows them: through its Bible layout (Outputs → Bible), so what you see there is what the congregation sees. **Side by side passages.** In Preaching mode, Bible passages are side by side (English next to Español) unless you pick Stacked under Look. Changing the layout, the order or the look changes every passage in the sermon, the one on screen too; passages made before the look was chosen follow it when Preaching mode opens. Verses always show in both languages: CEB in English and NVI in Español when those Bibles are imported on this Mac (pick others under Look). **Apply to all verses** (Bible & look) puts every passage in the sermon on the chosen translations and layout, so one left in a single language gets both. Adding a verse that's already in the sermon shows that one instead of making a copy.

**Preaching** in the toolbar (or **View → Preaching Mode, ⇧⌘R**) turns the main window into a sermon view, inspired by SermonCue. **← Back to playlist**, at the top left, goes back to the service and leaves the screens as they are. Use the arrow keys, the space bar or a clicker to move through the slides, or click one. Preaching Mode is for running the sermon: reading the notes, taking slides live, and adding things on the spot (a verse, pictures, videos, sounds, a ProPresenter file). The sermon itself is written and changed with **Edit preaching**; the one exception is a slide's stage note, which you can fix by right-clicking the slide.

**Outline colors:** the edge and label of each card show its kind: purple for points, gold for scripture, pink for images, blue for the preacher and teal for the media team. The card on screen is brighter, outlined in red and marked **On screen**. Labels sit on the same line as their words, and an image or video shows as a small picture (point at it to see the file's name). The sermon's title is only in the top bar; when cards come before the title, a **Title screen** line shows where it goes.

**Preaching Timer.** Check **Include Preaching Timer?** in Web Studio, when you choose the Bibles of a new sermon or later under **Sermon setup** (on the web page, or with **Edit preaching**), and the sermon starts with a green **Preaching Timer** card, before the title and any image above it. Clicking it, or reaching it with the arrow keys, starts the timer from its full length and leaves every screen as it is; the next press shows the sermon's first slide. Going back passes over it. Clicking it again restarts the timer. It's the same timer as the one at the top of Preaching (called "Sermon" before): it counts up from 0:00 and keeps going, white for the first minute, then green, yellow from 10 minutes, orange from 15, maroon from 20 and bright red from 30. It's built in on every computer. In **Timers → Preaching Timer → Edit** you can change its name, type, length, and each color and when it starts; **Back to built-in settings…** undoes all of that. A Preaching Timer from 0.53.37 or older that still has its first colors changes to this once, by itself; colors you picked stay. Stage layouts that showed "Sermon" show it.

**Sounds while preaching.** A sound that's playing shows above **Clear the screen** with **Pause**, **Stop**, **Fade out** and its own volume. Changing slides or **Clear the screen** doesn't stop a sound you played with **▶ Play**; **Stop**, Clear Media (F3), Clear All (F1) and **← Back to playlist** do. A sound added to the sermon works the same way: clicking its card, or reaching it with the arrow keys, plays it over the slide on screen, and the next press goes on to the following slide. Going back passes over sounds. Outside Preaching, a sound slide takes the screen as before.

**Left panel width.** Drag the line between the left panel and the slides. Double-click it for the usual width. StageWay remembers it on this computer.

- **Section:** the sermon is the items under a header named like "Preaching", "Sermon" or "Mensaje" (or pick any header from the menu).
- **Notes (left):** the sermon's outline, with preacher notes and media team notes, or the full notes when it has no outline: typed notes (**Type notes** or **Edit notes**) read in big text (click a paragraph to mark where the pastor is), and a PDF shows page by page. With nothing yet, **Write sermon** opens Web Studio and **Import a PDF or Word file…** reads a file. A PDF showing here? **Make sermon from PDF** turns it into points. Every scripture mentioned in the notes, English or Spanish ("John 3:16-18", "Romanos 8:28", "1 Cor 13:4-7", "Ps 23"), becomes a button: click it to show it now or add it to the sermon slides.
- **Full notes:** **Full manuscript** and **Open the sermon's PDF** are under the outline. A− / A+ size the notes.

- **Sermon slides (middle):** the section's slides; click one to go live. **Add a verse** at the top: type a reference (or **Browse** for book, chapter and verses), then **Add** or **Add & show** (⌘↩). The button beside Browse (e.g. **CEB / NVI**) shows and changes the versions. Verses go into the sermon item as slides after what's live, not as separate items.
- **Version on screen (right):** when a passage is on screen, the panel under Prev / Next switches it to another version or second language (or None) in place, without adding it again.
- **Live and tools (right):** the live picture, Prev/Next, Clear text/Clear all, and tabs for **Images** (free public-domain search: **Show now** puts it on screen and into the sermon slides; **Add** just adds it to the sermon slides). Pictures and sounds go in as slides inside the sermon item (the live one, or the section's first ordinary slides item), not as new items; songs and Bible passages are left alone, and if the section has nothing to add to, one **Sermon media** item is made for them., **Sounds** (free public-domain sound effects; ▶ Play plays it right away, **+** adds it to the sermon slides as a sound slide) and **Timers & message**. Images search Pixabay first when you've added a Pixabay key in Settings (fastest results), with Openverse and Wikimedia Commons filling in after.
- **Background:** pick a picture or video from the Media bin (or **From Mac…**) to loop behind everything while you preach, **None** for a plain background, or **Keep what's playing**. The choice is saved with the playlist, applied each time you enter Preaching mode, and whatever was looping before comes back when you exit.

## Browser share

**Browser** in the toolbar opens a browser right in the middle of the window, in place of the slides, kept at the screens' 16:9 shape. Shrink the left or right column if you want it bigger. Two rows of controls appear under the toolbar. The first has back, forward, reload, the address box (type a site or a search), zoom, **Browser / Dock / Slides** and **✕**, which closes the browser. The second has your quick links, where to show it (**Audience, Stage or Both**), its sound, and **Go live**.

While it's live, the screens show the page in real time, video and all. The bar says **Live on Audience** (or Stage), the page has a red outline, and the button becomes **Take off screens**, which brings your slides back without closing the browser. **Clear** (F1) also takes it off, along with everything else.

**Dock** shrinks the browser to a small panel over StageWay, so you can work on slides, the playlist or Preaching while the page keeps playing or stays on the screens. Drag its title to move it and its top left corner to resize it. Clicking and scrolling on the picture work in the page; to type, press **Full size** (in Preaching, that leaves Preaching). What the screens show doesn't change size when you dock. The **Browser** toolbar button switches between full size and docked; in Preaching it opens the browser docked. **–** hides the panel, and the page keeps going.

**Slides** puts your slides back in the middle without the panel; the browser keeps going on the screens while you look at the slides. A live browser covers your slides, so when you send a slide, StageWay says it's covered, and the bar along the bottom has **Take off screens** (in Preaching too).

**Zoom:** − / + in the bar (or ⌘− / ⌘+ / ⌘0 while clicked into the page). 100% lays pages out like a normal 1280-wide desktop screen no matter how big the browser is in the window, so sites don't switch to their phone layout; go lower to fit more on screen, higher for bigger text. The zoom stays as you move between pages.

**Quick links:** one-click buttons at the start of the second row. YouTube is there to begin with. **+ Quick link** adds any page by name and address, such as the church website, and the star in the address box adds the page you're on. Each one is either for every service or for this service only (saved in the playlist, so next week's service has its own). Right-click one to change its name or address, replace it with the current page, switch it between this service and every service, or remove it.

The Outputs previews show the live page on each screen it goes to. The stage screen keeps its clock and timers on top. The browser hides itself while a dialog or Preaching mode covers the middle, and comes back after; it stays live on the screens either way. Phones and tablets using /stage don't get the browser picture.

**Sound:** the speaker button picks where the page's sound goes while it's live. **Screens** (the default) plays it on the screens' sound output from Settings → Sound (the main audience screen plays it; with no audience screen open, this Mac plays it), and the page goes quiet on the Mac so nothing plays twice. **This computer only** plays it here right away, and **Off** mutes it. With Screens, choose **Delay the sound…** in the same menu for a slider (0–3000 ms) that holds the sound back so lips line up when the picture arrives late, as it does over AirPlay or another wireless cast; move it while a video plays until it looks right. This delay is separate from the one for videos in Settings → Sound. When the share isn't live, the page plays on the Mac as usual.

**A steady picture:** the browser is captured at exactly 1920×1080, 30 frames a second, so it doesn't resize, shimmer or jump when you move the panels. Wireless casting to a TV (AirPlay, Chromecast, screen mirroring) compresses and re-times the picture on its own, which can still look soft or a little jittery; a cable (HDMI or USB-C) to the TV or projector is the sharpest and has no lag.

## Fill-in-the-blank slides

Write a blank as \`__word__\` (two underscores each side), or select a word in the Slide panel's Text box and click **Blank**. On the screens the word is an underlined gap; click the live slide again (or press Next) and the word appears, still underlined. The next Next moves on. Thumbnails and the stage screen always show the word. To always show the words for an item, choose **Blanks: always show the word** under the Text box. Underlined words in imported ProPresenter files become blanks.

## Sermon slides: ProPresenter files, notes, pictures and the preaching maker

**ProPresenter files into the sermon.** In Preaching mode, **Add ▾ → ProPresenter file…** (or **Import slides** on a .pro in Plan files, which asks which header it goes under) puts the presentation in the sermon section just as it was made, with underlined words as blanks. Pictures it points to that aren't on this Mac show as "Picture missing: name" in the thumbnails, and the app looks for them right away: first in the Planning Center plan's attachments (downloaded and linked), then by name in the library, Downloads, Desktop, Pictures and Documents. Whatever is still missing is listed in a bar at the top with **Find them** and **Choose files…** (each picked file goes to the missing picture with the closest name). Dropping a file with the same name anywhere on the window also brings the picture back.

**Notes to slides.** With notes open (typed, or a PDF; the PDF's **Text** view makes its words selectable):
- **+ All verses** adds every passage in the notes as Bible slides.
- Select words in the notes and click **Make slide** (or **Add verse**).

**Pictures.** **Add ▾ → Pictures or videos…**, dropping files on the sermon slides column, or **Add to sermon** on a picture in Plan files adds them as slides inside the sermon item. In the main window, dropping pictures on a playlist item adds them into that item; dropping them on a header adds them into that section's sermon item (and a .pro dropped on a header imports under it).

**The sermon's look** (the bar under Preaching mode's top bar). **Bible** picks the English and Spanish translations, **Side by side** or **Stacked**, and **Español first** (Spanish on the left, or on top) or **English first**. **Look** picks the theme for the Bible passages and for the sermon's own slides (points, titles). Every change applies to all the passages and sermon slides already in the section; changing a translation looks each passage up again. New passages use the same settings, in Preaching mode and in the Bible window (which has the **Second language first** option too).

**Browse** (book, chapter, verses) is open when the Bible page opens and stays open after you pick a passage, ready for the next one; close it with **Browse** and it stays closed next time. A word search's results take its place until the search is cleared.

**Finding a verse.** The verse box (the Bible window and Preaching mode) takes anything: a reference ("jn 3 16", "Salmo 23", "Rom 8:28; 12:1-2") shows as you type how it was read, ready for ↩; words from the verse ("God so loved", "de tal manera amó") list matching verses straight away, from your imported Bibles, offline; and anything else gets **✦ Find with AI**, which turns a description ("the verse about running the race", "love is patient") into references. ↑/↓ moves through the list, ↩ takes one, ⌘↩ takes it and shows it (Preaching mode). With the box empty it lists your recent verses. In the Bible window, the **English / Español** chips switch translations in one click and redo the lookup; **None** drops the second language.

**Translations.** No Bibles come with StageWay (KJV and Reina-Valera 1909 used to); every translation is imported from the publisher's files (below), and only the Bibles you have show at the top of the Bible window. Until one is imported, the Bible window asks you to add one. Slides carry the translation's initials (e.g. "John 4:28-30 · CEB / NVI"), as the publishers ask for church use. (Bible Gateway and API.Bible are switched off for now.)

**Licensed Bibles from the publisher.** If your church gets written permission and the full text of a translation (for example CEB, sent as HTML files, one per book), import it once. Import as many translations as you have permission for, English and Spanish: click **+ Add a Bible** at the top of the Bible window, pick **which translation it is** (CEB, NIV, ESV, NLT, NKJV, NVI, Reina-Valera 1960, NTV, LBLA and others, or **Another translation…** to type its abbreviation, name and language), add the copyright notice from your permission letter, then **Choose files…** and pick the .zip the publisher sent (no need to unzip it), or select all the book files (on a Mac you can also pick their folder). It's kept only on this computer (in StageWay Library/Bibles), works offline like KJV, shows at the top of the Bible window and under "Licensed, imported on this computer", and word search and Browse use its wording. A newly imported Bible becomes the default for its language (CEB for English, NVI or Reina-Valera 1960 for Spanish), and you can still pick another. Playlists and sermons that used CEB from Bible Gateway before get the imported text. If a book is missing from what you imported, StageWay says so; import all the book files again to add it. If you imported a Bible with StageWay 0.53.28 or earlier, import it again: those versions could leave out quoted words, such as part of Matthew 1:23 in CEB. A translation that isn't on this Mac (including an old KJV or Reina-Valera 1909 choice) moves to an imported Bible in the same language; slides already made keep their words. **Remove** takes it off the computer (slides already made keep their text). Import it on each computer that runs services; never share the files or put them online. Red-letter files work too: the words of Jesus come in like the rest, without the color, and Strong's numbers (H430, G2316) are taken out. **A Bible imported before 0.53.29 can have blank verses, and one imported before 0.53.51 can miss some red words or show Strong's numbers: import it again.**

**Writing the sermon** is in Web Studio (see below).

## All your ProPresenter songs at once

**Import from ProPresenter** in Library → Songs (or **File → Import All ProPresenter Songs…**) finds the ProPresenter 7 libraries on this computer (Documents/ProPresenter/Libraries), or in a folder you choose, and brings every song into the Song Library with its slides as they are. Untick a library you don't want, such as sermons. ProPresenter's own files are only read. Presentations with no words and Bible passages are left out, and it's safe to run again. For **Songs you already have**, choose to keep them except ones that came from Planning Center (the start setting), keep them all, or replace them all. Replaced songs keep their folder, theme and Planning Center link, and the old version is kept in **StageWay Library/Replaced by ProPresenter**.

## New song from lyrics

**Paste a song's lyrics and StageWay makes the slides.** Click **+ Song** above the service items, **+ New song** in Library → Songs, or **File → New Song from Lyrics…**. Type the title and paste the words; the slides show on the right as you go. Choose **Words** and how many go on each slide (8 to start with), **Lines**, or **As pasted** (a new slide at each blank line). Lines stay whole unless one line alone has too many words. StageWay remembers your choice.

Label the parts with a line like \`[Chorus]\`, \`Verse 1:\` or \`CORO\`, or put the cursor in the words and click **Verse**, **Chorus**, **Pre-Chorus**, **Bridge** or **Tag**. A chorus written more than once, or just its label again, is kept once and played in the order you wrote. **For a song in two languages**, pick **English** or **Spanish** beside those buttons and they add labels like \`[Verse 1 - English]\` and \`[Verse 1 - Spanish]\`; each makes its own slides and its own section button (V1 EN, V1 ES). Pasted headings such as \`Verse 1 Spanish\`, \`CORO (ESPAÑOL)\` or \`English Chorus\` are understood too. With no labels, a part that repeats is called the chorus and the others verses.

**Look** starts at **Same as the other songs**: the font, size and position most songs in the open service use, or your default song theme. You can pick another theme. If some words don't fit at that size, StageWay says how many slides are too full. **Create song** saves it in the library folder you pick and adds it to the playlist (untick **Add to the playlist** to only save it). If a song with that title is already in the library, it asks before replacing it.

## Planning Center songs

**A service from Planning Center uses the songs in your library.** Planning Center's own songs aren't brought into the Song Library. To fill the library, use **Import from ProPresenter** or **+ New song** in Library → Songs. When a service has a song that isn't in your library, Planning Center's lyrics are used in that playlist only; **Find song…** in the import window lets you pick a library song or create a new one instead.

## Sermon handouts (templates)

The handout is in Web Studio: **Edit preaching** in Preaching, then **Preview & print**. It has the key verse, **Margins and sizes**, text boxes and **Save as Excel**. The older handout maker with its own templates was in Preaching's Sermon menu, which is gone. Templates you made are still in StageWay Library/Handout Templates.json.

## Sermon pictures from Planning Center

Pictures (PNG, JPG) attached in Planning Center to the preaching item (any item under a **Preaching** header, or an item named like Preaching, Teaching, Sermon, Message or Predicación) come in as **slides of that one item**, one picture per slide in name order, not as separate items. They're downloaded into StageWay Library/Planning Center/<plan> when you import the plan and on every sync. A sync only adds pictures that are new; slides you added or changed stay. If the item only has Planning Center's empty slide, the pictures take its place. Other files there (like the sermon notes PDF) stay in **Files**.

## Planning Center plan files

When a playlist follows a Planning Center plan, **Files** in the plan bar (or **Add ▾ → From the plan's files** in Preaching mode) lists every file attached to the plan, its items and its songs, with what each belongs to. **Make sermon draft** (PDF, Word, text) opens it in the **Start from a file** review; **Import slides** brings in a ProPresenter file (.pro, .probundle, .proplaylist); **Add to sermon** (a slide inside the sermon item) or **Add to Media** for pictures, video and audio; **View** opens any file in its usual Mac app (Preview for PDFs); links open in the browser. Files download to \`StageWay Library/Planning Center/<plan>\`.

## Editing pictures and videos

Click **✎** on a picture or video in the Media bin, right-click it and choose **Edit…**, right-click a slide and choose **Edit Picture or Video…**, or open **Picture or video** in the Slide panel. For videos, scrub the small player and click **Start here** / **End here** (or type times like \`0:12.5\`) to trim; only that part plays, loops, shows on the scrub bar and triggers the "when it ends" action. For anything: **Turn** left or right, **Mirror**, **Flip**, and **Crop / framing…** to choose what stays on screen. Edits apply live, everywhere that picture or video is used, and never change the file; **Use the whole video** and **Undo turn and mirror** put things back.

## The name

StageWay was called Presenter until version 0.53. The first time StageWay opens on a Mac that had Presenter, it moves everything over by itself: settings, screen setups, layouts, the downloaded tools and AI models, and the library (\`Documents/Presenter Library\` becomes \`Documents/StageWay Library\`, with a link left at the old name so older playlists still find their files). New playlists are saved as \`.stageway\`; older \`.presenter\` playlists open as before. API keys are locked to the app's name in the keychain, so paste them once more in **Settings → API keys**.

## Updates and sharing StageWay with other Macs

StageWay checks at startup and every six hours. Choose **Download update**, then **Install now** when the service is over. If the playlist has unsaved changes, choose **Save and install**, **Install without saving** or **Cancel**. Without saving, the playlist opens again after the update with the changes still unsaved. Closing normally leaves the current version installed. **Next launch** asks again next time. **Remind me in…** pauses the prompt for two or three days for this version and channel. You can always open **Settings → Updates** to review notes, change channel or update sooner. If you close before installing, download again next time.

Updates only install if they're signed with your release key, so nobody else can push one. The private key stays on your Mac (\`~/.stageway-release/release-key.pem\`, back it up somewhere private); the app has the public key built in.

**One-time setup (on your Mac):**

\`\`\`
npm run release:setup
\`\`\`

then commit the public key it writes:

\`\`\`
git add resources/release-key.pem && git commit -m "Release key" && git push
\`\`\`

Your GitHub token needs **Contents: Read and write** on both \`StageWay\` and \`StageWay-releases\` (the same token git already uses).

**Publishing a version:** raise the version, then release.

\`\`\`
npm version patch --no-git-tag-version
\`\`\`
\`\`\`
npm run release -- --notes "What changed"
\`\`\`

That builds the app for Apple Silicon and Intel Macs, signs it, uploads it as a GitHub release, and updates the Stable and Beta feeds. To try a version on your own Mac first, publish it to Beta only (\`npm run release -- --beta\`), and when it's good, \`npm run release:promote\` makes it the Stable version.

**Putting StageWay on another Mac:** send the link \`https://github.com/Saulo95/StageWay-releases/releases/latest\`. Download the .dmg (arm64 for Apple Silicon, x64 for Intel), drag StageWay into **Applications**, try to open it once, then **System Settings → Privacy & Security → Open Anyway**. (If a Mac ever says StageWay “is damaged”, run \`xattr -cr /Applications/StageWay.app\` once in Terminal, then open it.) From then on it asks before each update. (Updates need it to run from Applications, not straight from the disk image or Downloads.) macOS asks once for the keychain password after each update, because the app isn't signed with an Apple developer account; click **Always Allow**.

## Windows installation

Download the Windows x64 installer from the [private portal](https://stage-portal.pages.dev). Windows 0.53.27 needs one manual upgrade to a build containing the new updater. Later versions can use **Settings → Updates** and confirm Windows Setup. StageWay verifies the signed download. Windows may still show an unknown publisher because the installer lacks an Authenticode certificate.

For the owner, the usual Mac publishing command requests the matching Windows installer from GitHub Actions before publishing. The GitHub login needs Actions read and write access on the private StageWay repo and Contents write access on StageWay-releases. Allow extra time for the Windows build. If it fails, fix the reported problem and retry the same version before publishing. Promoting a Beta keeps its existing files.

### Running and releasing from a Windows PC (owner)

Set the PC up once. In PowerShell, run these one at a time, and close and reopen PowerShell after the second:

\`\`\`
winget install --id Git.Git -e
\`\`\`
\`\`\`
winget install --id OpenJS.NodeJS.LTS -e
\`\`\`
\`\`\`
git clone https://github.com/Saulo95/StageWay.git "$HOME\\Projects\\StageWay"
\`\`\`
\`\`\`
explorer "$HOME\\Projects\\StageWay\\tools\\windows"
\`\`\`

A browser window asks you to sign in to GitHub during the third one. The folder that opens has the commands; double-click one to run it:

- **StageWay - Run latest** gets the newest code and runs it on this PC. It uses the same settings and library as an installed StageWay on this PC, so close that one first. NDI output isn't in this development copy; use the installed app to test NDI.
- **StageWay - Check the Mac is ready** asks your Mac whether it could make a Beta now. It publishes nothing.
- **StageWay - Release to Beta** asks what changed, then has your Mac build, sign and publish the Beta (Mac and Windows). The Mac has to be on, awake and online, because only a Mac can build the Mac app, and the release key stays there. The Beta contains what's on GitHub's main branch, not unfinished changes on this PC.
- **StageWay - Promote to Stable** sends the current Beta to everyone. It doesn't need the Mac.

### Making a Beta from a phone (owner)

The Mac has to be on, awake, online and signed in; keep it plugged in with the lid open. The Windows build computer (the virtual machine on the home server) has to be running too. Your own Windows PC isn't needed.

1. In the GitHub app, open the StageWay repository, then **Actions → Beta from the Mac → Run workflow**.
2. Type or paste the notes in **What changed**.
3. Turn off **Only check that the Mac is ready**. Left on, it only tests the Mac and publishes nothing.
4. Leave the last box empty and tap **Run workflow** once.

A green check means it's on Beta. If the Mac is asleep, the run waits up to a day and publishes when the Mac wakes, so cancel it if you change your mind. If it fails, read why before running it again: each run raises the version number. This never sends anything to Stable.

## Moving to a new Mac

Choose **File → Transfer to Another Computer…**. Tick what to put in one **.stagecue** file (StageWay's own transfer file): imported Bibles, screen layouts, macros, songs and library items, playlists, saved sermons, themes, templates, backgrounds, pictures/videos/sounds, operator settings and password-protected keys. Tick a whole group, or click its name to open it and tick single things, such as one Bible, one song or one library folder. **All**, **None** and **Find** help with long lists. Songs, playlists, templates and media bring the pictures and videos they use with them. The window shows how big what you ticked is, since videos make the file large. Only keys are encrypted.

On the destination use **File → Bring In From Another Computer…**. The same lists show what's in the file, and you can untick anything you don't want. To swap your whole set of layouts, tick **Remove all the layouts on this computer and use the file's instead**: every layout here goes, the file's take their place, and screens that used a removed one switch to the one with the same name or purpose, or show the plain slide. Whatever this computer already has is marked **Already here** and starts unticked, so it stays as it is. Tick it to replace it; the old library files are kept in **StageWay Library/Replaced by transfer**. Nothing else on the computer is changed or removed, unless you choose to replace all the layouts. A playlist that's open can't be replaced (open another one first), and a library folder that follows Google Drive on that computer takes nothing in, because it mirrors Drive. Bibles, keys and macros are ready straight away; anything else restarts StageWay. Older **.stagecue** and **.swmove** files still open. A file with songs, playlists, sermons, themes, templates, media or macros in it needs this version of StageWay or newer on the other computer too. Sign into Canva, Planning Center and Slack separately.

To move everything instead, tick **Full library and all settings**: the file then also has the song library, layouts, templates, loops, linked folders, media bin, settings, screens and preferences. Bringing that in replaces the library and settings on the new Mac (anything already there is kept in a folder named “StageWay Library (before import …)”, nothing is deleted) and restarts StageWay; open Screens afterwards to say which screen is which. Videos and pictures outside the StageWay Library folder, playlists saved elsewhere and the free AI's downloads aren't included.

Keep transfer files private. Only bring in files from a source you trust.

## Welcome & setup

The first time StageWay opens, a short guide walks through: what StageWay does (with small animated previews), your screens (with a button straight into screen setup), the extra tools it installs (ffmpeg and NDI, with their status and Check again), accounts and keys (Planning Center and Pixabay, saved to the keychain), your Bibles (import the ones your church has permission to use from the publisher's files, then pick the main and second language and which goes first; the Bible window and Preaching mode start with these every time), a quick tour of the features, and where to start (import from Planning Center, open a playlist, or start empty). Skip it any time; open it again from **Settings → General → Open the guide**, **Help → Welcome & Setup…**, or Find (⌘K).

The app is called StageWay everywhere, with its own icon. While running from Terminal (\`npm run dev\`) the Dock shows StageWay’s icon; only the bold menu-bar name still says Electron there, because changing it would make macOS ask for your keychain password to read saved keys.

## Floating panels (top-bar buttons)

**Outputs, Camera, Timers, Stage message and Logo / Props** have permanent toolbar buttons. A button opens its floating panel or reveals it in its current dock. Follow the singer and OBS are available through ⋯ rather than taking up permanent toolbar space. Each button shows its status at a glance: the running timer in its current colour, "Message on", "Logo on", or "● LIVE 0:42:10" while streaming ("● REC" when only recording). Click a button to open its panel floating over the window; drag its header to move it, the bottom-right corner to make it wider, and **Pin** to keep it open while you work. Unpinned panels close when you click elsewhere or press esc. Closing one never stops anything: a stream keeps streaming and a timer keeps running.

You choose per panel: right-click a button (or use ⋯ in a floating panel) and pick **Dock: Right side**, **Dock: Left side**, **Dock: Bottom** or **Dock: Sidebar tab**; any docked panel's ⋯ → **Make it a top-bar button** makes it float again. Permanent panel buttons remain available even when docked or hidden. Optional floating panels can be opened from ⋯. Outputs and Media can float too. Live and the Slide editor (edit properties) always stay docked. Find (⌘K) opens any floating panel by name.

**Stage message** has quick messages: tap one ("Wrap up", "5 minutes left", "Come up for prayer"…) to show it on the stage screen, tap again to clear. Type your own and click **+ Save** to keep it as a quick message; right-click one to remove it.

## Camera (PTZ control and person tracking)

Open **Camera → Full view** for a full camera desk: the camera's picture, its saved shots under it, and four tabs on the right. On a second computer, open StageWay on the same camera network and connect the same camera under **Set up**. Use one controller at a time and turn tracking off on the other computer. Shot names, photos and settings for following are kept on each computer. Esc goes back to the small panel.

**On the picture.** Click anywhere to bring that spot to the middle: the camera moves, looks at how far the picture shifted and corrects itself. Scroll to zoom. **Follow a person** (top left) follows someone; see Tracking below. **Picture only** hides the controls (the keyboard still works; Esc brings them back).

**Saved shots.** Each shot under the picture shows a photo of it. Click it, or press its number, to go there. **+ Save this shot** saves what the camera sees now as a new one (up to 9). **⋯** on a shot saves over it or renames it. A shot saved before there were photos gets its photo the first time you go to it. The shots are the camera's own presets, so they also work from the small panel and the phone remote.

**Move.** Push the joystick a little for slow, further for fast; let go and the camera stops. **Top speed** sets how fast it gets. **Go back** returns to where the camera was before the last move, and again to undo that (the camera has to say where it is; most do). **Stop everything** stops moving, zooming and following.

**Picture.** These change the camera itself, so everyone sees them. **Quick looks** set several things at once: Service (automatic, with faces kept bright in front of the screen), Dark room and Daylight. Or set **Brightness**, **Exposure** (Manual gives you iris, shutter and gain), **Color** (Indoor, Outdoor, or fill the picture with something white and click **Match to something white**), **Focus** (hold Near or Far to focus by hand) and **Bright screen behind them** (keeps faces from going dark). **Put back as it was** returns to the settings the camera had when you first opened this tab since starting StageWay. Cameras differ in which of these they support.

**Follow** holds the tracking settings. **View** puts lines over your picture that nobody else sees: thirds, center, the safe edge, and what a vertical phone video would keep. It also has the Sharp or Light picture choice.

**Keyboard in Full view:** arrows move (with Shift, gently), + and − zoom, 1 to 9 go to saved shots, F follows, Backspace goes back, Space stops everything.

**Camera** in the top bar controls a PTZ camera over the network (VISCA over IP: PTZOptics, SMTAV, Sony and most other PTZ cameras), and can follow a person by itself.

**Connecting.** Click **Set up**. **NDI name** lists the NDI sources on the network; pick the camera and click **Connect**. StageWay finds it by name every time, so it keeps working when the router gives the camera a new address. (This needs NDI on the Mac: Settings → Components.) Or choose **IP address** and type it (like 192.168.1.40). If its address keeps changing, use NDI name, or give the camera a fixed address in its web page (Network) or in the router. **Control** is VISCA over IP on UDP 1259 for PTZOptics and SMTAV cameras (the default); TCP 5678 and Sony's UDP 52381 are there for other makes. It reconnects by itself when StageWay starts.

**The picture** in the panel comes from the camera's NDI feed, or in IP mode from its RTSP stream: the camera's smaller second stream (rtsp://address:554/2), which has less delay for tracking, or the main one (/1) if there's no second stream. Type another under **Picture from** if your camera uses a different address. For the smoothest tracking, set the camera's second stream (in its web page) to 640×360, 30 fps, H.264 with the I-frame interval at 30, or MJPEG. It only runs while the panel is open or tracking is on.

That small stream is only for following people. In **Full view**, or when the panel is made wide, the picture you see is the camera's main one, up to full HD at 30 pictures a second (its full NDI feed, or in IP mode its main stream, /1). While that opens, or if it can't, the small picture shows instead. If the computer or network struggles, choose **Light** in the View tab (or **Set up → Picture in this panel**).

**Moving it in the small panel.** Hold the arrows to pan and tilt and − / + to zoom; **Speed** sets how fast. ● sends it home, **Focus** runs auto focus once. The preset buttons (Wide, Pulpit, Band…) send the camera to its saved positions: right-click one to save where the camera is now, ✎ to rename them.

**Tracking.** Click **Track a person**, then click the person in the picture. A dashed box shows each person it sees and a green box the one it's following. It keeps their face at the blue box: inside it the camera stays still, outside it the camera moves gently, faster the further they are. Click someone else to switch, **Tracking — Stop** to stop. The hint under the picture says how many people it found; if it says no one is found, the person needs to be fully in the picture (a wider shot helps). If the Mac’s graphics chip finds no one for about 10 seconds, it switches to the next finder by itself. When you click them it remembers what they're wearing, and it only ever follows someone who looks like that, so it doesn't slide onto the person next to them, a chair or a poster; faint or tiny detections are ignored too. Movement is smooth: the picture arrives a beat late, so StageWay keeps track of how it has already moved the camera and works out where the person is now, instead of chasing where they were. That's what stops it swinging past them, and when someone stops walking the camera stops with them. It learns how far this camera's picture moves as it goes, it only starts once they're outside the blue box and keeps going until they're well inside it, and it slows to a stop if it stops seeing them.

**Tracking speed, zoom and shot size.** Speeds follow the zoom: StageWay asks the camera how far it's zoomed in (twice a second while tracking) and slows down zoomed in, so it feels the same at any zoom (cameras that don't answer keep the speeds as set). Someone walking is kept up with: it matches their walking speed, so they stay near the middle and it slows as they do. **Keep shot size** (Tracking settings) zooms gently to keep them the size they were when you clicked them, walking toward or away from the camera; it ignores gestures, waits while the camera is panning, and zooming by hand sets the new size. The people finder is YOLOS (tiny), on the graphics chip or the processor; D-FINE is tried only if YOLOS can't run. The picture is kept as fresh as possible: about 15 pictures a second, the stream read with almost no buffering, and a smaller copy given to the people finder so it answers sooner. If it loses them (they leave, or someone stands in front), it stops at once, then either waits where it is or goes to a preset you choose, and picks them up again when they come back, anywhere in the picture, as long as they clearly look the same. **Tracking settings** start with three styles: **Calm** (for someone who paces or gestures), **Normal** (recommended) and **Lively** (for someone who walks the stage). Then: how fast it moves, how far they can move before it follows (the blue box), where their face sits, **Picture delay** (if the camera keeps going after they stop, move it right; if it's slow to start, left), keeping them the same size, and what to do if it loses them. **Back to recommended** resets them. Recalling a preset stops tracking. People finding runs on the Mac (the graphics chip when it can); the model downloads once. The Camera button shows "● Tracking" while it follows someone and "Lost" when it's waiting.

Because the picture reaches the Mac a fraction of a second late over the network, tracking is tuned to move smoothly rather than snap: good for a preacher walking the stage, a little behind for someone running.

## Timer colours

Every timer can change colour as time goes: open Timers, click **Edit** on a timer and tick **Change colour as time goes**. It starts with green → yellow → orange → red, and you can change each colour and when it starts: for a count-up timer, "After 15 min → yellow, after 30 min → orange"; for a countdown, "At 5 min left → yellow, at 1 min left → orange, at 0 → red". **+ Add step** adds another, ✕ removes one, **Reset to green → red** starts over. The colours show in the Timers panel, on the timer's top-bar button, in the corner of the stage screen, and on timer elements in screen layouts. Timers without colour stages keep the old look (green while running, red when a countdown runs over).

## Follow the singer (automatic slide advance)

**Follow the singer** (the **Follow** button above a song's slides, or the toolbar’s ⋯ menu) listens to the singing and moves song slides by itself, just before the next slide's words, in English or Spanish. Click **Start following**. The first time, it downloads a speech model (Fast is about 150 MB, Accurate about 500 MB; it needs internet once and works offline after) and macOS asks to allow the microphone. From then on, whenever a song slide is live it works out where the singing is in that slide and moves to the next slide of the same song when the last words are coming up, timed by how fast they're singing. **Show the next slide** sets how long before its words the next slide goes up (normally 0.5 s): move it left if slides change too early, right if too late. **Keep each slide up** is the shortest time a slide stays (normally at least 1 s; lower it for quick words). **Before it changes the slide** sets how much it must hear: choose more words if it changes when it shouldn't, just a few if it misses changes. **Back to normal** undoes all three. When lines or whole slides repeat, it uses the slide before and the singing speed to tell which repeat it is. Words are matched by how they sound, so misheard, joined or cut-off words still count. If it falls behind and hears the words of one of the next three slides, it catches up at once, skipping a slide if it has to (on the "more words" setting, only the next slide). **Save a report of what it heard** writes a text file with each phrase and why it moved or waited; it includes the slides' words and is saved only where you choose. It never skips past the end of a song, and ignores talking and silence.

**Listen to** picks the input: a feed from the sound board (a mixer output, aux send or USB audio from the mixer) works far better than a room mic, because the music and the room drown out the words. **Language: From the slide** listens for the language the slide is written in; choose English or Español to force one (useful when a bilingual slide is sung in the second language). **Speech model: Accurate** may hear words better but takes longer for each phrase, so on short slides it can move late; the panel says so when it's too slow for your computer; Fast is lighter. It runs on the Mac's graphics chip when it can, otherwise the processor. Everything stays on the Mac: no sound is sent anywhere.

You're always in charge: Next, Prev, the arrow keys and clicking a slide work as usual, and it carries on from wherever you go. The panel shows what it heard last, how far into the slide it thinks the singing is, and why it's waiting. Tip: try it in rehearsal first with your band and the board feed to set **Move early**.

## Find anything (⌘K) and Help (⌘/)

**Search** in the toolbar (or ⌘K) opens one search box for the whole app. Type part of a song or item name to jump to it in the playlist, words from any slide to land on that slide ("how sweet the sound"), a song in the library to preview it, or a command: Themes, Layouts, Screens, Settings, Preaching, Bible, Browser, Edit lyrics (for the selected song) and the rest of the toolbar. ↑/↓ moves, ↩ opens, esc closes.

**Help** (or ⌘/, or Help → Ask How To… in the menu) answers questions about using StageWay: type "how do I put Spanish on the left?" and press ↩. It looks up the right parts of this guide and answers in a few steps with the exact buttons (with Claude or the free AI engine), and always shows the guide's own words underneath. Without any AI set up, you get the matching parts of the guide. In Search, anything that starts with "how", "where", "what" or ends with "?" goes to Help too.

## A tidier screen


**Right side as tabs:** Live stays open at the top of the right side, and the panels under it (Slide, Outputs and any you dock there) are tabs, so one is open at a time. Slide is open to start. Click a tab to switch, drag it to move the panel elsewhere, or right-click it for more. The left side works the same way when you dock panels there.

**Status line:** the thin line along the bottom of the window shows the pre-service check, whether the screens are on, the camera, and OBS (live, recording or ready). Click any of them to open it. A camera or OBS that isn't set up isn't shown.
The Slide panel folds into sections (Picture or video, Text style and theme, Position and lower third, Slide design, Timer and transition, Playlist defaults); the text and notes stay on top, and which sections are open is remembered. An item's theme can be picked right in the bar above its slides (a sermon's slides list the preaching themes there, for the whole sermon), and **⋯** there holds the less frequent actions (library, arrangements, copy). Outputs, Logo / Props, Message and OBS start folded on the right side. Each panel is its own card: click anywhere on its header to open or fold it (Enter or Space work too), drag the header to move it, and **⋯** moves it to another side or a tab.

## Settings

Settings has its pages down the left side: **General** (the setup guide, moving to another computer, resetting panels, the library folder), **Phone remote** (addresses and PIN), **Screens** (screen setup, full-screen video, the clicker), **Default layouts**, **Forever slides**, **Appearance** (also **Edit themes…**) and **Sound**. Below them are **API keys** and **Slack**, then **Updates**, **Components** and **Performance**. It reopens on the page you used last. Close it with **Done**, **✕** or Esc.

**API keys** lists every key the app can use in one place: Planning Center (application ID + secret), Pixabay and Anthropic, each with what it's for and a link to get one. A green dot means it's saved; **Replace** or **Remove** it any time. Keys are stored encrypted in the Mac's keychain, never in the playlist file. Canva connects by signing in from **Import → Canva…**.

### Taking a performance baseline

Open Settings → Performance. Let the readings settle for 30 seconds. Click **Run benchmark**, keep the tab open for a minute, then **Save baseline**. Run again to compare average CPU, GPU process CPU, memory, app response, peaks and operator video drops. Repeat with the same video, audience and stage screens, then with tracking on. Keep resolution and frame rate fixed across builds. Use Activity Monitor → Window → GPU History on Mac for actual GPU load. Check the real displays separately for stutter.

## Sound

**Settings → Sound** chooses where audio goes: **Screens** (the output windows, usually the sound board), **Booth preview** (the operator window, e.g. headphones) and **Input** (the microphone or audio interface used for recording and streaming). **Test** plays a short chime on that device. If the lists only say "Default", click **Show device names** and allow microphone access once. YouTube in the Media player always plays through the Mac's default output.

**Sound delay** (Settings → Sound) lines up sound with a late picture. AirPlay usually delays the picture 1–2 seconds, and some projectors and switchers add a little; hold the sound back by the same amount (0–3000 ms). Play a clip with someone talking, slide until the lips match; it changes right away without the screens blinking. It applies to videos and audio on the screens; YouTube can't be delayed.

If the screen that should play a video's sound isn't showing (screens off, or its display isn't connected), the main window plays the sound instead, through the Booth preview device, so you never lose audio while testing or before the projector is on.

**A few lines at a time:** each audience screen's **Words** setting in the Outputs panel shows a long slide **3**, **2** or **1** line at a time instead of the **Whole slide**. Next shows the next lines before moving to the next slide (Previous goes back through them), and the Live panel says which part is showing. The stage screen and screens left on Whole slide always show the whole slide, so the band still sees everything. Auto-advance and Follow the singer move whole slides.

## Watching your outputs

The **Outputs** panel (in the former Live position) shows every output live: each audience screen, lower third, NDI feed and the stage display, exactly as they look right now, with a green dot when it's on screen. Switch each output on or off under its picture. Open **Screens** to assign displays, roles, backgrounds, line counts and separate layouts for songs, pictures and Bible slides. Choose Edit in a layout menu to design it, then save in the designer and again in Screens.

**Screen profiles** remember the current destinations, enabled switches and layout assignments on this computer. Name the setup, choose Add profile and Save. To switch, choose a profile, Load, review missing displays, then Save. Profiles share layout designs. Cancel discards pending setup changes.

The former Live and Outputs panels are now one Outputs panel. Configured audience and stage previews appear together with the screen setup, clear controls and playback controls. With no configured outputs, a local slide preview and Set up screens button remain available. Offscreen previews suspend automatically. Timed video players stay mounted to keep playback in sync. Previews stack vertically by default. The column switch remembers your choice. Layouts groups saved designs under color-coded headings with counts. The existing panel placement is retained.

## Screen layouts (stage, confidence and audience screens)

**Layouts** in the toolbar, **View → Screen Layouts… (⇧⌘L)**, or **Layouts…** in the Outputs panel opens the designer. A layout is a screen of boxes you place anywhere: **Current slide** and **Next slide** (as the picture the audience sees, or just the words, which shrink to fit), **Preaching notes** (the live slide's notes), **Media team notes** (never drawn on an audience screen), **Section name** (Verse 1 · song title), any **Timer**, the **Clock** (12 or 24 hour), the **Stage message** (optionally only while there's one), **Video time** (what's playing and time left), your own **Text** (with \`{clock}\` and \`{timer:Name}\` filled in live), a **Picture** such as a logo, and colored **Panels** to sit behind other boxes. Drag boxes to move them, drag the corner to resize, or type exact positions; arrow keys nudge (Shift for bigger steps) and Delete removes. Each box has its own font, size, color, alignment, caption (like "NEXT") and optional background with rounded corners. The preview shows what's live right now (sample words when nothing is). **Layouts** on the left are grouped by where they go (Stage, Audience, Bible, Preaching). Any layout with **Preaching notes** or **Media team notes** is listed under **Stage** and isn't offered for audience screens. Below them are the boxes of the one you're editing. Above the preview, **+ Add box** lists everything you can add, **Shown on** picks the screens (and phones) that use this layout, and **Used for** says whether it's for songs and slides, Bible verses, sermon points or stage screens during the preaching; ⋯ duplicates or deletes the layout. The selected box's settings are on the right.

**Saving:** changes stay in the designer until you press **Save** (⌘S); the header says **Unsaved changes** until then, and the screens don't change while you edit, so a half-made layout never shows during a service. **Undo changes** goes back to the last save, and closing with unsaved changes asks whether to save. Deleting a layout or box asks first.

These layouts come ready to change: **Stage: Preaching**, **Stage: lyrics**, **Stage: announcement**, **Audience: Full Slide** (the slide with a timer in the corner), **Audience: lyrics** and **Audience: Bible, two languages side by side**. A computer that already has StageWay keeps its own layouts. More are under **+ New**, like **Stage: lyrics and chords** for the band. A **Song key** box shows the key, and **Chords over the words** on a words box adds the chords; both show on stage screens only. Make new ones blank, from a starter, or as a copy.

**Choosing where a layout goes:** pick screens in **Shown on** in the designer (then Save), or pick it in **Settings → Default layouts** or in **Screens**. Outputs without one stay as they were: audience screens show just the slides, stage screens the standard stage view. Pick **Phones and tablets** in Shown on to show a layout on devices opening the stage page; otherwise they get the standard stage page. Saved changes show on the screens right away.

**Videos fill the screen** (Settings → Screens, on by default): while a video or YouTube clip is the live slide, screens that use a layout (lyrics and next, stage notes, countdown…) show just the slide, full screen, and go back to their layout on the next slide. Background loops don't count. Turn it off to keep layouts showing during videos.


**Default layouts.** **Settings → Default layouts** has one page for the layout each kind of content uses: **Songs**, **Announcements**, **Pictures and videos**, **Bible verses** and **Preaching**, on the stage screens and on the audience screens, each with a small picture of how it looks. StageWay switches by itself as you go through the service. A change goes to every screen of that kind and to screens you add later (a lower third keeps its own look). To give one screen its own layouts, use the menus in **Screens**. **Use StageWay's defaults** goes back to the ones a new StageWay starts with, using your own version of a layout when you have one. A new StageWay starts with: **Stage: lyrics** for songs and verses, **Stage: announcement** for announcements and pictures, **Stage: Preaching**, **Audience: lyrics** and **Audience: Bible, two languages side by side**. These last two show the words in the layout's own font; a slide with its own picture, shapes or background, or a verse in one language, shows as it was designed.

**Start fresh with layouts.** At the bottom of **Settings → Default layouts**, **Remove All Layouts…** removes every layout and keeps only the ones that come with StageWay, on every screen (a lower third keeps its own look). It asks first, and the screens change right away, so don't do it during a service. A macro that used a removed layout leaves the screens as they are until you pick another. The removed layouts are listed there with their date, up to the last five times: **Put Back…** brings them back to the screens and macros that used them.

**Macros.** **Macros** in the toolbar (or **View → Macros…**) sets layouts by section. Click **+ New macro**, pick a header such as **Preaching**, then a stage layout, an audience layout, or both. When a slide in that section goes live, StageWay switches the screens; when you move on, they go back to your default layouts, or to the next section's macro. You can also right-click a header and choose **Add Macro…**. Macros go by the header's name, so they work in every playlist with that header.

**Macros on another computer.** In the Macros window, **Export…** saves all your macros, and the layouts they use, to a **.stagecue** file. On the other computer, open Macros and click **Bring in…**. Each macro uses the layout that's already there (the same one, or one with the same name), and a layout that's missing is added. A macro for a header that already has one there replaces it only if you tick it. No restart is needed. To pick single macros, or send them with other things, use **File → Transfer to Another Computer…**. Both computers need this version of StageWay or newer.

- **Run it:** when its first slide goes live, or as soon as you click the item. On a click, the screens change even while the last song is still live.
- **When I move on to another section:** go back to the default layouts, or keep these until another macro runs.
- An audience layout covers everything in the section, Bible verses and preaching themes too. To keep those as they are, leave the audience on **Leave as it is**. Lower thirds, phones and tablets aren't changed, and layouts with private notes aren't offered for the audience.
- A layout you pick by hand in the **Layout** menu under a preview wins over a macro, until you switch it back.
- Headers with a macro show a small lightning mark (**Macro on** while it's in use), and the preview says which macro set its layout. **Try it now** shows a macro on the screens until you stop it or close the window. The switch next to a macro turns it off without deleting it.

**What counts as an announcement.** An item with "announcement" or "anuncio" in its name, or under a header with it, like **1 Pre Announcements**. Songs, Bible passages and the sermon don't. To change it for an item, right-click it and tick or untick **Show as an Announcement**. With no Announcements layout picked, they show like other slides.

**Bible, picture and sermon slides have their own layout.** Each output has layout menus for **Songs**, **Announcements**, **Pictures**, **Bible** and **Preaching**. A picture or video slide with no words (an announcement flyer, an imported PowerPoint slide) shows **Full screen (just the slide)** by default, whatever the songs layout is. A video slide counts as a picture slide even when it has words under the video (like a welcome loop), because the video plays full screen over them; if you turn off full-screen video in Settings, those words show and the slide uses the songs layout. A playing video takes over only audience screens; a stage screen keeps its layout (notes, next, clock) with the video in its live picture, showing it just as the audience sees it (without the covered words). Changing the songs layout never changes how Bible verses look; with no Bible layout picked, verses show as normal Bible slides (or the standard stage view on a stage screen).

**Preaching layouts.** The **Preaching** layout is used only for the sermon's title and points (the slides made from the sermon); Bible passages, pictures and songs keep their own layouts. Pick one of the ready-made looks (bold with a gold bar, centered with a thin line, or light background) in each audience screen's **Preaching** menu, or for every audience screen at once in Preaching → **Settings** → **Title and points on the screens**. To make your own, open **Layouts**, start from one of them, and set **Used for → Sermon titles and points only**; a **Section name** box with **Just the section name** shows "Point 1", "Prayer 1"… above the words (it stays empty on the title slide). Points are numbered by kind, so the second point is Point 2 even with notes or passages between them.

**Stage screens during the preaching.** While the sermon is live, a stage screen shows the preacher's notes, the current and next slide, the clock and the sermon timer (a new StageWay shows the media team's notes there too). To choose another layout with both kinds of notes, open **Screens** and pick **Preaching: preacher and media team notes** in that stage screen's **Preaching** menu, or start from it in **Layouts → + New** and choose the screen in **Shown on**. Each stage screen has its own choice, so the preacher and the media team can see different layouts. To use a layout of your own, set **Used for → Stage screens during the preaching**. Audience screens can't be given one of these layouts.

**Verse names on the stage.** In these preaching layouts, **CURRENT** and **NEXT** show a Bible verse as its name in big letters, like **John 14:6**, because the slide itself is too small to read there. Points, images and other slides look the same as before, and the audience still sees the verse. To change it, open **Layouts**, click the Current or Next box and choose **Bible verses show as → Verse name** or **The slide**. Each box has its own choice. Other layouts have it too and show the slide until you change it.

**Which media team notes show.** The box shows the notes of the card that's on screen: a point's notes stay up through its verses and pictures, and a note for images shows while those images are up. Changing to the next card changes the notes.

**Bible setup:** for a Bible screen, choose **+ Add box → Verse in two languages** in the layout editor (or pick a ready-made Bible layout straight from an output's Layout menu). **Bible setup** on the right chooses side by side or top and bottom, which language goes first, the reference as a header at the top, at the bottom or hidden (with or without translation names), a line between the languages and the space around the edges, plus the font, size, colour, bold and alignment of each language and the reference.

**Bible in two languages:** in Layouts…, click **New layout…** and pick **Audience: Bible, two languages side by side** (or top and bottom). Pick the audience screen in **Shown on**, or choose the layout in that output's Layout menu. It's only used for two-language Bible slides; songs and everything else still fill the screen as normal. To build your own, use the **First language**, **Second language** and **Bible reference** boxes, or set any "Just the words" box's **Which words**. The **Where** buttons (Left half, Right half, Bottom strip…) place a box in one click.
## Phone remote and stage display on other devices

Click **Phone** in the top bar and point your phone's camera at the code (the phone must be on the same Wi-Fi). It opens the remote already signed in; no PIN to type. You can also open the address shown there and enter the PIN.

- **Phone remote:** Prev and Next stay at the bottom, and what's live and what's next stay in view, with the clock and any running timer above. For the live song there are **section buttons** (V1, PC, CH, V2, BR…). **Clear all** clears the screens.
  - **Slides:** tap any slide to show it. Pictures and videos show a small picture of themselves. The list follows what's live; scroll away and **Find live** brings you back. **Go to…** jumps to a song or section in the list without showing anything.
  - **Verse:** see "Find a verse from the phone" below.
  - **Notes:** the live slide's notes and the media team's. **A−** and **A+** change the size.
  - **Tools:** a **message to the stage** (type one or tap Wrap up, 5 minutes, Slow down…; Clear takes it down), timers, Clear words, Clear media, Clear background and the logo.
  - **Camera** (when a PTZ camera is connected): **Track** follows whoever is in the middle of the shot, **Stop**, and the camera's presets.
  - While music, a video or YouTube plays, **Fade out** sits beside Clear all on every page. Press it again (**Keep playing**) to bring the sound back. **Tools** has a volume slider for each thing that's playing.
  - While a video plays, the time left and **Pause** show under what's live.
- **It fits the phone you hold.** Upright, one page shows at a time. On its side, what's live is on the left and the pages are on the right. A folding phone like the iPhone Duo works closed, open, upright, on its side or with two windows side by side; when it's open, the notes and a preview of the screens show too (**Tools → Hide the preview** turns the preview off). You can open or close it in the middle of a service: the page you were on and anything you were typing stay.
- **If the phone loses the connection,** it says so and reconnects by itself, also after it was locked. Buttons pressed while it's disconnected do nothing, so nothing jumps later.

**Find a verse from the phone.** Tap **Verse** and type a reference (John 3:16, jn 3 16-18, Salmo 23) or words from the verse. **Show now** puts it on the screens without adding it to the playlist. **Show** beside a verse starts from that one. Next goes through the verses, and after the last one it returns to the slide that was up before; **↩ Back** returns right away. **Add to playlist** adds it without showing it. It uses your default Bibles: the ones picked in the Bible window, or the sermon's while Preaching is open. The two menus change the Bible or the second language, for that phone only, until its page is closed or reloaded. They list the Bibles imported on this computer.

- **Section buttons** come from the section names already on a song's slides (Verse 1 → V1, Chorus/Coro → CH, Pre-Chorus → PC, Bridge/Puente → BR, Tag, Intro, Outro…), so there's nothing to set up per song. A button goes to the next time that section comes up after the current slide, or back to the first one. The same buttons sit under Prev/Next in the Live panel.
- **Stage display:** open \`http://<address>:4316/stage\` on any tablet or browser. It's read-only and needs no PIN.
- **New PIN** (in the Phone window) signs out every phone.

**Screens on/off:** open Outputs and use its show/hide control, or press ⌘1. The duplicate round top-bar light has been removed.

## Media Player (YouTube)

The pre-service check flags YouTube videos used in the playlist. Prepare licensed local copies before going offline. The operator sees an offline notice when the computer reports a lost connection.

The **Media Player** sits at the bottom left, under its own divider, with a play mark in its title and a darker background so it never looks like part of the playlist.
- **Paste a YouTube link** and it plays right away, with no setup.
- **To search YouTube by name**, type what you're looking for and press **Go**. No key is needed.
- Videos load paused. Press play on the picture to preview it here. A preview plays through this computer's sound, so if that goes to the sound board, the church hears it.
- **Pick where it goes, then press Play.** Nothing goes out until you press the big button:
  - **Audience** and **Both** add it to the playlist and put it live, with the Live panel's transport, Fade out and end action.
  - **Stage** plays it on the stage screen only, and the audience keeps its current slide.
  - **Sound only** keeps the video playing here in the Media player while your slides stay on the screens. The church only hears it. It goes on while you change slides, use Preaching or close the panel. **Stop the sound** ends it, and **Move it to** puts the picture on the screens from the same place. It uses this computer's sound output.
- **Add to playlist for later** adds the video without playing it.
- **Recent** keeps the last nine videos. Opening another one while Sound only is playing asks first.
- If a video can't play (its owner blocks it, it was removed, or there's no internet), the Media player says why as soon as YouTube reports it. A video that fails on the screens shows a message too.
- **Open in Browser**, next to that message, opens the video on YouTube's own site in the Browser. Videos blocked in other apps usually play there. YouTube may show ads.
- **Clear player** empties the Media player: the video in it, the search and Recent. The playlist and the screens stay as they are.
- **Remove … from playlist** takes out the YouTube videos added as their own items, after asking. A video inside a sermon or an announcement stays, and so does one that's on the screens. **Undo** (⌘Z) brings them back. The Media bin keeps its copies.
- The stage screen shows what's playing and the time remaining. It does the same for audio files.

Videos stream from YouTube, so the Mac needs internet, and YouTube may show ads. Videos whose owners turned off embedding won't play. Showing videos to a congregation may need a licence, such as CCLI/CVLI.

### What's still playing

While a video or sound is playing, a red-edged bar along the bottom of StageWay shows its name, the time left, and **Pause** and **Stop**. It's there in Preaching too, so nothing is left on by mistake. It also appears for Sound only, a preview in the Media player, a browser that's covering your slides, and a browser that's off the screens but still making sound. **Clear** (F1) stops Sound only as well.

**Volume and Fade out.** Music, videos and YouTube each have their own fader in that bar. It changes only that sound, not the browser or anything else. **Fade out** lowers the sound smoothly, then stops it; a video leaves the screens when the fade ends. While it fades, the button says **Keep playing** and brings the sound back. Fades take 3 seconds; right-click **Fade out** to choose 2, 3, 5 or 10. The same fader and button are in the Media player, in the Live panel and, for a sound in a sermon, above **Clear the screen** in Preaching. Each new video or song on the screens starts at full volume; the Media player keeps its own volume for Sound only. A page in the Browser has no fader here: use the page's own volume.

### Searching YouTube

Type what you're looking for in the Media player and press **Go**. YouTube's own search page opens in a window; click a video there and the window closes and the video is cued in the Media player, ready to play. Close the window to cancel. Pasted links still work as before.

## New playlists and templates

**New** (in the toolbar, and **+ New** above your playlists) offers an **Empty Playlist**, one made **From Planning Center…**, or one **From a Template**. The built-in **Sunday Service** template has the usual sections (Pre-Service, Praise & Worship, Intermission, Preaching, Altar, Post-Service) and the **1 Pre Announcements** and **POST Announcements** items, which fill from their library folders when you press Sync. **Save This Playlist as a Template…** keeps any playlist's shape to start from next time (without its Planning Center link); templates live in \`StageWay Library/Templates\`.

## Announcements from the library (Planning Center)

Make a library folder named like a Planning Center item, for example **1 Pre Announcements** or **POST Announcements**, and put the announcements in it: drop pictures or videos onto the folder (or click **+ Add pictures or videos**), or drag saved items in. When you import that plan, the matching item comes in already filled with the folder's entries as its slides, in name order (start names with 1, 2, 3 to set the order). A plan header named like a folder gets the folder's entries as items under it. Names match regardless of capitals and extra spaces. Changes to the folder show up the next time you import the plan.

**Opening a folder on the computer:** right-click a library folder → **Open in Finder** (**Open in File Explorer** on Windows). A folder that follows Google Drive opens its Drive folder; a folder of pictures and videos opens where StageWay keeps them. Songs aren't separate documents, so Songs opens the place where StageWay stores every entry; don't edit the files there.

**Changing a title:** right-click a song (or anything in the library) → **Edit Title**. Playlists that already have it keep the title they had. Planning Center services and ProPresenter imports still find the song by its old title.

**Deleting several at once:** click **Select multiple** above a folder's items (or right-click a folder or an item → **Select Multiple**), click the ones you want (Shift-click for a row of them) or **Select all**, then **Delete**. StageWay asks first and says how many. In Songs, **Select all** only takes what the search shows. Folders that follow Google Drive are left alone: delete those files in Drive.

**Recently deleted**, under the library folders, lists everything deleted from the library, with **Bring back** for one item or everything deleted together. Nothing is removed from there by itself. Playlists always keep their own copy of what you delete.

**Seeing a folder:** with the Library open, the middle of the window shows the chosen folder's items as cards with a picture of their first slide. Click one to look at its slides, double-click (or +) to add it to the playlist, or **Add all to playlist**. Dropping pictures or videos in the middle asks whether they go into that library folder or the playlist.

**Sync:** the **Sync** button on the playlist (in the Planning Center bar, or a Library folders bar when the playlist isn't linked to a plan) pulls new files from Google Drive, then the plan's changes, then adds anything new in a matching library folder to the end of its item. It only adds: slides you added or edited by hand stay, and nothing is removed.

New libraries start with **1 Pre Announcements**, **Announcements** and **POST Announcements** folders, and the Welcome guide has an **Announcements** step to connect them to Google Drive. **Announcements** is built in: it can't be deleted, but you can rename it (right-click → **Rename**) to match the Planning Center item it should fill, and it stays built in and in every playlist under the new name.

**In every Planning Center playlist:** right-click a library folder → **Add to Every Planning Center Playlist** (Announcements starts with this on; a **PC** tag shows next to the folder). Each plan you import, or Sync, gets an item named like the folder at the end of the playlist, filled with the folder's slides, even when the plan doesn't list it. If the plan already has an item with that name, that item is filled instead. For a last-minute announcement, drag a picture or video onto that playlist item: it's added to this playlist only, not to the library folder or Google Drive. Turning the option off leaves the item in playlists that already have it.

**Following a Google Drive folder:** open **Settings → Google Drive** (or right-click a library folder → **Connect to Google Drive…**). StageWay gets the files through Google's free Google Drive for desktop app, so the page first checks this computer: **Download** the app if it isn't installed, then **Open Google Drive** and sign in with the account that can see the folder. Each step ticks itself off. Then press **Connect…** next to a library folder, or **+ Connect another library folder**, choose its Drive folder, and tick **Add to every Planning Center service** if it belongs in every plan. For Dropbox, iCloud or any other folder, press **My folder isn't in Google Drive** (shown until Google Drive is ready) and choose it the same way. The library folder then mirrors it exactly: files added to Drive show up on their own, removed ones go away, and anything else in the library folder is replaced. It starts in name order. Drag the pictures into the order you want (in the middle of the window or in the list on the left) and that order stays when Drive updates; new files go at the end. Playlists made after that, and **Add all to playlist**, use the same order. Right-click a picture → **Put Folder in Name Order** goes back. Nothing changes in Google Drive. Playlists are different: a playlist keeps its own order, which you change by dragging its slides, and Sync only adds new files to a playlist item, so slides you add or change there stay. **Update now** on the Google Drive page, or right-click → **Update from Google Drive Now**, checks right away. If Drive is closed, signed out or can't be read, StageWay keeps the slides it has and marks the folder with **!** in the Library and in Settings; **Change…** on the Google Drive page also has **Disconnect**. In Google Drive's settings, set that folder to **Available offline** so the files are on the Mac before Sunday. A linked folder named like a Planning Center item fills that item on import, as above.

## Forever slides (always in every service)

**Settings → Forever slides** holds the slides that belong in every service: a welcome video, the offering slide. Each box has the name of a header or item, like **Announcements, Anuncios** or **Offering, Ofrenda** (separate names with commas; capitals, accents and plurals don't matter, and **1 Pre Announcements** counts as Announcements). Whatever is in the box is always there, in every service you open, make or import from Planning Center. Each one has a purple **∞ Forever** tag.

**Where they go:** inside the announcements item, as cards before its own slides. If a header has the name, they go in the first item with pictures or videos under it. A header with nothing to put them in, like an empty Offering section, gets an item for them. Songs, Bible passages and the sermon never get them. The page says where they go in the open service.

**+ Add a forever slide…** takes pictures and videos, or an item from the open service. You can also drop files on the box, or right-click a slide or an item and choose **Make It a Forever Slide**. Videos loop; untick **Loop** to play one once. With **Auto-advance** on, a video plays to its end before the next slide. **Replace…** puts something else in its place, and services that have the old one get the new one when you open them. **Remove…** takes it out of them the same way. **+ Add another box** makes one for any other header or item.

Drag a forever card to any place in the item and it stays there, also when Google Drive or Planning Center syncs.

**Just this Sunday:** delete a forever card from a service and it stays out of that service only. To bring it back, right-click the item or its header and choose **Put Back Its Forever Slides**. The item on the screens is never changed until you move off it.

StageWay comes with two looping welcome videos in English and Spanish already set for announcements. Remove or replace them like any other. Forever slides are kept in \`StageWay Library/Forever Slides\`, so they move with your full library to another computer.

## PowerPoint

**Import → PowerPoint…** (or drag a .pptx onto the window). Each slide comes in as a picture, so it looks exactly as designed, when Keynote (free on the App Store) or PowerPoint is on the Mac; the first time, macOS asks to let StageWay use it. Without either, the slides come in as their words. Speaker notes go to each slide's notes (shown on the stage screen) and hidden slides are skipped. Choose **Add to the playlist**, **Add as slides inside** an existing item, **Save to the Library (Presentations)**, or both.

## Removing slides and items

Slides and playlist items have no × buttons anymore, so nothing disappears by accident. Right-click → **Delete Slide…** or **Remove from Playlist…**, or click it and press Delete; StageWay asks first. ⌘-click or ⇧-click several playlist items to remove them together (they're only taken out of this playlist; the library and your files keep them).

## Adding to an existing item

Pictures, videos, YouTube links, cameras, and Bible passages can go in as their own playlist item, or as slides **inside** an item you already have (one Announcements item with every announcement as a slide, instead of many items). StageWay asks when you add them; in the Bible page it's the **Add as** menu under the queue.

## Bible page

**Bible** opens a window over the operator view (the toolbar stays visible above it); **✕** in its top-right corner or **Esc** closes it, and a click on the dimmed area around it doesn't, so a passage you're building isn't lost. In it: type a reference (Juan 3:16, ps 23), words from a verse ("love is patient") for every verse that has them, or describe it and ask the AI; **Browse** picks book, chapter and verses. The middle shows the passage as slides: **Add to playlist** adds just that one (no queue needed), and **Show now** adds it and puts it live. **+ Queue** (or the + beside a verse) collects several passages on the right; reorder them, then add them all. Where they go is the **Add as** menu under the queue (it's remembered): by default **slides together in one Scripture item** in the selected item's section, so each verse you add joins the same item instead of becoming its own; or one item each, one new item with all of them, or slides inside an existing item. **Another version, after it's added:** click a Bible slide in the playlist and the Slide panel shows its passage with a button for every Bible on this Mac. Click one (or pick a second language, or None) and that passage changes in place, notes kept; if it's on screen, the screens change right away. To put passages exactly where you want, **copy** them: **Copy** beside a looked-up passage, or tick passages in the queue and click **Copy** (no ticks copies the whole queue). Close the Bible, click a slide in any playlist item and press **⌘V** (they go right after that slide), or right-click a slide → **Paste … After**, or right-click an item → **Paste … Here** (at its end).

## Media bin
 Drag the line above the Media area to make it taller or shorter; it never gets so short that its tabs, buttons or a row of pictures are cut off (double-click the line to go back to that size).
The Media panel has two lists. **Media bin** holds every picture, video, audio file, YouTube link, camera and photo you add, and it's the same in every playlist, so a background loop or a countdown video added once is there next Sunday too. **This playlist** shows just what the open playlist uses. Using something from the bin (click to play or, for one of your backgrounds, to put it behind the slides, ⟲ to loop any video as a background, + to add as an item) brings it into the playlist automatically. Drop files on the bin or click **+ Media** to add them. **Drag** a picture or video from the bin (or from Finder) onto a playlist item, or onto the open item's slides, to add it there as a slide (the item lights up where it will go; a song or Bible item gets the pictures as a new item after it); right-click → **Remove from Media Bin…** takes one out (playlists that use it keep it, and the file isn't deleted).

## Live video, NDI and streaming

**iPhone screen on the screens:** Media → **+ Live Video** → **iPhone screen / Mac window**, then pick the window that shows the phone. With a cable (free, no delay): plug the iPhone in, open QuickTime Player → File → New Movie Recording, choose the iPhone from the arrow next to the record button (don't record), and pick the QuickTime window. Wirelessly: a mirroring app with a window, such as AirServer or Reflector. macOS's own AirPlay Receiver is full-screen only, so it can't be used. The first time, macOS asks to let StageWay record the screen (System Settings → Privacy & Security → Screen & System Audio Recording); turn it on and reopen StageWay. If the window closes, the screens wait and pick it up again when it's back.

**Live video (cameras, capture cards, iPhone):** click **+ Live Video** in the Media bin and pick a device. With **Continuity Camera**, an iPhone shows up here when it's near the Mac on the same Apple Account, with Wi-Fi and Bluetooth on. Mount it in landscape. Android phones work through a webcam app such as Camo or DroidCam. Once added, you can use a live input:
- as the background (click it);
- as a slide's media;
- behind a lower third (Screens → lower-third output → *Behind: 📷 camera*), which gives the camera-plus-lyrics look for screens or the stream.

**A phone camera app, over NDI or its IP address:** click **+ Live Video** → **Camera app (NDI or IP)**. The phone and this computer must be on the same network.
- **NDI:** apps that send NDI over Wi-Fi (Camera for OBS Studio, NDI HX Camera and similar) appear in the list by name; pick one and click **Add to Media**. This needs NDI on this computer (Settings → Components). It's found by name, so a new IP address doesn't matter. In the phone app, NDI has to be on (Camera for OBS Studio: Settings → Output), and iPhone's Settings → Privacy & Security → Local Network has to allow the app. If the phone isn't in the list, type its IP address (like 192.168.1.187) and click **Connect**: StageWay asks that address for its NDI camera. The address ending in :8888 in Camera for OBS Studio is its remote control page, not its picture.
- **IP address:** for apps that show an address (DroidCam, IP Webcam and similar), type it and click **Connect**. StageWay looks for an NDI camera there, then tries the usual video links: DroidCam's (port 4747), IP Webcam's (port 8080), then a network camera's RTSP stream (port 554). If none gives a picture, type the whole link, starting with http:// or rtsp://. Links with a password aren't accepted, because the address is saved in the playlist.
- From the **Camera** panel: pick the phone under **Set up** and click **See its picture / put it on the screens…**, which opens this window with it chosen. **Connect** there is only for cameras StageWay can move.
- After **Add to Media**, click the camera in Media → **This playlist** to put it on the screens.
- It's picture only, up to 1080p at 30 fps. If the camera drops out, the screens hold its last picture for about 5 seconds, then show a message, and pick it up again when it's back. Apps that only send to a streaming address (RTMP or SRT) don't work here; use NDI.
- **OBS's own picture:** click **Start Virtual Camera** in OBS, then pick **OBS Virtual Camera** under **Camera or capture card**.

**NDI:** in Screens, use **+ NDI output** to send full slides or a lower third (transparent, black, green or over a camera) as an NDI source on the network at 1920×1080, 30 fps. The NDI library downloads the NDI SDK and compiles once on your Mac:

\`\`\`bash
xcode-select --install     # one time: Apple's command-line build tools
npm run setup:ndi
\`\`\`

The Screens window shows whether NDI is installed, plus each source's status and number of receivers.

**Streaming is done by OBS.** StageWay doesn't stream or record by itself any more: OBS Studio does (several cameras, an audio mixer, automatic reconnect), and StageWay runs it from the **OBS** panel. The OBS button in the toolbar shows ● LIVE or ● REC with the time while OBS streams or records.

**Run OBS from StageWay.** Open the **OBS** panel. In OBS, turn on Tools → WebSocket Server Settings → **Enable WebSocket server**, then enter its address (127.0.0.1 if OBS is on this Mac, or the other computer's address), port and password in StageWay and click **Connect** (the password is kept in the keychain; StageWay keeps reconnecting if OBS closes or opens later).

**Once connected:**
- **Start streaming** / **Stop streaming** and **Start recording** / **Stop recording** run OBS's own stream and recording (with OBS's stream key and quality settings), with the time live, the bitrate and dropped frames; if the upload can't keep up, it says so.
- **Preview:** exactly what OBS is sending out (its program scene), with a red border and LIVE/REC badge while it runs. **Smooth** (the default) shows small, lower-quality pictures up to about 15 a second, so movement looks fluid; **Sharp** shows clearer pictures about 4 a second. The corner shows the rate you're getting (lower if OBS is busy or on another computer over a slow network). Nothing is fetched while the panel or StageWay is hidden; **Hide** turns it off.
- **Scenes:** every OBS scene as a button; click to switch.
- **Switch scenes with the service:** choose a scene for each section (Worship → "Band wide", Preaching → "Pastor cam"…). When the first slide of a section goes live, OBS switches to its scene. Sections are matched by name, so it works every week.
**StageWay in OBS** (in the OBS panel): StageWay's slides go into OBS as three separate browser sources, each showing only its kind of slide over a transparent background and nothing the rest of the time: **Lyrics & words** (songs and sermon points: lower third, lower third text only, or full screen), **Scripture** (lower third with the reference, a side panel, or full screen) and **Pictures & video** (full screen, or small in the top right corner). Lyrics and scripture words have a soft shadow and dark edge, so they stay readable over a bright camera shot. Pick a look and tick the OBS scenes each one goes in (for example Scripture → Pastor cam, Lyrics → Band wide, Pictures → Slides), then **Add to OBS**: StageWay creates the sources inside OBS at 1920×1080. Changing a look later updates OBS straight away; **Update OBS** adds a feed to newly ticked scenes. It never removes anything from OBS. **Copy address** gives the same feed for vMix or any app with a browser source. When OBS runs on another computer, StageWay uses this Mac's network address (that works in the built app, not \`stageway dev\`). For a plain NDI picture instead, add an NDI output in Screens.


## Browser playlist editor (any computer)

\`resources/web/editor.html\` is a single page that edits \`.presenter\` playlists from any computer. Open it in **Chrome or Edge**. Safari and Firefox can't open folders yet. With your playlists in iCloud Drive or Google Drive, click **Open…** and pick a \`.presenter\` folder. You can then:
- reorder items, and add songs or headers;
- paste or edit lyrics (\`[Chorus]\` labels and blank lines between slides);
- turn on all caps, set the size and auto-advance;
- add media files, which are copied into the package;
- **Save** (⌘S), or create a **New Playlist…** in any folder.

When you get to the Mac, open the same file in StageWay. On the Mac itself, it's also available at \`http://localhost:4316/editor\`.

## Files


**Quitting:** closing StageWay (⌘Q or the window's close button) always asks **Are you sure?** first, because the screens go dark when it closes. With unsaved changes it says so. Installing an update asks too, and lets you install with or without saving. The question always comes to the front, even over a screen output on the same display. Answering **Quit** closes StageWay completely (also from the window's close button), so it doesn't linger in the Dock; if a camera, stream or screen is slow to stop, it closes anyway after a few seconds.
**Save** (⌘S) creates a \`Name.stageway\` package that holds the playlist and copies of all its media. After the first save, changes autosave every couple of seconds.

**Earlier versions:** before a save replaces the playlist, StageWay keeps the old one inside the package (\`versions/\`, at most one every five minutes, the last 30), along with any media those versions use. **File → Restore Earlier Version…** (or ⌘K → "Restore earlier version") lists them by time; picking one brings it back, and the version you had is kept too, so it can be undone the same way.

To prep from another computer, keep your \`.presenter\` files in iCloud Drive or Google Drive.

## Project layout

\`\`\`
src/shared/     data model + playlist logic (used everywhere)
src/main/       Electron main: windows/screens, menu, file save/open, local server
src/preload/    safe bridge between the windows and the main process
src/renderer/   operator UI (React) and the output window renderer
resources/web/  stage display + phone remote pages (served on the local network)
tests/          npm test — playlist logic, file packages, local server
\`\`\`

## Optional Slack messaging
Enable Slack in Settings → Slack and save without connecting to preview the resizable panel. Personal-account mode signs in through the browser, lists channels you belong to, and sends under your own name. No bot or app-level token is necessary. For one-time setup, create a Slack app at https://api.slack.com/apps, enable PKCE in OAuth & Permissions (an irreversible app setting; use a separate app if preserving an existing bot configuration is important), register http://localhost:43782/slack/oauth as a redirect URL, and configure user scopes chat:write, channels:read, channels:history, groups:read, groups:history, users:read. Enter the public Client ID in StageWay and choose Connect Slack account. Approve the requested permissions in the browser, then select a channel and save. Credentials are encrypted locally and refreshed when required; reauthorization may be needed if revoked or expired. Personal mode checks recent top-level channel messages approximately every 3 seconds with the panel open and 5 seconds with it closed (for internal or Marketplace-approved Slack apps; rate limiting may extend this interval), honors Slack's Retry-After cooldown without restarting early when the panel is toggled, does not load incoming thread replies, and supports explicit sends and thread replies. Disconnect account removes local credentials. Use Slack's app management to revoke access completely. On shared Macs, remember other operators can send as the connected account.
Advanced bot mode retains its existing bot token (xoxb-), app token (xapp-), channel ID, Socket Mode (connections:write), bot scopes channels:history, channels:read, groups:history, groups:read, chat:write, users:read, and message.channels/message.groups subscriptions. Invite the bot to the chosen channel yourself. Nothing is sent automatically and Slack does not control live output. Disable Slack to hide the icon and stop new requests, or forget credentials to remove local tokens. Test before use during service.

## Graphite operator appearance
The booth interface uses dark Graphite surfaces, violet editing/selection accents and muted toolbar icon colors for quick recognition. Red live and green next/ready indicators retain their existing meanings. Panel headings (Playlists, Service, Media, Media player, Outputs, Slide, the Library's Folders and the panels opened from the toolbar) are light gray bars with dark text, so each panel is easy to find. Tabs (Playlist / Library, Backgrounds / Media bin / This playlist) are underlined. Playlist icons distinguish known song, scripture, media and text items using existing metadata. Slack retains its notification colors. This is the default operator appearance; it does not change slide designs, audience or stage output colors, or saved themes.

**Playlist section colors:** Right-click a section header → **Header Color** and choose Blue, Violet, Amber, Teal, Plum, Rose, Slate or Default (Graphite). Colors are saved with the playlist, are undoable, and only affect the operator's sidebar. Existing headers keep the default appearance until changed. Planning Center sync preserves colors for matching existing section IDs.

**Library preferences:** Folders show recognizable category icons based on their names. Right-click a folder → **Pin as Favorite** to place it at the top (unpin from the same menu). The folder gallery has **Grid** and **List** views. Favorites and the view choice are saved on this Mac.

**Mac menus.** The compact menu bar above the operator toolbar always shows File, Edit, Present, View and the other Mac menus, in a window and in fullscreen. Choose **Settings → Appearance → In-app menu bar** for **Always visible** (default), **Fullscreen only** or **Disabled**. The Mac's own menu bar at the top of the screen and keyboard shortcuts keep working too, also while the screens are on. While screens are on, **Hide StageWay** (⌘H) minimizes the StageWay window and leaves the screens as they are.

**Settings → Appearance:** Choose Neutral Graphite (default) or Colorful Graphite, and a Violet, Blue, Teal, Amber or Rose selection accent. Changes apply immediately and persist locally. Explicit playlist header colors, Slack notifications and live/next tally colors are preserved. Reset appearance restores the defaults. Presentation output styles are not changed.

**Songs folder:** The built-in Songs folder always opens as a compact searchable list. Search song titles or indexed lyrics within that folder; the other folders retain Grid/List preferences. Bulk Add all and media-import buttons are hidden in this song view to avoid accidental bulk additions. Global library search is unchanged.

**Search and Help** share the Search toolbar button. Use ⌘K for Search or ⌘/ for Help.

**Performance:** The booth skips its periodic clock redraws when no timer, auto-advance countdown or stream needs them. Repeated YouTube lookups are cached briefly in memory; sermon PDF previews render near the visible area and release documents when closed. Follow the Singer cancels stale microphone setup. Streaming drop counts are reported with encoder progress rather than per frame. Media reads stop when the receiving client disconnects. Live quality settings are unchanged.

Creator releases replaced video sources and stops its render loop while paused or exporting (paused edits still redraw). Camera preview decoding is bounded to one in-flight image and stale resources are released. Browser placement batches DOM changes per animation frame, retaining the existing visibility checks. Assistant conversation remains available when switching to Search or Help within the open panel.

**YouTube picker:** When you search, YouTube’s own website opens inside StageWay, including in fullscreen mode. Select a video to return to the Media Player, or use Cancel/Escape. The picker is not sent to the audience or stage screens.

**Following along.** When a sermon slide goes live, the notes on the left move to match: the sermon's outline scrolls to that part, and typed or pasted notes jump to the paragraph with the slide's words (or its Bible reference).

**Presentation clicker.** A clicker's next and back buttons (Page Down / Page Up) move the slides whenever StageWay is in front, even while a text box has the cursor. To use it while another app is in front, turn on Settings → Screens → Presentation clicker → **Works even when another app is in front** (Page Up / Page Down then don't reach other apps).

The **Preaching** toolbar button goes straight to Preaching (click again to leave). **Settings**, at the top of Preaching, opens the section, **Background**, **Add ▾** (sermon notes, plan files, pictures, a ProPresenter file, slides from the notes), translations and how passages and slides look.

**Where sermons are written.** Sermons are written in Web Studio, in StageWay (**Edit preaching** in Preaching, **New blank sermon**, or right-click the sermon header → **Edit preaching**) or in a browser. Nothing in it goes live. The older **Prepare** tab (Sermon Studio) and the My Sermons window are hidden. Sermons saved there are still on this computer and open from Preaching's first screen.

**Start from a file.** **Start from a file** (**Import a file…** on Preaching's first screen, or **Make sermon draft** on a plan file) reads a PDF, Word or text file and splits it into parts: the title, points (numbered lines, headings, bold or bigger text, ALL-CAPS lines, "English • Español" lines), scripture (lines that are references), quotes, pictures ("Pic of…"), media team instructions (lines starting "Media:", "Tech:", "Lights:"…) and notes; page numbers and headers or footers that repeat on every page are dropped, and an answer written as [word] becomes a fill-in-the-blank. A review screen shows each part with its label: click another label to change it (or **Skip**), fix the words, **Join with above** for a line that wrapped, **Split at cursor**, and **+ John 3:16 slides** to add a reference mentioned in a note. The right side shows the outline it will make. Notes that follow a point become its stage notes, so the outline stays short. **Colour-coded notes (PDF):** purple text is for the media team (a purple "… pic" is a picture; "Christmas talk - Star night pic" is a picture to show when that comes up, and the cue is kept for the media team; other purple lines like "START TIMER After Prayer" are media-team notes), black + blue "English • Español" lines are points (the first one is the title), plain blue text is the preacher's own notes, and yellow-highlighted passages go up in both Bible languages while the others use the first language only. Instructions and picture lines are never taken as the title, even without colours. A verse list like "Luke 22:42,44" keeps every verse, and words after a reference ("John 16:33 I have overcome the world.") become a note. When the sermon's slides are made into the Planning Center preaching item that already has the plan's pictures, each picture part gets the picture that fits it (by its words, its cue and the point it's under: "Snake pic" under "Tempted Like Us" gets Tempted.png); pictures nothing asked for stay at the end. **Create draft** makes the outline (or adds it to the end of the one you have), and keeps the file as the full sermon notes (a PDF is copied into StageWay Library/Sermon Notes so it always opens).

**Cards.** Each part of the sermon is a card: a point, scripture, images, a quote and so on, with Spanish below English. A **Preacher note** never becomes a slide; it's attached to the slide before it. Notes on a card show only on the stage screen. Text written as \`__word__\` is a blank: hidden on screen until you click the slide again, a line to fill in on the handout, and the answer in the preacher's notes.

**Media team notes.** Lights, a video cue or a mic: add one to any card, or a card of its own. **Media cues** in Preaching Mode (or View → Media Team Cues…) lists every one in the service in order, marks what's on screen and what's next, and prints or saves a PDF cue sheet for the team. In a sermon, each note is a teal strip of its own after its part (or a small card or full slide: see **Media team slides**). For images, it comes just before them; as a card or full slide, it's over a faded copy of the first one. A **Media** line of its own stays right where you put it in the outline, such as between the opening image and the title. **Goes with** puts it with another card instead. Only operators see it: the arrow keys pass over it, and clicking it leaves the screens as they are. They also show in the Inspector and in the preacher's notes PDF and Word file, and on stage screens whose layout has a **Media team notes** box; never on an audience screen or the handout.

**Slides.** **Save sermon** puts the sermon into the service as one presentation in the sermon section, in order. Scripture comes in as a reference, and Preaching looks the verses up on its own in the translations you picked (never the slide on screen); if a reference can't be found or there's no internet, it says which, and **Prepare Bible slides** tries again. Slides you added by hand stay. Notes for one slide can also be edited in Preaching (right-click a slide).

**Settings.** In Preaching, **Settings** has **Bible slides**: translation, second language, one above the other or side by side, and the look. **Sermon timer**: a countdown or elapsed timer just for the sermon (start, pause, reset); it keeps running when you go back to the playlist. The timer is also at the top of Preaching: click it to start, pause or reset it, add or take away 1 or 5 minutes, set a new length, or choose **Use a saved timer…** to copy one of your own from Timers, even while it runs. The time already used still counts. **Stage screen**: while the sermon's slides are live, the stage screen switches to the preacher's layout (notes, current and next slide, clock, sermon timer) and goes back after; **Change how the stage screen looks…** opens it in the layout designer.

**Images.** An **Images** card holds as many pictures as you like. Each becomes its own slide, in order, after the part above it. Images never print on the handout or the preacher's notes.

**Export.** Exporting is in Web Studio. **Export preaching** (also in the **Edit preaching** window) saves the **StageWay sermon file** (.swsermon: the outline, notes and pictures, up to 100 MB; slides added by hand in Preaching stay in the service). **Preview & print** has the **Handout** and the preacher's **Notes**, to print or save as a PDF, and **Save as Excel** for the handout. To put a file on the Planning Center plan, attach it there.

**Opening a sermon file.** Double-click a .swsermon file in Finder (or drag it onto StageWay) and it goes straight into the service's Preaching section. If Preaching already has a sermon, StageWay asks before replacing it, and never adds a second copy; slides you added by hand stay. A picture from the plan's files that's already in the sermon isn't added again. A sermon timer that's already running is left alone.

### Recovering the operator window

If the main window disappears, use View → Recover Operator Window (Cmd/Ctrl+Shift+F12). This leaves fullscreen if needed and shows the existing operator window without deliberately closing the presentation outputs. After fullscreen or monitor changes, StageWay checks that the title bar is reachable and can move the operator window to a free display. If every monitor is occupied, free one first. If the renderer has stopped responding, the existing renderer recovery mechanism is still used.

### Learning Center

**Learn by doing.** Choose **Help → Learning Center**. Each lesson has **Watch**, where StageWay does the steps by itself, and **Try it**, where a purple ring shows what to click and the lesson moves on when you've done it. There are lessons for running the service (songs, verses, announcements, stage messages, the Preaching Timer, the sermon), for more on the screens (YouTube, websites, the logo, layouts, macros), for before Sunday (the Planning Center plan, a new song, changing a song's words, arranging a song, writing and changing a sermon, setting up the screens) and for the top bar (camera, OBS, phone, Slack, Search and Help, Settings). Lessons open in a separate Practice window with a made-up service and your own screen layouts. Accounts and equipment in it are pretend, so nothing needs to be connected. Nothing in it goes to your screens, changes your service or uses your accounts, and while it's in front the menus and shortcuts work there. **Leave practice** closes it.

**Keep it at hand.** Click **…** in the toolbar and choose **Learn** to add a Learning Center button. It opens the lessons and guides in a panel over the service; pin it, or use the panel's **⋯** menu to dock it on the right, on the left, at the bottom or as a sidebar tab.

**On the web.** The same lessons and guides are at https://saulo95.github.io/StageWay-releases/learn/ for volunteers who don't have StageWay. **Copy web link** in the Learning Center copies the address. The page is public, with no sign-in. It uses the made-up service and the layouts StageWay comes with, never yours. Lessons are made for a computer or a tablet; guides work on a phone too.

**Play with everything, on the web page only.** **Play with StageWay** opens the whole app with a sample service and no steps: click anything. Saving, the library, backgrounds, layouts, macros, both sample Bibles (KJV and Reina-Valera 1909, whole), the Preaching screen and pictures from your own computer all work, and the camera, OBS, Slack and Planning Center are pretend. **Play with Web Studio** opens a sample sermon to change; **Send to StageWay** puts it in the sample service, and **Edit preaching** there brings it back. The tabs at the top switch between the two. Everything is gone when the page closes, and sermons a preacher has saved in the real Web Studio are never touched. A web page can't do these, and says so: real screens and NDI, real accounts and equipment, real YouTube videos and websites, opening or saving files on the computer (PowerPoint, ProPresenter, PDF, transfer files), other Bibles, the phone remote, and Help's AI answers (it shows the matching part of this guide).

For developers: \`npm run build:learn\` makes the page in \`web-dist/learn\`, which is published in the \`learn\` folder of the \`gh-pages\` branch of StageWay-releases.

**Guides.** Short guides with pictures: writing, presenting and deleting sermons, handouts, the Preaching Timer, Planning Center, songs and arrangements, announcements, Bibles, layouts, screens, Canva, the phone remote, the camera, Slack, moving to another computer and updates. Choose **Guides** at the top of the Learning Center. Each step is one short line, with the details under **More**, and guides that have a lesson have **Try it in practice**. Search for a task, expand the guide, and click an image to enlarge it. Escape returns to the guide or closes the window. The guides ship with StageWay and work offline. Portal edits appear in the app when its bundled copy is updated.

### Plan files and preaching from home

In **Plan files**, pick a destination beside an image, video or audio attachment and click **Add to service**. Pick an individual slide item, or pick a header to use its first available plain slide item. An empty section gets a new item. Linked songs and Bible items stay separate. **Add to Media** puts the file in the media library only. For a .swsermon attachment, choose a header or an item under it and click **Import preaching**.

Open **Web Preaching Studio** with **Web Studio** in the toolbar, from the Preaching start screen or the **View** menu (Mac **⌘⇧E**, Windows **Ctrl+Shift+E**). When the open service has a sermon, it opens that sermon, the same as **Edit preaching**. With no sermon yet, it opens your own draft, which is kept on this computer apart from any service. To open your draft at any time, choose **View → My Own Preaching Draft**; the button on the Preaching start screen always opens it too. The window works offline. **← Back to StageWay** at the top closes it, also in full screen; the draft stays for next time. Web Studio and Edit preaching are dark, like the rest of StageWay; the sun button at the top changes both to light, and the moon changes them back. Printed pages are always white. From your own draft, **Send to StageWay** puts the sermon in the open service's Preaching section; it asks before replacing one, looks up the verses, and nothing goes live. **File → Copy link to share the web editor** copies the public page's address to send to whoever is preaching; your sermon isn't in it. You can still export your .swsermon and choose **Import a file**. Drafts do not sync with your browser.

The web page is light or dark like your computer or phone; the sun or moon button at the top (under **File** on a phone) changes it. On the web page, **Export preaching** downloads the sermon file. In Chrome or Edge on a computer, **File → Save as…** asks for its name and folder instead. On iPhones and in Safari, where the browser allows it, **File → Send to…** opens the share sheet with the sermon file, for Messages, Mail, AirDrop or Drive. **File → Send to Planning Center** puts the sermon straight on a service: sign in on Planning Center's own page, pick the service and the preaching item, and tap **Send sermon**. It starts on the sermon's service date, or on the next service. The sign-in lasts until you close the tab, or up to two hours. The person needs a Planning Center login that can add files. Sending again adds the new file and leaves the old one there. It's only on the web page, not in StageWay's own Web Studio. On a phone, the buttons that add cards stay in a bar at the bottom, tapping a line opens its card, and **Preview & print**, **Help**, **New** and **Open…** are under **File**.

**Starting a sermon.** Web Studio first asks how to start. **Create from notes** opens **Paste verses or notes** (below), **Create from scratch** opens a blank sermon, and **Open an existing file** opens a sermon file saved before. A new sermon asks for the two Bibles first, and whether to **Include Preaching Timer?**. With **Use these Bibles every time, and skip this step** checked, that device doesn't ask again: new sermons start with those Bibles and no timer, and the timer is under **Sermon setup**. If a sermon is already on the device, **Keep working on it** is at the top. Only one sermon is kept on a device, so starting or opening another one offers to save a copy of it first, and it stays until the new one is ready. **File → New…** shows these choices again. Reloading the page goes straight back to the sermon, and **Edit preaching** never asks.

**Writing the outline.** The sermon is a list on the left, **Sermon outline**, with one line for each card. Click a line to open its card on the right: English beside Spanish, then its handout blanks, Scripture, speaker notes, media team notes and images. In the card, **Enter** starts the next point, **Tab** goes to the Spanish, and **Shift+Enter** makes a new line inside a point. A point that is only a reference, like John 3:16, becomes a Scripture card when you press Enter. **Backspace** removes an empty card. **Add your next card**, the last line of the list, shows every kind of card to choose from and puts it at the end. The buttons under the list (**Add after this card**) add the other kinds, and the buttons beside a card's name change what kind it is. Drag a line by its dots to move it, or press **Alt+↑** or **Alt+↓**; the arrow keys go through the list. Under its name, a line shows what else its card holds, like notes or images. Each kind has its own color, on its line, its Add button and the parts of the open card: gold for Scripture, pink for images, blue for the preacher and teal for the media team. Select words for **Make blank**; on titles, headings and other cards that don't print, **Hide words on screen** does the same. On a phone the list is the page, and tapping a line opens its card over it; **Done** goes back.

**Letter case.** **Aa Letter case**, under a card's words, changes their capitals in English and Spanish together: **First word only**, **Every Main Word**, **all lowercase** or **ALL UPPERCASE**. It's on points, headings, notes and the title screen. Blanks stay on the same words. Names such as God, Jesus, Señor and Espíritu Santo keep their capital, and so does a Bible book before a chapter, like Mark 4; a person's name it doesn't know needs its capital typed again. **Put it back as it was**, in the same menu, undoes it until you edit the words or open another card.

**Sermon setup.** On a computer, the row under the top bar has the service date, the two Bibles and the Preaching Timer, always in view. On a phone they are behind the **Sermon setup** button over the outline. In **Edit preaching** it has the timer and a date, which starts as the Planning Center service’s day and is only for the printed pages: it doesn’t change the service or need saving.

**Pasting verses or notes.** Choose **Create from notes**, or click **Paste verses or notes** at the top of the outline, and paste a message just as it came, like a title, a main text and a list of verses, in English or Spanish. **Next: check it** lists every line with what it will be: title, point, Scripture, heading, preacher note or media team note. Greetings and labels such as “Supporting Scriptures” start as **Leave out**. Change anything that isn’t right, then click **Create the sermon**. Each verse gets its own card, in the same order, with repeated verses kept. A verse whose book, chapter or verse doesn’t exist is marked in red. If the sermon already has something in it, **Add to this sermon** puts the lines at the end, and **Start a new sermon** asks before replacing it (Edit preaching only adds). If you have the Spanish separately, check **I also have the Spanish, line by line**. It works without internet and uses no AI. A sermon started with **Create from scratch** doesn't have the button; a list of verses can still be pasted into a Scripture card.

**Images** adds a card for the sermon's pictures, as you make them. Put several in one card; on a computer you can also paste an image or drop files anywhere on the page, and one that isn't on an Images card gets its own. **←** moves an image earlier. After importing, each image is its own slide in StageWay, in the same order, right after the card above. Images never print on the notes or handout.

**The title screen.** The title is a line of the outline, marked **Title screen**. New sermons start with it. To show other things first, move it down with **↑** and **↓** or drag it by its dots, or move a point, verse, image or note above it. The slides follow that order in StageWay. **Preview & print** and the handout always have the title at the top. StageWay 0.53.33 shows only images before the title; older versions show the title first. Nothing in the sermon is lost, only the order changes.

**Moving and duplicating.** Drag a line by its dots, or use **↑** and **↓** above its card (on a phone, tap the line first). **Duplicate**, beside them, adds a copy right below with the same words, verses, notes and pictures. Both work the same in **Edit preaching**.

The exported file can be up to 100 MB; large photos are made smaller when you add them.

**Several verses in one card.** On a Scripture card, type a verse and press Enter, then the next one. You can also paste them all, separated by commas, semicolons, colons or new lines ("Luke 22:42,44" stays together). **×** takes one away. When the sermon arrives in StageWay, each verse gets its own slide, and **Edit preaching** still shows them in one card. A **Media team** card has **Goes with**, to pick the card it belongs to, and becomes its own slide there, which the audience never sees. The subtitle is its own slide after the title.

**Bibles come first.** In **Sermon setup**, choose the English Bible (**CSB**, **NIV** or **KJV**) and the Spanish Bible (**NVI** or **RVR1960**). The outline, the add buttons and Export wait until both are chosen. A sermon written earlier with another Bible, like the CEB, keeps it.

**Your usual Bibles:** after choosing them, click **Use these Bibles for new sermons**. New sermons start with them from then on. The sermon you have open and files you open keep their own Bibles. The choice is saved on that device, separately in the browser and in StageWay.

**Help** at the top opens a short guide with pictures: how to start a sermon, what each card becomes in StageWay, how to send the sermon, and how to open it at church. In **Edit preaching** it shows how to save instead. It works the same in the browser and in StageWay’s Web Studio, also without internet.

**Preview & print** at the top shows the pages before anything prints. On a computer its options (**Key verse**, **Margins and sizes**, **Text box**) are on the left and the page stays in view on the right; each scrolls on its own. **Handout** is the same Preaching Notes design as **Handout PDF…** in Preaching: Letter paper sideways with English on the left and Spanish on the right, and a blank for each point's first word unless you change it on the card. Print on both sides at actual size, flip on the short edge, then cut down the middle for two handouts with English on one side and Spanish on the other. **Margins and sizes** adjusts it and keeps the change in this browser; **Back to the church’s sizes** undoes it. The verse under the title is the one with **Key verse on the handout** checked. The check is on every card with Scripture, and there is one per sermon, so checking another moves it. Until you check one, it's the title screen's verse, or the first Scripture card's when the title has none. The same choice is under **Key verse** here. For a verse that isn't in the sermon, choose **Another verse…** there, type the reference and click **Use this verse**. Only the handout gets it, never a card or a slide. **Handout PDF…** in StageWay uses it too. To print its words, open **Bible Gateway** there (a small window; a tab on phones), copy the verse and paste it; verse numbers are left out. The words stay in this browser. **Text box** adds a last-minute note to the printed handout: type it for the English side, the Spanish side or both, then drag it into place on the page. It shows once it has words, in the emptiest spot. The buttons above the words make them bold, italic, underlined, highlighted or another size, only on the selected words, or on the whole box when none are selected. **Border** puts a thin or thick line around it. It covers what's under it and moves nothing else. It isn't part of the sermon, its slides or the exported file; it stays with this sermon in this browser until you remove it. **Save as Excel** saves the handout as an Excel file laid out like the pastor's own: Letter sideways, English and Spanish, two identical pages. The words are in ordinary cells, so they can be changed there. Changes under **Margins and sizes** don't go into it. **Notes** has the answers, speaker notes and media team notes. Then click **Print…**. Templates you changed in Preaching aren't used here; import the sermon and use **Handout PDF…** for those.

The browser page and StageWay’s Web Studio offer the same Bibles, whichever ones this computer has. Select a point to see its **Handout blanks**: an outlined word is a blank on the handout only, and a filled word is also hidden on screen until the next click. The first word starts outlined. Click a word to change it, separately for English and Spanish: the first word goes from outlined to filled to no blank and back, and any other word turns filled or plain. Other cards’ words don’t print on the handout. Speaker and media notes are private during projection, but anyone with the exported file can read them.

Export the .swsermon and upload it to Planning Center or a shared Drive folder. Open it on the church Mac using this StageWay build. StageWay looks up references in the local Bible library and applies church layouts, always in the Bibles chosen for the sermon. If one isn’t on this computer, StageWay names it and asks: **Choose files…** imports it, or pick one that’s already here (for a Bible imported under another name). Then the sermon comes in with it. **Cancel import** leaves the service as it was. If one of the Bibles has no words for a verse (some publishers join two verses, or leave one out), the sermon still comes in: that slide shows only the other language, and StageWay lists the verses to check. A passage that can’t be found at all stops the import so you can correct it. No Scripture text needs to be copied into the editor.

### Lighting

**Present → Lighting** always starts offline. Save scenes locally in banks of 16 faders. Test during rehearsal with an operator at the desk. Keep only one DMX source connected to a lighting line.

- **Check Buddy USB** compares the USB list on Windows or macOS before and after plugging in the adapter. This is read-only. Windows 7 compatibility settings on an old app do not install a current driver. A detected USB device still needs compatible software. StageWay has no native Buddy driver.
- **MIDI** sends manual scene triggers. Connect a USB MIDI interface’s OUT to the desk’s MIDI IN. Scan, choose the port and match the desk channel and first note to its manual. Bank 1 starts at that note, with eight consecutive notes per bank. Confirm your desk’s range before arming. Other notes can trigger chases or blackout. Arming alone sends nothing. Each press sends Note On and a release after 120 ms. Switching tabs or closing disarms MIDI. A virtual port can also feed software that supports MIDI mapping.
- **Art-Net** sends the whole universe over UDP port 6454 to a private network receiver or a local bridge at 127.0.0.1. Use the receiver’s zero-based port-address. A bridge must explicitly support both Art-Net input and your USB device. Review every channel before starting. Master and Zero output affect motion and control channels as well as brightness. Save stores raw levels. Stop output or close the panel to stop transmission. Receivers may hold their last values. MIDI scenes and DMX fader scenes are independent.

### Preaching from home (web Preaching Studio)

Preachers can write a bilingual sermon in a browser and export a \`.swsermon\` file for Planning Center or the church sermon folder. The page is built with \`npm run build:preaching\`, which writes the single file \`web-dist/index.html\`. It is published separately from the app. It looks and works like Web Studio inside StageWay.

The draft saves by itself in that browser, pictures included. Large photos are resized to screen size when they're added. Drafts from the earlier version of the page open by themselves. If saving fails, a yellow notice offers **Export a copy now**, which works even when the sermon isn't finished; **File → Open…** brings that copy back. With the studio open in two tabs, a tab with nothing unsaved follows the other one. If both have changes, the page asks which version to keep and never overwrites one silently. Drafts stay on that device only, so export a copy before switching devices or being away for a week or more (Safari can clear them).
`,n=/^\*\*([^*\n]+)\*\*/,r=/^(Project layout|Files|Coming next|Run it on your Mac)$/i;function i(e,t=900){let i=[],a=`StageWay`,o=[],s=()=>{let e=o.join(`
`).trim();if(o=[],!e||r.test(a))return;let s=``,c=()=>{let e=s.trim();s=``,e&&i.push({heading:a,text:e,topic:n.exec(e)?.[1].replace(/[.:]$/,``)})};for(let r of e.split(/\n{2,}/))s&&(n.test(r)||s.length+r.length>t)&&c(),s+=r+`

`;c()};for(let t of e.split(`
`)){let e=/^#{1,4}\s+(.*)$/.exec(t);e?(s(),a=e[1].trim()):o.push(t)}return s(),i}var a=new Set(`a an and are as at be by can do does for from how i in is it me my not of on or so that the this to what when where which with you your we our us there`.split(` `)),o=e=>{let t=e.length>3?e.replace(/([^s])s$/,`$1`):e;return t.length>5&&(t=t.replace(/(ing|ed)$/,``)),t.length>3?t.replace(/e$/,``):t},s=e=>e.toLowerCase().replace(/[^a-z0-9⌘⇧\s]/g,` `).split(/\s+/).filter(e=>e.length>1&&!a.has(e)).map(o);function c(e,t,n=5){let r=[...new Set(s(t))];if(!r.length)return[];let i=e.map(e=>({c:e,head:s(`${e.heading} ${e.topic??``}`),body:s(e.text)})),a=i.reduce((e,t)=>e+t.body.length,0)/Math.max(1,i.length),o=(e,t)=>t===e||e.length>3&&t.startsWith(e),c=new Map(r.map(e=>[e,Math.log(1+i.length/(1+i.filter(t=>t.body.some(t=>o(e,t))).length))]));return i.map(({c:e,head:t,body:n})=>{let i=0;for(let e of r){let r=n.filter(t=>o(e,t)).length,s=r*2.2/(r+1.2*(.4+.6*n.length/a));i+=c.get(e)*(s+(t.some(t=>o(e,t))?1.2:0))}return{c:e,score:i}}).filter(e=>e.score>0).sort((e,t)=>t.score-e.score).slice(0,n).map(e=>e.c)}var l=e({helpFor:()=>d}),u=i(t);function d(e,t=4){let n=c(u,e,t);return n.length?n.map(e=>`## ${e.heading}\n${e.text}`).join(`

`):`The guide has nothing on that.`}export{c as i,l as n,d as r,u as t};