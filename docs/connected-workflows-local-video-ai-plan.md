# CreatorKit Connected Workflows and Local Video AI Plan

Status: manual local editor foundation implemented on the development branch; AI-assisted features and comprehensive export/browser verification remain incomplete. See `video-editor.html` and `assets/creatorkit-video-editor.js` for the current implementation.

## Product direction

CreatorKit should be organised around user outcomes, not a long list of isolated tool categories. The five proposed workflows are:

1. Create content: captions, hashtags, bios, hooks, scripts and descriptions.
2. Edit video: resizing, clip timing, aspect ratios, file-size estimates and (future) local Shorts editing.
3. Plan and publish: projects, notes, tasks, content calendar and posting schedule.
4. Understand and grow: engagement, growth, average views, frequency and post comparisons.
5. Brand and business: thumbnails, image dimensions, palettes, font pairing, brand kit, sponsorship, campaigns, budgets, revenue/expense estimates and invoice templates.

Keep the individual tools discoverable through search, but show workflow groups first. Avoid presenting every tool as an equally important card. Cross-link related actions and pass context forward where safe and useful. A user should be able to move from a script to a recording plan, from a video edit to a publishing calendar entry, and from published content to analytics without re-entering the same information.

## Integration principles

- One shared project/content context, rather than duplicate records for each tool.
- Reuse existing localStorage data keys and migrate carefully. Never overwrite or discard user records during a UI refactor.
- Each workflow should have one clear landing point and a small number of primary actions.
- Search should find every individual tool and page.
- Advanced controls should appear progressively, only when relevant.
- Tool outputs should be editable and reusable by the next step.
- Keep user data local by default. No accounts, cloud sync, ad trackers or media upload pipeline in this phase.
- Offer user-controlled export/import before considering any automated backup design.

## Local Shorts editor: proposed architecture

### Local-first processing boundary

The editor should accept a video only after the user deliberately selects it with a file picker or drops it into the editor. The application should process the selected File/Blob in the browser. Do not send video, audio, extracted frames, transcripts or generated clips to CreatorKit servers.

A web page cannot honestly claim to have unrestricted access to a user's computer. The browser grants access only to files the user selects. Saving should use a user-initiated Save File picker where supported, with a normal download fallback. Do not request broad disk access.

### Processing pipeline

1. Import: user selects a file; inspect metadata locally; show file name, duration, dimensions and size.
2. Prepare: check browser codec support, available memory where possible, and whether WebGPU is available. Explain any limitations before processing.
3. Analyse (optional AI): run speech recognition and scene/shot analysis in local workers. Start with a small quantized model. Prefer WebGPU when supported and fall back to WASM/CPU when practical.
4. Suggest: propose candidate short segments with timestamps, transcript context and reasons. Do not silently decide what to publish.
5. Edit: user chooses segments, crop/reframe, aspect ratio, captions, title-safe area and export settings. Keep timeline changes reversible.
6. Render: use browser-native WebCodecs where supported, with a tested muxing/demuxing library. Provide a WASM fallback only after performance and memory testing.
7. Export: produce a local Blob and let the user download or save it. Keep an explicit export location and progress state.

### Candidate technologies

- Transformers.js with ONNX Runtime: browser-side inference for supported speech/audio/vision tasks. WebGPU can accelerate supported models; WASM/CPU is a compatibility fallback. Model download and browser/device compatibility must be disclosed.
- WebCodecs: native video/audio frame decoding and encoding with potential hardware acceleration. It is not supported in every major browser/device combination and does not handle MP4/WebM container muxing by itself.
- FFmpeg.wasm: useful fallback for media operations, but slower than native FFmpeg, can consume substantial memory, and may struggle with large source files. Do not make it the only export engine for long or high-resolution footage.
- Dedicated Web Workers: keep processing away from the UI thread.
- IndexedDB/Cache Storage: optional cache for downloaded model assets and recoverable project metadata. Cache controls must be visible, with a clear option to remove downloaded models and temporary data.

### Realistic first release

Do not begin with a fully automatic AI editor. First build and test a manual local editor foundation:
- local file import and metadata inspection
- preview and timeline
- trim start/end
- vertical 9:16 crop with adjustable focal position
- optional title/caption overlay
- local export and download
- progress, cancel, errors and cleanup
- clear capability check and graceful fallback

Then add AI in stages:
1. local transcript generation
2. suggested highlight ranges
3. optional silence/scene change suggestions
4. optional subject-aware crop suggestions
5. user-approved captions and cut suggestions

The user must be able to inspect, edit, reject or undo every AI suggestion. No auto-upload or social publishing.

## Privacy and permission design

The privacy policy must describe the actual implementation, not the intended design. Do not publish a statement that files never leave the device until network inspection and end-to-end testing verify that statement.

Before a first AI model download, show a just-in-time explanation:
- the model name and approximate download size
- where the model is downloaded from
- that the model runs in the browser on the user's device
- that processing may use CPU, GPU, RAM, battery and storage
- that model downloads may create network requests, but user media is not uploaded
- how to disable AI, remove cached models and clear temporary files

Before video import, show a concise local-processing notice. Request only the browser's normal user-selected file access. Ask for save permission only when the user chooses a supported Save As action. Do not request microphone, camera or broad filesystem permissions unless a specific feature requires them and the user initiates it.

The privacy policy and in-product notice should explain:
- which data stays in browser memory or local storage
- whether model files are downloaded and cached
- whether any diagnostics/analytics are sent (default: none for this feature)
- that no video, audio, frames, transcript or clips are sent to CreatorKit servers
- how users clear local project data and cached models
- browser/device requirements and known limitations

Only add the final policy language after the feature's network behaviour, storage behaviour, permissions and deletion controls are verified. Canadian privacy guidance emphasises meaningful, understandable, layered consent and user choice for non-essential data practices.

## Performance and optimisation plan

- Audit duplicate scripts, CSS, repeated tool logic and unnecessary third-party font/model requests.
- Lazy-load the video editor and AI libraries only when opened.
- Keep large model files out of the initial site bundle.
- Use workers for media and AI tasks.
- Avoid processing full videos into large in-memory copies when streaming or file-backed access is possible.
- Revoke object URLs and release VideoFrame/AudioData resources.
- Add cancellation and cleanup paths.
- Measure initial page weight, tool load time, memory use, export speed and responsiveness on low/mid/high capability devices.
- Keep Cloudflare Pages as static hosting; do not route video through Pages Functions or upload it to a CreatorKit server.
- Add deployment headers only after testing required isolation settings and third-party asset compatibility. Multi-threaded WASM may require cross-origin isolation headers; do not enable them blindly.

## Data safety and backups

Current data is stored locally in browser storage; it is not cloud-synchronised. Browser storage can be cleared by the user or browser. Do not interpret "no backups" as permission to silently delete or remove recovery options. Recommended baseline is an optional user-controlled export/import backup, not an automatic cloud backup. Decide the desired behaviour before changing data retention.

## Acceptance criteria

- Tool directory is outcome-first and searchable.
- Each tool is reachable, with no duplicate or broken links.
- Shared data is not duplicated unnecessarily.
- Existing local data survives migration.
- Local video import does not trigger an upload request.
- AI inference occurs in a worker on-device, and model downloads are clearly disclosed.
- AI suggestions are reviewable, editable and reversible.
- Export creates a file on the user's device through a user-initiated action.
- Unsupported browsers receive a clear manual/fallback experience.
- Network inspection confirms the privacy claims.
- No production merge or deployment occurs without explicit approval.
