<p align="center">
  <a href="extensions/ai-library/"><img src="extensions/ai-library/icon.png" width="54" alt="AI library"></a>　
  <a href="extensions/batch-workspace/"><img src="extensions/batch-workspace/icon.png" width="54" alt="Batch workspace"></a>　
  <a href="extensions/listening-statistics/"><img src="extensions/listening-statistics/icon.png" width="54" alt="Listening statistics"></a>　
  <a href="extensions/ai-statistics/"><img src="extensions/ai-statistics/icon.png" width="54" alt="AI statistics"></a>
</p>
<h1 align="center">Semplice companion plugins</h1>
<p align="center"><strong>Pick the right sleeve for one track, tidy up the whole album and revisit your week in music.</strong></p>
<p align="center">
  <a href="https://github.com/hair-0/Semplice/releases/tag/v1.0.0">Get the player</a> ·
  <a href="https://github.com/hair-0/SempliceExtension-Public/releases/tag/v1.0.0">All downloads</a> ·
  <a href="docs/development.md">Development and verification</a> ·
  <a href="README.md">简体中文</a>
</p>

## Pick a plugin

For **Semplice v1.0.0 · JavaScript API 1.x**. Install each plugin separately. If you just want to see what you have been playing, start with Listening statistics.

| Plugin | What you can do | Signed ZIP |
| --- | --- | --- |
| [AI library](extensions/ai-library/) | Compare editions, choose covers, transcribe or translate lyrics and create playlists | [Get v1.0.0](https://github.com/hair-0/SempliceExtension-Public/releases/download/v1.0.0/ai-library-1.0.0.zip) |
| [Batch workspace](extensions/batch-workspace/) | Queue tracks, review each step and resume a saved task | [Get v1.0.0](https://github.com/hair-0/SempliceExtension-Public/releases/download/v1.0.0/batch-workspace-1.0.0.zip) |
| [Listening statistics](extensions/listening-statistics/) | Compare listening time and play counts, follow trends and replay tracks | [Get v1.0.0](https://github.com/hair-0/SempliceExtension-Public/releases/download/v1.0.0/listening-statistics-1.0.0.zip) |
| [AI statistics](extensions/ai-statistics/) | Review usage, estimate costs, set a budget and inspect edits | [Get v1.0.0](https://github.com/hair-0/SempliceExtension-Public/releases/download/v1.0.0/ai-statistics-1.0.0.zip) |

**Install and enable AI library before running a batch.** It supplies the steps available in this collection. Each statistics plugin works independently, offline and without a model key.

## Install in Semplice

```mermaid
flowchart LR
    A["Download a ZIP"] --> C["Explore → Import plugin"]
    B["Copy the download link"] --> C
    C --> D["Choose a file or review the link"]
    D --> E["Check signature and access"]
    E --> F["Import"]
```

1. Download the ZIP for one plugin and **leave it zipped**, or copy the link from the table. GitHub's Source code archives are for developers.
2. Go to **Explore → Import plugin**. Choose the local file, or paste the HTTPS address and tap **Review link**.
3. Check the name, version, author `hair-0` and **Verified publisher signature**. Review the domains and grant the permissions you need. If signature verification fails, stop and download a fresh copy. You can also check [SHA256SUMS](https://github.com/hair-0/SempliceExtension-Public/releases/download/v1.0.0/SHA256SUMS).
4. Tap **Import**, then open the plugin in Explore. If it is missing, check its switch under Settings → Plugin management and its visibility in Explore.

## From a single track to an album

These four screenshots show the English interface on an Android 10 test device with an empty library. Tap an image to open it at full size.

| [AI library](extensions/ai-library/) | [Batch workspace](extensions/batch-workspace/) |
| :---: | :---: |
| <a href="docs/images/ai-library.png"><img src="docs/images/ai-library.png" width="245" alt="AI library search, mode selector, library assistant and model settings"></a> | <a href="docs/images/batch-workspace.png"><img src="docs/images/batch-workspace.png" width="245" alt="Edit steps and review the track selection in Batch workspace"></a> |
| Check the year and artwork on one track. | Repeat a sequence across several tracks. |

**Pick the right sleeve.** In AI library, choose **Cover**, select a song and tap **Find editions**. Compare years and regions to tell an original release from a reissue. Preview the cover and choose **App only**. Manual comparison works without a configured model.

**Fill the gaps.** Configure a model in **AI library → Models**. Open **Batch workspace → Edit steps**, select **Metadata** and **Fill missing cover** in order, then save. Select tracks from the album and tap **Review selection → Preview each → Run**. Tracks that already have a cover skip that step. Model calls and saves still require confirmation when you run the queue continuously.

## Look back at listening and usage

| [Listening statistics](extensions/listening-statistics/) | [AI statistics](extensions/ai-statistics/) |
| :---: | :---: |
| <a href="docs/images/listening-statistics.png"><img src="docs/images/listening-statistics.png" width="245" alt="Seven-day listening view with timeline, tracks, artists and albums"></a> | <a href="docs/images/ai-statistics.png"><img src="docs/images/ai-statistics.png" width="245" alt="Model calls, estimated costs, budget and change history"></a> |
| Pick **7 days → Artists** and compare time with plays. | Choose **Group by task** to see usage and costs. |

**Which song got the most time?** Open Tracks and switch between play count and listening time. Tap a song to play it again. The timeline includes days with no plays over the selected week.

**How much did that album cost to process?** Enter provider prices under **Budget & rates** and compare totals by model or task. A `?` means some calls could not be priced. The estimate covers known costs only. Open **History** to review and undo changes that can still be restored.

```mermaid
flowchart TD
    A["Batch workspace queues steps"] --> B["AI library"]
    C["Pick one track"] --> B
    B --> D["Review and confirm edits"]
    B -->|"On model calls"| E["Player records usage"]
    D --> F["Local library"]
    E --> G["AI statistics"]
    F -->|"Play music"| H["Listening statistics"]
```

## Access and updates

- **Data** — Edition searches send query details to music catalogs. Transcription and alignment send audio to your selected service. Translation sends the relevant lyrics. Review each request and provider before approving a call that may incur charges.
- **Edits** — Single-track tools let you choose where to save. Back up files before writing to them. Batch edits stay in the app. Clearing a job or removing a plugin leaves saved changes in place.
- **Updates** — Import a newer signed ZIP with the same plugin ID and review any new permissions. Use Settings → Plugin management to disable a plugin, revoke access, roll back one version or uninstall.

[Player](https://github.com/hair-0/Semplice) · [SDK](https://github.com/hair-0/Semplice/blob/main/sdk/README.en.md) · [Changelog](CHANGELOG.md) · [GPL-3.0-only](LICENSE) · [Third-party notices](THIRD_PARTY_NOTICES.md)
