// fcp_v2_assets/languages.js
// ไฟล์สำหรับเก็บคำแปลทั้งหมด

export const translations = {
    // English
    en: {
        appTitle: "Football Scoreboard Controller - V2.9.6.3 (OBSScore)",
        excel: "Excel",
        matchId: "ID:",
        load: "Load",
        teamA: "Team A",
        teamB: "Team B",
        edit: "Edit",
        editHint: "Edit name or add new line with /",
        ok: "OK",
        label1: "Label 1 (Round)",
        label2: "Label 2 (Match No.)",
        label3: "Label 3 (Field)",
        label4: "Label 4 (Category)",
        label5: "Label 5 (Time)",
        label6: "Label 6",
        swap: "Swap Teams",
        reset: "Reset",
        fullReset: "Reset",
        score2Label: "Fouls/Counts",
        hide: "Hide",
        show: "Show",
        score2VisibilityGroup: "Score 2 Visibility Control",
        swapCardVisibility: "Swap Card Visibility",
        actionCardVisibility: "Action Buttons Visibility",
        labelCount: "Label Count:",
        visibilityTitle: "Card Visibility Control",
        resetKeybinds: "Reset Keybinds",
        resetColors: "Clear Team Color Memory",
        half: "Half",
        injuryTime: "Added Time",
        countdown: "Down",
        countdownHint: "Countdown Timer",
        resetToZeroHint: "Reset timer to 00:00",
        resetToStartHint: "Reset timer to configured start time",
        settings: "Settings",
        copy: "Message",
        help: "Help",
        donate: "Donate",
        footerAppName: "OBS Dock UI Scoreboard",
        changelog: "Update Version 2.9.5.4",
        
        // Sport Graphics Translation Keys (English)
        sportTabBtn: "🎨 Sport Graphics",
        sportSettingsTitle: "🎨 Sport Graphics Settings",
        enableSportGraphics: "Enable Sport Graphics",
        enableSportGraphicsDesc: "Enable live graphics overlay and score sync system",
        activeSportSelectLabel: "🏆 Active Sport",
        footballSettingsTitle: "⚽ Football Settings",
        showFbTimerLabel: "Show Timer",
        showFbHalfLabel: "Show Half",
        boxingSettingsTitle: "🥊 Boxing Settings",
        leftBoxerTitle: "Left Boxer Name Panel",
        rightBoxerTitle: "Right Boxer Name Panel",
        boxerHudSizesTitle: "📐 HUD Size & Flags",
        boxerNamePanelWidth: "Name Panel Width (px)",
        boxerNamePanelHeight: "HUD Height (px)",
        boxerNameFontSize: "Team Name Font Size (px)",
        showTeamLogosLabel: "Show Team Logos/Flags A and B",
        centerTimerPanelTitle: "⏱️ Center Timer Panel",
        centerTimerBgColor: "Timer Background Color (BG)",
        centerTimerTextColor: "Timer Text Color",
        centerTimerFontSize: "Timer Font Size (px)",
        bottomDetailPanelTitle: "🏷️ Bottom Detail Panel (Label 1)",
        showLabel1Label: "Show Detail Label 1",
        label1SourceLabel: "Label 1 Data Source",
        label1SourceAuto: "Auto-Pull Data",
        label1SourceCustom: "Custom Input",
        label1CustomTextLabel: "Custom Text Input",
        label1PanelWidth: "Label 1 Panel Width (px)",
        label1FontSize: "Font Size (px)",
        label1BgColor: "Background Color (BG)",
        label1TextColor: "Text Color",
        roundsEventLogoTitle: "🏆 Rounds & Logo Header",
        eventLogoHeight: "Event Logo Height (px)",
        eventHeaderBgColor: "Header Background Color (BG)",
        roundDashWidth: "Round Dash Width (px)",
        roundDashHeight: "Round Dash Height (px)",
        roundDashActiveColor: "Active Round Color",
        roundDashInactiveColor: "Inactive Round Color",
        autoHideBoxingTitle: "⏱️ Auto Hide Boxing HUD",
        autoHideEnabledLabel: "Enable Auto Hide when time is low",
        autoHideSecondsLabel: "Hide when remaining seconds less than",
        customOverlayColorsTitle: "🎨 Custom Overlay Colors",
        colorActiveScoreLabel: "Active Score BG",
        colorActiveScoreTextLabel: "Active Score Text",
        colorSetsBgLabel: "Sets/Fouls BG",
        colorSetsTextLabel: "Sets/Fouls Text",
        colorLogoBgLabel: "Logo Area BG",
        colorTextLabel: "General Text",
        colorServeLabel: "Serve Indicator",
        eventLogoFileLabel: "🖼️ Event Logo (Local File)",
        customFontsTitle: "✍️ Custom Fonts Management",
        teamNamesFontTitle: "Team Names Font",
        fontSourceLabel: "Font Source:",
        fontPresetLabel: "Select Preset:",
        fontCustomNameLabel: "Custom Font Family Name (installed in PC):",
        fontUploadLabel: "Upload Font file (.ttf, .otf, .woff, .woff2):",
        scoresNumbersFontTitle: "Scores & Numbers Font",
        setPointLabel: "🎯 Set Point",
        finalSetPointLimitLabel: "🎯 Final Set Point Limit",
        setHistoryTitle: "📋 Set History",
        finishSetBtn: "🏁 Finish Set",
        resetMatchBtn: "🔄 Reset Match",
        obsIntegrationTitle: "🎬 OBS Integration",
        mainScoreObsBtn: "🎬 Main Score",
        historyObsBtn: "🎬 History",
        boxingScoreObsBtn: "🥊 Boxing Score Overlay",

        detailsTitle: "Settings",
        detailsDesc: "Customize general settings below.",
        tagsTitle: "Available Tags for Announcement",
        keybindsTitle: "Keyboard Shortcuts",
        keybindsListLabel: "Item",
        clear: "Clear",
        // START: CHANGED FOR SOURCE CONTROL
        actionSettingsTitle: "Action Button Settings (OBS and PlayGroup)",
        actionSettingsDesc: "For Source actions, set a Source/Group and optional Target Scene (blank = Current, * = All). For PlayGroup, choose Show, Hide, or Toggle and pick the ❤️ PlayGroup group this button controls; Source and Scene are not used.",
        actionSettingsName: "Name",
        actionSettingsColor: "Color",
        actionSettingsHeight: "Height (px)",
        actionSettingsSource: "Source/Group Name",
        actionSettingsScene: "Target Scene (blank / * / name)",
        actionSettingsAction: "Action",
        actionSettingsPlayGroupAction: "PlayGroup / PlayScore",
        actionSettingsPlayGroupUnavailable: "PlayGroup plugin/request is unavailable. Check that PlayGroup is installed and OBS WebSocket is connected.",
        actionSettingsPlayGroupNamePlaceholder: "PlayGroup group name (required)",
        actionSettingsAuto: "Auto: seconds left",
        timerRulesTitle: "Automatic at time left",
        timerRulesHint: "Works while the countdown is running. Runs once when the time reaches the seconds you set.",
        timerRuleAdd: "Add",
        timerRuleSeconds: "sec",
        timerRuleTarget: "Target",
        timerRuleAction: "Action",
        timerRuleSource: "OBS Source",
        timerRuleSourceName: "Source name",
        timerRuleGroupName: "PlayGroup group name",
        timerRuleDelete: "Delete this rule",
        actionSettingsAutoOff: "Off",
        actionSettingsAutoHint: "Presses this Action when the countdown reaches this many seconds left. Blank = off.",
        actionSettingsPlayScoreUnavailable: "PlayScore plugin is unavailable. Check that PlayScore is installed and OBS WebSocket is connected.",
        actionSettingsPlayScoreGraphicPlaceholder: "Graphic name (blank = current)",
        actionSettingsPlayGroupNameRequired: "Enter the PlayGroup group name for this button.",
        actionSettingsPlayGroupAllGroups: "all groups in scene",
        actionSettingsPlayGroupNotFound: "PlayGroup group not found:",
        actionSettingsPlayGroupNoGroup: "The current scene has no PlayGroup group.",
        actionSettingsEditSave: "Edit/Save",
        // END: CHANGED FOR SOURCE CONTROL
        keybindsList: [
            { id: "scoreA_plus", label: "+ Score A (Main)", default: "" },
            { id: "scoreA_minus", label: "- Score A (Main)", default: "" },
            { id: "scoreB_plus", label: "+ Score B (Main)", default: "" },
            { id: "scoreB_minus", label: "- Score B (Main)", default: "" },
            { id: "score2A_plus", label: "+ Score A (Sub)", default: "" },
            { id: "score2A_minus", label: "- Score A (Sub)", default: "" },
            { id: "score2B_plus", label: "+ Score B (Sub)", default: "" },
            { id: "score2B_minus", label: "- Score B (Sub)", default: "" },
            { id: "timer_playpause", label: "Play/Pause Timer", default: "" },
            { id: "timer_resetstart", label: "Reset to Start Time", default: "" },
            { id: "timer_togglehalf", label: "Toggle Half", default: "" },
            { id: "full_reset", label: "Full Reset (All)", default: "" },
        ],
        tagsList: [
            { code: '&lt;TeamA&gt;', desc: 'Team A Name' },
            { code: '&lt;TeamB&gt;', desc: 'Team B Name' },
            { code: '&lt;score_team_a&gt;', desc: 'Team A Score' },
            { code: '&lt;score_team_b&gt;', desc: 'Team B Score' },
            { code: '&lt;score2_team_a&gt;', desc: 'Team A Score 2 (Fouls/Counts)' },
            { code: '&lt;score2_team_b&gt;', desc: 'Team B Score 2 (Fouls/Counts)' },
            { code: '&lt;time_counter&gt;', desc: 'Current Time (MM:SS)' },
            { code: '&lt;label1&gt;', desc: 'Label 1 Text (Round: e.g. รอบแรก / Round of 16)' },
            { code: '&lt;label2&gt;', desc: 'Label 2 Text (Match No.: e.g. คู่ที่ 1)' },
            { code: '&lt;label3&gt;', desc: 'Label 3 Text (Field: e.g. สนามที่ 1)' },
            { code: '&lt;label4&gt;', desc: 'Label 4 Text (Category: e.g. รุ่นประชาชน)' },
            { code: '&lt;label5&gt;', desc: 'Label 5 Text (Match Time: e.g. 14:00)' },
            { code: '&lt;LabelAll&gt;', desc: 'Combined LabelAll Text' },
        ],
        save: "Save",
        // V2.9.2 Settings Tabs
        settingsTabGeneral: "📝 Announce",
        settingsTabLabelAll: "🏷️ LabelAll",
        settingsTabActions: "🎮 Actions",
        settingsTabKeybinds: "⌨️ Keys",
        settingsTabVisibility: "👁️ Display",
        settingsTabTimer: "⏱️ Timer",
        settingsTimerTitle: "Timer Settings",
        timerSettingsHint: "Timer settings",
        settingsTabData: "📊 Data",
        labelAllTitle: "LabelAll Text Format Manager (OBS Text)",
        labelAllDesc: "Configure custom pattern combining match labels to automatically update OBS Text source 'LabelAll'.",
        labelAllCreateSource: "Auto-Create in OBS",
        labelAllPatternTitle: "Message Pattern (Template):",
        labelAllQuickInsert: "Quick Insert Tags (Click to insert):",
        labelAllPresets: "Recommended Presets:",
        labelAllPreview: "OBS Live Preview:",
        labelAllDirectEdit: "Edit Individual Labels Directly:",
        labelAllSaveAndSend: "Save & Send to OBS",
        labelAllResetPattern: "Reset Default Pattern",
        toastLabelAllSaved: "Saved LabelAll pattern and sent to OBS!",
        toastLabelAllSourceCreated: "Created 'LabelAll' source in OBS!",
        // V2.9.2 Confirm Dialog
        confirmResetTitle: "Confirm Full Reset",
        confirmResetMsg: "This will reset all scores, timer, half, and injury time. Are you sure?",
        confirmYes: "Yes, Reset All",
        confirmNo: "Cancel",
        // V2.9.2 Color Count
        colorCount: "Team Colors:",
        colorCount1: "1 Color",
        colorCount2: "2 Colors",
        // V2.9.2 Timer State
        timerRunning: "Running",
        timerPaused: "Paused",
        // V2.9.2 OBS Source Creation
        createObsSources: "Auto-Create Sources in OBS",
        createObsSourcesDesc: "Create all required text & color sources in the current OBS scene automatically.",
        toastSourcesCreated: "All OBS sources created successfully!",
        toastSourcesPartial: "Some sources already exist, others created.",
        toastSourcesFailed: "Failed to create sources. Check OBS connection.",
        // V2.9.2 Help
        helpStep4: "4. Use the <i class='fas fa-cog'></i> Settings button to configure action buttons, keyboard shortcuts, display settings, and data sources.",
        helpStep5: "5. Use the <i class='fas fa-mobile-alt'></i> Mobile button to control from a smartphone.",
        helpStep6: "6. Click <strong>'Auto-Create Sources in OBS'</strong> below to generate all required sources automatically.",
        // V2.9.2 Donate
        donateShopee: "Shopee (Affiliate)",
        donateDesc: "This program is free! Thank you for supporting the developer.",
        donateShopeeDesc: "Support by shopping on Shopee via this affiliate link.",
        donateEasyDonateDesc: "Alternative: Support via EasyDonate.",
        donateSponsorTitle: "Support the Developer",
        donateClose: "Close",
        // V2.9.2 Visibility extras (translated labels)
        visExtraTimeBtns: "Extra Time Buttons",
        visResetToStart: "Reset to Start",
        visSetTimeBtn: "Set Time Button",
        visCountdown: "Countdown",
        visControlTitle: "Timer Controls Visibility",
        maxHalvesLabel: "Max Halves:",
        halfStyleLabel: "Half Format:",
        halfStyleCustom: "Custom (Manual)",
        customHalfFormatLabel: "Custom Values (comma-separated):",
        visUndoHalf: "Undo Half Btn",
        halfIndicatorSettingsTitle: "Half Indicator Overlay Settings",
        indicatorTypeLabel: "Style:",
        indicatorTypeDot: "Dots",
        indicatorTypeDash: "Dashes",
        indicatorDirectionLabel: "Orientation:",
        indicatorDirectionHoriz: "Horizontal",
        indicatorDirectionVert: "Vertical",
        indicatorWidthLabel: "Width (px):",
        indicatorHeightLabel: "Height (px):",
        indicatorGapLabel: "Gap (px):",
        indicatorRadiusLabel: "Border Radius (px):",
        indicatorActiveColorLabel: "Active Color:",
        indicatorInactiveColorLabel: "Inactive Color:",
        createIndicatorObsBtn: "Create OBS Source",
        copyLinkBtn: "Copy Link",
        close: "Close",
        saveAndUpdate: "Save & Update",
        helpTitle: "How to Use",
        helpWebSocket: "<strong>Prerequisite:</strong> Enable <strong>OBS WebSocket</strong> in OBS Studio (Tools > WebSocket Server Settings). <br>Set Port: <code>4455</code> | <strong>Uncheck 'Enable Authentication'</strong>.",
        helpStep1: "1. Click the <i class='fas fa-folder-open'></i> icon to set your logo folder path. The default is <code>C:/OBSAssets/logos</code>. **You need to click the Edit button inside the popup to change and save the path.**",
        helpStep2: "2. Click <i class='fas fa-file-excel'></i> Excel button to select your data file (or use Google Sheets).",
        helpStep3: "3. Select the desired Match ID and click <i class='fas fa-check'></i> Load.",
        sourcesTitle: "Required OBS Sources (Click to Copy)",
        sourcesTableHeaders: ["Source Name", "Source Type", "Details"],
        selectMatchId: "Select Match ID",
        loadBtn: "LOAD",
        // V2.9.2 Welcome Sponsor
        donateFreeMsg: "This program is free! Thank you for your support.",
        donateShopeeMsg: "You can support me by shopping on Shopee via this Affiliate link.",
        donateShopeeAlt: "QR Code for Jamornz's Shopee",
        donateAltTitle: "Alternative Support Options",
        donateEasyDonateMsg: "Support via EasyDonate",
        sourcesList: [
            { code: 'Color_Team_A', type: 'Color Source', desc: 'Team A (Primary Color)' },
            { code: 'Color_Team_B', type: 'Color Source', desc: 'Team B (Primary Color)' },
            { code: 'Color_Team_A_2', type: 'Color Source', desc: 'Team A (Secondary Color)' },
            { code: 'Color_Team_B_2', type: 'Color Source', desc: 'Team B (Secondary Color)' },
            { code: 'logo_team_a', type: 'Image Source', desc: 'Team A Logo' },
            { code: 'logo_team_b', type: 'Image Source', desc: 'Team B Logo' },
            { code: 'name_team_a', type: 'Text (GDI+)', desc: 'Team A Name' },
            { code: 'name_team_b', type: 'Text (GDI+)', desc: 'Team B Name' },
            { code: 'score_team_a', type: 'Text (GDI+)', desc: 'Team A Score (Main)' },
            { code: 'score_team_b', type: 'Text (GDI+)', desc: 'Team B Score (Main)' },
            { code: 'score2_team_a', type: 'Text (GDI+)', desc: 'Team A Score 2 (Fouls/Counts)' },
            { code: 'score2_team_b', type: 'Text (GDI+)', desc: 'Team B Score 2 (Fouls/Counts)' },
            { code: 'label_1', type: 'Text (GDI+)', desc: 'Label 1 Text' },
            { code: 'label_2', type: 'Text (GDI+)', desc: 'Label 2 Text' },
            { code: 'label_3', type: 'Text (GDI+)', desc: 'Label 3 Text' },
            { code: 'label_4', type: 'Text (GDI+)', desc: 'Label 4 Text' },
            { code: 'label_5', type: 'Text (GDI+)', desc: 'Label 5 Text' },
            { code: 'LabelAll', type: 'Text (GDI+)', desc: 'Combined LabelAll text from custom pattern' },
            { code: 'half_text', type: 'Text (GDI+)', desc: 'Half (1st/2nd)' },
            { code: 'time_counter', type: 'Text (GDI+)', desc: 'Timer' },
            { code: 'injury_time_text', type: 'Text (GDI+)', desc: 'Added Time (+1)' },
        ],
        understand: "Got it",
        donateTitle: "Support Us",
        donateThai: "For Thais (for Scoreboard)",
        donateForeign: "For Foreigners (Outside Thailand)",
        timeSettingsTitle: "Set Start Time",
        timeSettingsMinutes: "Minutes",
        timeSettingsSeconds: "Seconds",
        logoPathTitle: "Logo Folder Path & Cache",
        logoPathDesc: "The current OBS Logo Folder Path is:",
        logoPathHint: "Set logo folder path",
        changelogTitle: "Update History",
        changelogContent: `
            <ul class="changelog-list">
                <li>
                    <h5>Version 2.9.6.3</h5>
                    <ul>
                        <li><strong>Live score to TournamentManager:</strong> score, penalties, half and clock are sent while the match is played. The result is saved only when you press "ยืนยันคะแนน" (confirm score).</li>
                        <li><strong>Tournaments on jamornz.com:</strong> the confirm button now saves the final result, including the penalty shootout. Resetting the Dock for the next match no longer changes a saved result.</li>
                        <li><strong>Changing the Match ID while the clock runs:</strong> time, half and added time keep going.</li>
                    </ul>
                </li>
                <li>
                    <h5>Version 2.9.6.2</h5>
                    <ul>
                        <li><strong>Enter teams by hand:</strong> press a team name to type it, press the logo to choose an image.</li>
                        <li><strong>Saved teams:</strong> every team you type is remembered with its logo and colours. Press the list button on a team card to choose one.</li>
                    </ul>
                </li>
                <li>
                    <h5>Version 2.9.6.1</h5>
                    <ul>
                        <li><strong>Third team colour:</strong> team settings (gear) → "Colour 3". Three-colour patterns use it; without it they use the secondary colour.</li>
                        <li><strong>16 more kit patterns</strong> (44 in all), mostly vertical and three-colour.</li>
                        <li><strong>Kit Color sources:</strong> Create Source → Colours and logos: the team's shirt colours and pattern as a full box, a shirt or a vertical bar, updated live.</li>
                        <li><strong>Tournament Manager:</strong> a draw saves the penalty shootout from the penalty panel; a match won in normal time saves only the score. Refreshing the data keeps the Match ID that was set.</li>
                        <li><strong>YouTube:</strong> starting the match clock warns when this match has no YouTube timestamp yet.</li>
                    </ul>
                </li>
                <li>
                    <h5>Version 2.9.6.0</h5>
                    <ul>
                        <li><strong>Province map:</strong> Online &amp; Ranking → Map now shows all 77 provinces. Zoom with the buttons, mouse wheel or two fingers, drag to move, tap a region chip to zoom to it, tap a province to see its users.</li>
                        <li><strong>+2 / +3 buttons:</strong> dark buttons with an amber (+2) / cyan (+3) border and a white halo, clear on any team colour.</li>
                        <li><strong>Online &amp; Ranking</strong> stays at the top; it cannot be moved or hidden.</li>
                        <li><strong>Lighter:</strong> the map loads only when opened (the page is 40% smaller); futsal fouls only redraw when they change.</li>
                    
                        <li><strong>New look (Pro):</strong> calmer panels with section names, one accent colour per sport. Settings → Display → Theme can switch back to Sport or Classic.</li>
                        <li><strong>Top bar:</strong> the current sport, "Source" and settings stay at the top.</li>
                        <li><strong>Choose a sport:</strong> sports grouped by type — football 11 / 7, futsal, basketball, 3x3, volleyball, sepak takraw, badminton, table tennis, boxing, snooker.</li>
                        <li><strong>Create sources by category:</strong> teams and scores, colours and logos, time, labels, ready-made HTML graphics, plugins. Shows what OBS already has and creates what is missing.</li>
                        <li><strong>Futsal fouls:</strong> accumulated fouls for both teams, DFK from the 6th foul, sent to PlayScore.</li>
                        <li><strong>Added time:</strong> a button next to + / − shows the added-time graphic in PlayScore.</li>
                        <li><strong>Layout per sport:</strong> picking a sport arranges the groups and scoring buttons for it (can be turned off).</li>
                        <li><strong>Arrange the page:</strong> move groups up or down, hide or show them, saved per sport.</li>
                        <li><strong>Online &amp; Ranking:</strong> redesigned list for narrow docks, with search and your own rank.</li>
                        <li><strong>Penalty shootout:</strong> no longer overflows in a narrow dock.</li>
                    </ul>
                </li>
                <li>
                    <h5>Version 2.9.5.9</h5>
                    <ul>
                        <li><strong>Automatic at time left:</strong> In the time settings, choose a number of seconds and hide, show or toggle PlayScore, a PlayGroup group or an OBS Source while the countdown runs.</li>
                    </ul>
                </li>
                <li>
                    <h5>Version 2.9.5.8</h5>
                    <ul>
                        <li><strong>New Sport theme & narrow Dock layout:</strong> A new sports-broadcast look (switch back under Settings → Display → Theme), and nothing wraps badly or runs past the edge when the OBS Dock is very narrow.</li>
                        <li><strong>Account PIN:</strong> Your name is protected by a 4-digit PIN, so you can sign in from any computer or after clearing the cache.</li>
                        <li><strong>Bib colors:</strong> The bib color picker opens as a popup with 8 preset colors and a custom color.</li>
                        <li><strong>Swap score sides:</strong> The swap button now shows whether the score panel is normal (A | B) or swapped (B | A).</li>
                        <li><strong>Reset:</strong> Full reset updates OBS step by step, so time and half are always reset in OBS too.</li>
                        <li><strong>PlayGroup:</strong> Action buttons can control a specific PlayGroup group by name.</li>
                        <li>The Confirm Score button only appears when Tournament Manager (Local) is selected. The LabelAll button is smaller and its settings tab moved to the 3rd position.</li>
                        <li><strong>Team logos from jamornz.com:</strong> When connected, the Dock saves every team logo (including logos from the team portal) on this computer and shows them in OBS through the Browser Sources <code>logo_team_a_web</code> / <code>logo_team_b_web</code>. Create them with one click in the jamornz.com settings or the Logo window.</li>
                        <li><strong>New team &amp; score board:</strong> Logo, team name and main score are now one card per team (team-coloured). The <strong>+</strong> button is tall on top, <strong>−</strong> is small below. The ⚙️ button on each card sets the primary/secondary colour and the bib (temporary shirt colour). Swap / Undo / Reset are the small buttons between the teams.</li>
                        <li><strong>19 kit patterns:</strong> pick each team's kit pattern in the ⚙️ dialog (stripes, hoops, sash, halves, checkered, chevron, camo …) drawn in the secondary colour and remembered per team name. The secondary colour also shows as bands on the card; bigger, clearer VS.</li>
                        <li><strong>Snooker graphics:</strong> choose Snooker in Sport Graphics Settings for ball buttons 1–7, fouls +4…+7, break, highest break, reds left, points remaining and frame end (points = main score, frames = score 2). The OBS graphic (<code>Snooker_Main_Score</code>) has editable colours and display options.</li>
                    </ul>
                </li>
                <li>
                    <h5>Version 2.9.5.7</h5>
                    <ul>
                        <li><strong>Schedule & Logo Path Flexibility:</strong> Enhanced logo resolver to seamlessly support both relative filenames and absolute file paths.</li>
                        <li><strong>CSV Schedule Import:</strong> Added native CSV file support to the file picker alongside Excel (.xlsx, .xls) files.</li>
                        <li><strong>Multi-field Schedule Support:</strong> Optimized compatibility with Tournament Manager sheets and multi-field schedules.</li>
                    </ul>
                </li>
                <li>
                    <h5>Version 2.9.5.6 Hotfix</h5>
                    <ul>
                        <li><strong>OBS Image Stability:</strong> Logo updates are now queued, deduplicated, and spaced apart to reduce OBS/NVIDIA graphics crashes when loading a Match ID.</li>
                        <li>If you still experience a problem, please contact <a href="https://www.facebook.com/kh.jamorn" target="_blank" rel="noopener noreferrer">Jamornz on Facebook</a>.</li>
                    </ul>
                </li>
                <li>
                    <h5>Version 2.9.5.3</h5>
                    <ul>
                        <li>**Custom Half Formats:** Added presets (Q1-Q4, 1-4, H1-H2, Set 1-Set 4, Game 1-Game 2) and custom input support for half/period/quarter settings.</li>
                        <li>**Undo Half Action:** Added an Undo Half button on the control panel to revert/cycle backwards through halves/rounds.</li>
                        <li>**Undo Half Visibility Toggle:** Added a settings checkbox to show or hide the Undo Half button.</li>
                    </ul>
                </li>
                <li>
                    <h5>Version 2.9.5.2</h5>
                    <ul>
                        <li>**Layout-Independent Hotkeys:** Keyboard shortcuts now work seamlessly regardless of whether English or Thai input language layout is active.</li>
                        <li>**Spacebar Shortcut Fix:** Resolved spacebar key binding bugs caused by string trim operations.</li>
                        <li>**Instant Timer Sync:** Timer start and stop commands now update OBS overlays and mobile controllers immediately without a 1-second delay.</li>
                        <li>**Polled Presence System:** Switched to a highly optimized polling query model for Firebase, reducing data bandwidth and queries by over 95%.</li>
                    </ul>
                </li>
                <li>
                    <h5>Version 2.9.5</h5>
                    <ul>
                        <li>**Multi-Sport Settings:** Dropdown settings to select Volleyball, Basketball, Football, Streetball, or Badminton, with custom layout adaptations.</li>
                        <li>**Basketball Controls:** Dedicated +1, +2, +3 score increment buttons.</li>
                        <li>**Score Undo:** Retain last states history and revert the last points scored via the Undo button.</li>
                        <li>**Text Auto-Contrast:** Score backgrounds dynamically check jersey color brightness and contrast text automatically between black and white.</li>
                        <li>**Point History Overlay:** Create new standalone point history timeline logs overlay for OBS Browser Source.</li>
                        <li>**Display Table Overlay:** Create custom spreadsheet table rendering overlay with column ordering, row filtering, and alternating row colors.</li>
                        <li>**Custom Fonts:** Load and cache custom font files (TTF/OTF/WOFF/WOFF2) in base64 or specify custom local font-family names dynamically.</li>
                    </ul>
                </li>
                <li>
                    <h5>Version 2.9.2</h5>
                    <ul>
                        <li>**Settings:** Reorganized into Tabs (Announce, Actions, Keys, Display, Data) for easier access.</li>
                        <li>**UI:** Bigger color pickers, 1 or 2 color display option, timer running/paused indicator.</li>
                        <li>**UX:** Confirm dialog before full reset, Enter/Escape key for team name editing, tooltips.</li>
                        <li>**OBS:** Auto-create all required sources in current scene via WebSocket.</li>
                        <li>**Fix:** Popup blur in OBS Dock, CSS syntax errors, viewport meta, toast positioning.</li>
                        <li>**Donate:** Cleaner sponsor/donate popup layout.</li>
                    </ul>
                </li>
                <li>
                    <h5>Version 2.9</h5>
                    <ul>
                        <li>Online User Count, Responsive Design, Visibility Controls, Logo Cache, Google Sheets.</li>
                    </ul>
                </li>
            </ul> `,
        toastLoadFileFirst: "Please upload a file first",
        toastMatchNotFound: "Match ID not found:",
        toastLoaded: "Loaded ID:",
        toastSuccess: "Success",
        toastSwapped: "Teams swapped",
        toastNoTextToCopy: "No text to copy",
        toastCopied: "Copied to clipboard",
        toastCopyFailed: "Copy failed",
        toastScoreReset: "Score reset",
        toastScore2Reset: "Score 2 reset",
        toastFullReset: "Scoreboard fully reset",
        toastCopiedSourceName: "Copied source name:",
        toastSaved: "Saved",
        toastKeybindsSaved: "Keybind saved!",
        toastActionSaved: "Action button settings saved! (Source Control)",
        toastColorsCleared: "Team color memory cleared!",
        toastObsError: "Failed to connect to OBS",
        toastActionControlFailed: "Failed to control source:",
        toastInvalidTime: "Invalid time format. Please check minutes and seconds (0-59).",
        toastTimeSet: "Start time has been set and updated.",
        logoCacheTitle: "Logo Cache (Dock UI Display)",
        logoCacheDesc: "Drop image files here (PNG/JPG) to enable them to display on the Dock UI without OBS file restrictions. File name (without extension) is the Logo Key.",
        logoDropZoneText: "Drag and Drop Logo Files here",
        logoCacheListTitle: "Cached Logos:",
        logoCacheEmpty: "No logos are currently cached.",
        logoCacheSaved: "Logo cached:",
        toastCacheSaveFailed: "Failed to save logo to cache!",
        clearCache: "Clear Logo Cache",
        toastCacheCleared: "Logo Cache cleared!",
        logoCacheSummary: "Import Summary:",
        logoCacheSuccess: "Success:",
        logoCacheFailed: "Failed:",
        logoCacheTotal: "Total Cached:",

        // NEW STRINGS FOR V2.9
        mobileControlTitle: "Mobile Remote Control (OBSScore)",
        mobileControlDesc: "Control your scoreboard from anywhere via smartphone.",
        createRoom: "Create Room",
        roomName: "Room Name",
        roomId: "Room ID",
        scanQr: "Scan QR to Connect",
        waitingConnection: "Waiting for connection...",
        connectedDevice: "Connected Device:",
        disconnect: "Disconnect",
        openMobileApp: "Open Mobile Web App",
        remoteStatus: "Status:",
        remoteStatusWait: "Standby",
        remoteStatusReady: "Ready to pair",
        remoteStatusConnected: "Connected",
        dataSourceTitle: "Data Source Configuration",
        dsExcel: "Excel File (Offline)",
        dsGoogleSheet: "Google Sheet (Online)",
        confirm: "Confirm",
        toastGoogleSheetSuccess: "Google Sheet Loaded Successfully!",
        toastGoogleSheetError: "Failed to load Google Sheet. Check URL or permission.",
        loadFromGoogleSheet: "Fetch / Reload GS",
        labelCount: "Label Count:",
        dsExcelGuide: "<strong>Excel Guide:</strong> Ensure your file uses these columns logic. You can copy the headers below. (Unwanted columns can be deleted)",
        dsColumnList: "MatchID, LogoA, TeamA, LogoB, TeamB, label1, label2, label3, label4, label5",
        dsCopyColumns: "Copy Columns",
        dsGoogleSheetGuide: "<strong>Google Sheets Guide:</strong><br>1. Click <strong>Share</strong> > General Access > <strong>Anyone with the link</strong>.<br>2. Click <strong>Copy link</strong>.<br>3. Paste the link below.<br>4. Go back to main screen > Click <strong>Load/Fetch</strong> > Select Match ID.",
    },
    // ภาษาไทย
    th: {
        appTitle: "โปรแกรมควบคุมสกอร์บอร์ดฟุตบอล - V2.9.6.3 (OBSScore)",
        excel: "Excel",
        matchId: "ID:",
        load: "โหลด",
        teamA: "ทีม A",
        teamB: "ทีม B",
        edit: "แก้ไข",
        editHint: "แก้ไขชื่อ หรือขึ้นบรรทัดใหม่ด้วยการใส่ /",
        ok: "ตกลง",
        label1: "Label 1 (รอบแข่ง)",
        label2: "Label 2 (คู่ที่)",
        label3: "Label 3 (สนาม)",
        label4: "Label 4 (รุ่น)",
        label5: "Label 5 (เวลา)",
        swap: "สลับฝั่ง",
        reset: "รีเซ็ต",
        fullReset: "รีเซ็ต",
        score2Label: "ฟาวล์/แต้ม 2",
        hide: "ซ่อน",
        show: "แสดง",
        score2VisibilityGroup: "ควบคุมการแสดงผลคะแนน 2",
        swapCardVisibility: "ควบคุมการแสดงผล Card สลับฝั่ง",
        actionCardVisibility: "ควบคุมการแสดงผล Action Buttons",
        visibilityTitle: "ควบคุมการแสดงผล Card",
        resetKeybinds: "รีเซ็ตคีย์ลัด",
        resetColors: "ล้างหน่วยความจำสีทีม",
        half: "ครึ่ง",
        injuryTime: "ทดเวลา",
        countdown: "นับถอยหลัง",
        countdownHint: "ตัวนับเวลาถอยหลัง",
        resetToZeroHint: "รีเซ็ตเวลาเป็น 00:00",
        resetToStartHint: "รีเซ็ตตามเวลาที่ตั้งค่า",
        settings: "ตั้งค่า",
        copy: "ข้อความ",
        help: "วิธีใช้",
        donate: "สนับสนุน",
        footerAppName: "OBS Dock UI Scoreboard",
        changelog: "อัปเดตเวอร์ชัน 2.9.5.4",
        
        // Sport Graphics Translation Keys (Thai)
        sportTabBtn: "🎨 กราฟิกกีฬา",
        sportSettingsTitle: "🎨 ตั้งค่ากราฟิกกีฬา",
        enableSportGraphics: "เปิดใช้งานกราฟิกกีฬา",
        enableSportGraphicsDesc: "เปิดใช้งานระบบซิงค์แต้มและกราฟิกถ่ายทอดสด",
        activeSportSelectLabel: "🏆 เลือกประเภทกีฬา",
        footballSettingsTitle: "⚽ กราฟิกฟุตบอล",
        showFbTimerLabel: "แสดงตัวจับเวลา (Show Timer)",
        showFbHalfLabel: "แสดงครึ่งเวลา (Show Half)",
        boxingSettingsTitle: "🥊 ตั้งค่ากราฟิกมวย",
        leftBoxerTitle: "ป้ายชื่อฝั่งซ้าย (Left Boxer)",
        rightBoxerTitle: "ป้ายชื่อฝั่งขวา (Right Boxer)",
        boxerHudSizesTitle: "📐 ขนาดป้ายนักมวย & โลโก้ทีม",
        boxerNamePanelWidth: "ความกว้างช่องชื่อ (Width px)",
        boxerNamePanelHeight: "ความสูง HUD (Height px)",
        boxerNameFontSize: "ขนาดตัวอักษรชื่อทีม (Font Size px)",
        showTeamLogosLabel: "แสดงโลโก้/ธงทีม A และ B",
        centerTimerPanelTitle: "⏱️ บอร์ดเวลาหลัก (Timer Panel)",
        centerTimerBgColor: "สีพื้นหลังเวลา (Center BG)",
        centerTimerTextColor: "สีตัวเลขเวลา (Timer Text)",
        centerTimerFontSize: "ขนาดตัวอักษรเวลาหลัก (Font Size px)",
        bottomDetailPanelTitle: "🏷️ ป้ายข้อมูลด้านล่าง (Label 1)",
        showLabel1Label: "แสดงป้ายรายละเอียด Label 1",
        label1SourceLabel: "แหล่งข้อมูลของป้าย 1",
        label1SourceAuto: "ดึงข้อมูลอัตโนมัติ (Auto-Pull)",
        label1SourceCustom: "พิมพ์ข้อความเอง (Custom Input)",
        label1CustomTextLabel: "พิมพ์ข้อความที่ต้องการแสดง",
        label1PanelWidth: "ความกว้างป้าย 1 (Width px)",
        label1FontSize: "ขนาดตัวอักษร (Font Size px)",
        label1BgColor: "สีพื้นหลังป้าย 1 (BG Color)",
        label1TextColor: "สีข้อความป้าย 1 (Text Color)",
        roundsEventLogoTitle: "🏆 จุดนับยก & โลโก้รายการ",
        eventLogoHeight: "ความสูงโลโก้รายการ (Height px)",
        eventHeaderBgColor: "สีพื้นหลังยก/โลโก้ (Header BG)",
        roundDashWidth: "ความกว้างขีดยก (Dash Width px)",
        roundDashHeight: "ความสูงขีดยก (Dash Height px)",
        roundDashActiveColor: "สียกปัจจุบัน (Active Dash)",
        roundDashInactiveColor: "สียกทั่วไป (Inactive Dash)",
        autoHideBoxingTitle: "⏱️ ซ่อนอัตโนมัติ (Auto Hide Boxing)",
        autoHideEnabledLabel: "เปิดใช้งาน Auto Hide เมื่อเวลาใกล้หมด",
        autoHideSecondsLabel: "ซ่อนเมื่อเวลาเหลือน้อยกว่าหรือเท่ากับ (วินาที)",
        customOverlayColorsTitle: "🎨 ปรับแต่งสีกราฟิก",
        colorActiveScoreLabel: "Active Score BG",
        colorActiveScoreTextLabel: "Active Score Text",
        colorSetsBgLabel: "Sets/Fouls BG",
        colorSetsTextLabel: "Sets/Fouls Text",
        colorLogoBgLabel: "Logo Area BG",
        colorTextLabel: "General Text",
        colorServeLabel: "Serve Indicator",
        eventLogoFileLabel: "🖼️ โลโก้รายการ (Event Logo)",
        customFontsTitle: "✍️ จัดการแบบอักษร (Custom Fonts)",
        teamNamesFontTitle: "Team Names Font",
        fontSourceLabel: "แหล่งที่มา / Font Source:",
        fontPresetLabel: "เลือก Preset:",
        fontCustomNameLabel: "ชื่อฟอนต์ในเครื่อง (Custom Font Family Name):",
        fontUploadLabel: "อัปโหลดไฟล์ฟอนต์ (.ttf, .otf, .woff, .woff2):",
        scoresNumbersFontTitle: "ฟอนต์ตัวเลขคะแนน / Scores & Numbers Font",
        setPointLabel: "🎯 Set Point",
        finalSetPointLimitLabel: "🎯 Final Set Point Limit",
        setHistoryTitle: "📋 Set History",
        finishSetBtn: "🏁 Finish Set",
        resetMatchBtn: "🔄 Reset Match",
        obsIntegrationTitle: "🎬 OBS Integration",
        mainScoreObsBtn: "🎬 Main Score",
        historyObsBtn: "🎬 History",
        boxingScoreObsBtn: "🥊 Boxing Score Overlay",

        detailsTitle: "ตั้งค่า",
        detailsDesc: "ตั้งค่าทั่วไปด้านล่าง",
        tagsTitle: "Tags ที่ใช้งานได้สำหรับข้อความประกาศ",
        keybindsTitle: "ตั้งค่าคีย์ลัด (Keyboard Shortcuts)",
        keybindsListLabel: "รายการ",
        clear: "ล้างค่า",
        // START: CHANGED FOR SOURCE CONTROL
        actionSettingsTitle: "ตั้งค่า Action Button (OBS และ PlayGroup)",
        actionSettingsDesc: "สำหรับ Source ให้กำหนด Source/Group และ Target Scene (ว่าง = Scene ปัจจุบัน, * = ทุก Scene) สำหรับ PlayGroup ให้เลือก Show, Hide หรือ Toggle แล้วเลือก Group ❤️ ของ PlayGroup ที่ปุ่มนี้จะสั่ง โดยไม่ใช้ช่อง Source และ Scene",
        actionSettingsName: "ชื่อปุ่ม",
        actionSettingsColor: "สี",
        actionSettingsHeight: "ความสูง (px)",
        actionSettingsSource: "ชื่อ Source/Group",
        actionSettingsScene: "Target Scene (ว่าง / * / ชื่อ)",
        actionSettingsAction: "Action",
        actionSettingsPlayGroupAction: "คำสั่ง PlayGroup / PlayScore",
        actionSettingsPlayGroupUnavailable: "ไม่พบปลั๊กอิน/คำสั่ง PlayGroup โปรดตรวจสอบว่าติดตั้ง PlayGroup และเชื่อมต่อ OBS WebSocket แล้ว",
        actionSettingsPlayGroupNamePlaceholder: "ชื่อ Group ของ PlayGroup (จำเป็น)",
        actionSettingsAuto: "อัตโนมัติ: เหลือกี่วินาที",
        timerRulesTitle: "ทำงานอัตโนมัติเมื่อเวลาเหลือ",
        timerRulesHint: "ทำงานเมื่อเปิดนับถอยหลังและเวลากำลังเดิน จะสั่ง 1 ครั้งตอนเวลาลดถึงจำนวนวินาทีที่ตั้ง",
        timerRuleAdd: "เพิ่ม",
        timerRuleSeconds: "วินาที",
        timerRuleTarget: "เป้าหมาย",
        timerRuleAction: "คำสั่ง",
        timerRuleSource: "OBS Source",
        timerRuleSourceName: "ชื่อ Source",
        timerRuleGroupName: "ชื่อ Group ของ PlayGroup",
        timerRuleDelete: "ลบรายการนี้",
        actionSettingsAutoOff: "ปิด",
        actionSettingsAutoHint: "กดปุ่ม Action นี้เองเมื่อนับถอยหลังเหลือตามจำนวนวินาทีนี้ เว้นว่าง = ปิด",
        actionSettingsPlayScoreUnavailable: "ไม่พบปลั๊กอิน PlayScore โปรดตรวจสอบว่าติดตั้ง PlayScore และเชื่อมต่อ OBS WebSocket แล้ว",
        actionSettingsPlayScoreGraphicPlaceholder: "ชื่อกราฟิก (ว่าง = กราฟิกปัจจุบัน)",
        actionSettingsPlayGroupNameRequired: "กรุณาใส่ชื่อ Group ของ PlayGroup ให้ปุ่มนี้",
        actionSettingsPlayGroupAllGroups: "ทุก Group ใน Scene",
        actionSettingsPlayGroupNotFound: "ไม่พบ Group ของ PlayGroup:",
        actionSettingsPlayGroupNoGroup: "Scene ปัจจุบันไม่มี Group ของ PlayGroup",
        actionSettingsEditSave: "แก้ไข/บันทึก",
        // END: CHANGED FOR SOURCE CONTROL
        keybindsList: [
            { id: "scoreA_plus", label: "+ คะแนน A (หลัก)", default: "" },
            { id: "scoreA_minus", label: "- คะแนน A (หลัก)", default: "" },
            { id: "scoreB_plus", label: "+ คะแนน B (หลัก)", default: "" },
            { id: "scoreB_minus", label: "- คะแนน B (หลัก)", default: "" },
            { id: "score2A_plus", label: "+ คะแนน A (รอง)", default: "" },
            { id: "score2A_minus", label: "- คะแนน A (รอง)", default: "" },
            { id: "score2B_plus", label: "+ คะแนน B (รอง)", default: "" },
            { id: "score2B_minus", label: "- คะแนน B (รอง)", default: "" },
            { id: "timer_playpause", label: "เริ่ม/หยุด เวลา", default: "" },
            { id: "timer_resetstart", label: "รีเซ็ตไปเวลาเริ่มต้น", default: "" },
            { id: "timer_togglehalf", label: "สลับครึ่งเวลา", default: "" },
            { id: "full_reset", label: "รีเซ็ตทั้งหมด", default: "" },
        ],
        tagsList: [
            { code: '&lt;TeamA&gt;', desc: 'ชื่อทีม A' },
            { code: '&lt;TeamB&gt;', desc: 'ชื่อทีม B' },
            { code: '&lt;score_team_a&gt;', desc: 'คะแนนทีม A' },
            { code: '&lt;score_team_b&gt;', desc: 'คะแนนทีม B' },
            { code: '&lt;score2_team_a&gt;', desc: 'คะแนน 2 ทีม A (ฟาวล์/แต้ม)' },
            { code: '&lt;score2_team_b&gt;', desc: 'คะแนน 2 ทีม B (ฟาวล์/แต้ม)' },
            { code: '&lt;time_counter&gt;', desc: 'เวลาปัจจุบัน (MM:SS)' },
            { code: '&lt;label1&gt;', desc: 'ข้อความ Label 1 (รอบแข่ง เช่น รอบแรก / รอบ 16 ทีม)' },
            { code: '&lt;label2&gt;', desc: 'ข้อความ Label 2 (คู่ที่ของแต่ละรอบ เช่น คู่ที่ 1)' },
            { code: '&lt;label3&gt;', desc: 'ข้อความ Label 3 (สนาม เช่น สนามที่ 1)' },
            { code: '&lt;label4&gt;', desc: 'ข้อความ Label 4 (รุ่นการแข่งขัน เช่น รุ่นประชาชน)' },
            { code: '&lt;label5&gt;', desc: 'ข้อความ Label 5 (เวลาแข่งขัน เช่น 14:00)' },
            { code: '&lt;LabelAll&gt;', desc: 'ข้อความรวม LabelAll' },
        ],
        save: "บันทึก",
        // V2.9.2 Settings Tabs
        settingsTabGeneral: "📝 ประกาศ",
        settingsTabLabelAll: "🏷️ LabelAll",
        settingsTabActions: "🎮 ปุ่ม",
        settingsTabKeybinds: "⌨️ คีย์ลัด",
        settingsTabVisibility: "👁️ แสดงผล",
        settingsTabTimer: "⏱️ เวลา",
        settingsTimerTitle: "ตั้งค่าเวลา",
        timerSettingsHint: "ตั้งค่าเวลา",
        settingsTabData: "📊 ข้อมูล",
        labelAllTitle: "จัดการรูปแบบข้อความ LabelAll (OBS Text)",
        labelAllDesc: "กำหนดแพทเทิร์นรวมข้อความ Label เพื่อส่งไปยัง Text Source ใน OBS ชื่อ LabelAll โดยอัตโนมัติ",
        labelAllCreateSource: "สร้าง Source ใน OBS",
        labelAllPatternTitle: "แพทเทิร์นข้อความ (Pattern / Template):",
        labelAllQuickInsert: "แท็กด่วน (คลิกเพื่อแทรก):",
        labelAllPresets: "Preset แนะนำ:",
        labelAllPreview: "ตัวอย่างข้อความที่ออก OBS (Live Preview):",
        labelAllDirectEdit: "แก้ไขข้อความในแต่ละ Label โดยตรง:",
        labelAllSaveAndSend: "บันทึกและส่งไป OBS",
        labelAllResetPattern: "รีเซ็ตแพทเทิร์นเริ่มต้น",
        toastLabelAllSaved: "บันทึกแพทเทิร์น LabelAll และส่งไปยัง OBS เรียบร้อยแล้ว!",
        toastLabelAllSourceCreated: "สร้าง Source 'LabelAll' ใน OBS สำเร็จ!",
        // V2.9.2 Confirm Dialog
        confirmResetTitle: "ยืนยันการรีเซ็ตทั้งหมด",
        confirmResetMsg: "จะรีเซ็ตคะแนน, เวลา, ครึ่ง, ทดเวลา ทั้งหมด คุณแน่ใจหรือไม่?",
        confirmYes: "ใช่ รีเซ็ตทั้งหมด",
        confirmNo: "ยกเลิก",
        // V2.9.2 Color Count
        colorCount: "จำนวนสีทีม:",
        colorCount1: "1 สี",
        colorCount2: "2 สี",
        // V2.9.2 Timer State
        timerRunning: "กำลังเดิน",
        timerPaused: "หยุด",
        // V2.9.2 OBS Source Creation
        createObsSources: "สร้าง Source อัตโนมัติใน OBS",
        createObsSourcesDesc: "สร้าง Text & Color sources ที่จำเป็นทั้งหมดใน Scene ปัจจุบันของ OBS โดยอัตโนมัติ",
        toastSourcesCreated: "สร้าง OBS sources ทั้งหมดสำเร็จ!",
        toastSourcesPartial: "บาง source มีอยู่แล้ว สร้างที่เหลือสำเร็จ",
        toastSourcesFailed: "สร้าง sources ไม่สำเร็จ ตรวจสอบการเชื่อมต่อ OBS",
        // V2.9.2 Help
        helpStep4: "4. ใช้ปุ่ม <i class='fas fa-cog'></i> ตั้งค่า เพื่อปรับ action buttons, คีย์ลัด, การแสดงผล, และแหล่งข้อมูล",
        helpStep5: "5. ใช้ปุ่ม <i class='fas fa-mobile-alt'></i> มือถือ เพื่อควบคุมผ่านสมาร์ทโฟน",
        helpStep6: "6. คลิกปุ่ม <strong>'สร้าง Source อัตโนมัติ'</strong> ด้านล่างเพื่อสร้าง sources ทั้งหมดใน OBS อัตโนมัติ",
        // V2.9.2 Donate
        donateShopee: "Shopee (Affiliate)",
        donateDesc: "โปรแกรมนี้แจกฟรี! ขอขอบคุณทุกท่านที่สนับสนุน",
        donateShopeeDesc: "สนับสนุนผมด้วยการซื้อของใน Shopee ผ่านลิ้งค์ Affiliate นี้",
        donateEasyDonateDesc: "ทางเลือกอื่น: สนับสนุนผ่าน EasyDonate",
        donateSponsorTitle: "สนับสนุนผู้พัฒนา",
        donateClose: "ปิด",
        // V2.9.2 Visibility extras
        visExtraTimeBtns: "ปุ่มทดเวลา",
        visResetToStart: "รีเซ็ตไปเวลาเริ่มต้น",
        visSetTimeBtn: "ปุ่มตั้งเวลา",
        visCountdown: "นับถอยหลัง",
        visControlTitle: "แสดง/ซ่อนปุ่มเวลา",
        maxHalvesLabel: "จำนวนครึ่งเวลาสูงสุด:",
        halfStyleLabel: "รูปแบบครึ่งเวลา:",
        halfStyleCustom: "ระบุรูปแบบเอง",
        customHalfFormatLabel: "รูปแบบกำหนดเอง (คั่นด้วยจุลภาค ,):",
        visUndoHalf: "ปุ่มย้อนครึ่งเวลา",
        halfIndicatorSettingsTitle: "ตั้งค่าครึ่งเวลาแอนิเมชัน (Overlay)",
        indicatorTypeLabel: "รูปแบบ:",
        indicatorTypeDot: "จุด (Dots)",
        indicatorTypeDash: "ขีด (Dashes)",
        indicatorDirectionLabel: "แนวการแสดงผล:",
        indicatorDirectionHoriz: "แนวนอน (Horizontal)",
        indicatorDirectionVert: "แนวตั้ง (Vertical)",
        indicatorWidthLabel: "ความยาว/ความกว้าง (px):",
        indicatorHeightLabel: "ความสูง (px):",
        indicatorGapLabel: "ความห่าง (px):",
        indicatorRadiusLabel: "ความโค้งมน (px):",
        indicatorActiveColorLabel: "สีจุดทำงานอยู่:",
        indicatorInactiveColorLabel: "สีจุดที่ยังไม่ทำงาน:",
        createIndicatorObsBtn: "สร้าง Source ใน OBS",
        copyLinkBtn: "คัดลอกลิงก์",
        close: "ปิด",
        saveAndUpdate: "บันทึกและอัปเดต",
        helpTitle: "วิธีการใช้งาน",
        helpWebSocket: "<strong>การเตรียมความพร้อม:</strong> เปิดใช้งาน <strong>OBS WebSocket</strong> ในโปรแกรม OBS (Tools > WebSocket Server Settings) <br>ตั้งค่า Port: <code>4455</code> | <strong>นำติ๊กถูกออกที่ 'Enable Authentication'</strong>",
        helpStep1: "1. กดปุ่ม <i class='fas fa-folder-open'></i> เพื่อตั้งค่าที่อยู่โฟลเดอร์โลโก้ (ค่าเริ่มต้นคือ <code>C:/OBSAssets/logos</code>) **คุณต้องกดปุ่ม แก้ไข ใน Popup เพื่อเปลี่ยนและบันทึกที่อยู่**",
        helpStep2: "2. กดปุ่ม <i class='fas fa-file-excel'></i> Excel หรือ Google Sheet เพื่อเลือกแหล่งข้อมูล",
        helpStep3: "3. เลือก Match ID ที่ต้องการ แล้วกด <i class='fas fa-check'></i> Load",
        sourcesTitle: "OBS Sources ที่ต้องมี (คลิกเพื่อคัดลอก)",
        selectMatchId: "เลือก Match ID",
        loadBtn: "โหลดข้อมูล",
        // V2.9.2 Welcome Sponsor
        donateFreeMsg: "โปรแกรมนี้แจกฟรี! ขอขอบคุณทุกท่านที่สนับสนุน",
        donateShopeeMsg: "คุณสามารถสนับสนุนผมด้วยการซื้อของใน Shopee ผ่านลิ้งค์ Affiliate นี้ได้",
        donateShopeeAlt: "QR Code สำหรับ Shopee ของ Jamornz",
        donateAltTitle: "ทางเลือกอื่นในการสนับสนุน",
        donateEasyDonateMsg: "สนับสนุนผ่าน EasyDonate",
        dsExcelGuide: "<strong>คำแนะนำ Excel:</strong> ตรวจสอบว่าไฟล์มีคอลัมน์ตามนี้ (สามารถคัดลอกไปวางได้ / คอลัมน์ที่ไม่ใช้ลบออกได้)",
        dsColumnList: "MatchID, LogoA, TeamA, LogoB, TeamB, label1, label2, label3, label4, label5",
        dsCopyColumns: "คัดลอกชื่อคอลัมน์",
        dsGoogleSheetGuide: "<strong>คำแนะนำ Google Sheets:</strong><br>1. กดปุ่ม <strong>แชร์ (Share)</strong> > การเข้าถึงทั่วไป > เลือก <strong>ทุกคนที่มีลิ้งค์ (Anyone with the link)</strong><br>2. กด <strong>คัดลอกลิ้งค์ (Copy link)</strong><br>3. นำลิ้งค์มาวางในช่องด้านล่าง<br>4. กลับไปหน้าหลัก > กดปุ่ม <strong>โหลดข้อมูล</strong> > เลือก Match ID",
        sourcesList: [
            { code: 'Color_Team_A', type: 'Color Source', desc: 'สีทีม A (สีหลัก)' },
            { code: 'Color_Team_B', type: 'Color Source', desc: 'สีทีม B (สีหลัก)' },
            { code: 'Color_Team_A_2', type: 'Color Source', desc: 'สีทีม A (สีรอง)' },
            { code: 'Color_Team_B_2', type: 'Color Source', desc: 'สีทีม B (สีรอง)' },
            { code: 'logo_team_a', type: 'Image Source', desc: 'โลโก้ทีม A' },
            { code: 'logo_team_b', type: 'Image Source', desc: 'โลโก้ทีม B' },
            { code: 'name_team_a', type: 'Text (GDI+)', desc: 'ชื่อทีม A' },
            { code: 'name_team_b', type: 'Text (GDI+)', desc: 'ชื่อทีม B' },
            { code: 'score_team_a', type: 'Text (GDI+)', desc: 'คะแนนทีม A (หลัก)' },
            { code: 'score_team_b', type: 'Text (GDI+)', desc: 'คะแนนทีม B (หลัก)' },
            { code: 'score2_team_a', type: 'Text (GDI+)', desc: 'คะแนน 2 ทีม A (ฟาวล์/แต้ม)' },
            { code: 'score2_team_b', type: 'Text (GDI+)', desc: 'คะแนน 2 ทีม B (ฟาวล์/แต้ม)' },
            { code: 'label_1', type: 'Text (GDI+)', desc: 'ข้อความ Label 1' },
            { code: 'label_2', type: 'Text (GDI+)', desc: 'ข้อความ Label 2' },
            { code: 'label_3', type: 'Text (GDI+)', desc: 'ข้อความ Label 3' },
            { code: 'label_4', type: 'Text (GDI+)', desc: 'ข้อความ Label 4' },
            { code: 'label_5', type: 'Text (GDI+)', desc: 'ข้อความ Label 5' },
            { code: 'LabelAll', type: 'Text (GDI+)', desc: 'ข้อความรวม LabelAll ตามแพทเทิร์นที่กำหนด' },
            { code: 'half_text', type: 'Text (GDI+)', desc: 'ครึ่งเวลา' },
            { code: 'time_counter', type: 'Text (GDI+)', desc: 'ตัวนับเวลา' },
            { code: 'injury_time_text', type: 'Text (GDI+)', desc: 'ทดเวลาบาดเจ็บ (+1)' },
        ],
        understand: "เข้าใจแล้ว",
        donateTitle: "ร่วมสนับสนุน",
        donateThai: "สำหรับคนไทย (ขึ้น Scoreboard)",
        donateForeign: "สำหรับนอกประเทศไทย",
        timeSettingsTitle: "ตั้งเวลาเริ่มต้น",
        timeSettingsMinutes: "นาที",
        timeSettingsSeconds: "วินาที",
        logoPathTitle: "ที่อยู่โฟลเดอร์โลโก้ & Cache",
        logoPathDesc: "ที่อยู่โฟลเดอร์โลโก้ OBS ปัจจุบันคือ:",
        logoPathHint: "ตั้งค่าที่อยู่โฟลเดอร์โลโก้",
        changelogTitle: "ประวัติการอัปเดต",
        changelogContent: `
            <ul class="changelog-list">
                <li>
                    <h5>เวอร์ชัน 2.9.6.3</h5>
                    <ul>
                        <li><strong>สกอร์สดเข้า TournamentManager:</strong> ส่งสกอร์ จุดโทษ ครึ่ง และเวลาให้ระหว่างแข่ง ผลจะบันทึกเมื่อกด "ยืนยันคะแนน" เท่านั้น</li>
                        <li><strong>รายการบน jamornz.com:</strong> ปุ่มยืนยันคะแนนบันทึกผลจบและจุดโทษขึ้นเว็บได้แล้ว รีเซ็ต Dock เพื่อเริ่มคู่ใหม่ ผลที่บันทึกไว้ไม่เปลี่ยน</li>
                        <li><strong>เปลี่ยน Match ID ระหว่างเวลาเดิน:</strong> เวลา ครึ่ง และทดเวลาเดินต่อ ไม่รีเซ็ต</li>
                    </ul>
                </li>
                <li>
                    <h5>เวอร์ชัน 2.9.6.2</h5>
                    <ul>
                        <li><strong>กรอกทีมเอง:</strong> กดที่ชื่อทีมเพื่อพิมพ์ชื่อ กดที่โลโก้เพื่อเลือกรูป</li>
                        <li><strong>คลังทีม:</strong> จำชื่อ โลโก้ และสีเสื้อของทุกทีมที่กรอก กดปุ่มรายการบนการ์ดทีมเพื่อเลือก</li>
                    </ul>
                </li>
                <li>
                    <h5>เวอร์ชัน 2.9.6.1</h5>
                    <ul>
                        <li><strong>สีที่ 3 ของทีม:</strong> ปุ่มเฟือง (ตั้งค่าทีม) → "สีที่ 3" ลาย 3 สีใช้สีนี้ ถ้าไม่ตั้งจะใช้สีรองแทน</li>
                        <li><strong>ลายเสื้อเพิ่ม 16 แบบ</strong> (รวม 44 แบบ) เน้นแนวตั้งและลาย 3 สี</li>
                        <li><strong>Source ลายเสื้อ:</strong> สร้าง Source → สีและโลโก้ ได้สีและลายเสื้อของทีมเป็นกรอบเต็ม รูปเสื้อ หรือแถบแนวตั้ง เปลี่ยนตาม Dock ทันที</li>
                        <li><strong>Tournament Manager:</strong> คู่ที่เสมอ บันทึกผลจุดโทษจากแผงยิงจุดโทษ คู่ที่ชนะในเวลา บันทึกแค่คะแนนหลัก · ดึงข้อมูลใหม่แล้ว Match ID ไม่กลับไป 1</li>
                        <li><strong>YouTube:</strong> กดเริ่มเวลาแล้วเตือน ถ้าคู่นี้ยังไม่ได้บันทึก YouTube</li>
                    </ul>
                </li>
                <li>
                    <h5>เวอร์ชัน 2.9.6.0</h5>
                    <ul>
                        <li><strong>แผนที่ 77 จังหวัด:</strong> ออนไลน์และอันดับ → Map ซูมได้ด้วยปุ่ม ล้อเมาส์ หรือบีบสองนิ้ว ลากเพื่อเลื่อน กดชื่อภาคเพื่อซูมไปภาคนั้น กดจังหวัดเพื่อดูรายชื่อ</li>
                        <li><strong>ปุ่ม +2 / +3:</strong> พื้นเข้ม ขอบเหลือง (+2) / ฟ้า (+3) มีขอบขาวรอบ ชัดบนทุกสีเสื้อ</li>
                        <li><strong>ออนไลน์และอันดับ</strong> อยู่บนสุดเสมอ ย้ายหรือซ่อนไม่ได้</li>
                        <li><strong>เบาลง:</strong> แผนที่โหลดเมื่อเปิดดูเท่านั้น (หน้า Dock เล็กลง 40%) ฟาวล์ฟุตซอลวาดใหม่เฉพาะตอนค่าเปลี่ยน</li>
                    
                        <li><strong>หน้าตาใหม่ (Pro):</strong> แผงเรียบขึ้น มีชื่อแต่ละส่วน และสีเน้นตามกีฬา เปลี่ยนกลับเป็น Sport หรือ Classic ได้ที่ ตั้งค่า → Display → ธีม</li>
                        <li><strong>แถบบน:</strong> กีฬาที่ใช้อยู่ ปุ่ม Source และตั้งค่า อยู่บนสุดตลอด</li>
                        <li><strong>เลือกกีฬา:</strong> แบ่งหมวด ฟุตบอล 11 / 7 คน, ฟุตซอล, บาส, บาส 3x3, วอลเลย์, ตะกร้อ, แบด, เทเบิลเทนนิส, มวย, สนุกเกอร์</li>
                        <li><strong>สร้าง Source แบ่งหมวด:</strong> ทีมและคะแนน, สีและโลโก้, เวลา, ข้อความแมตช์, กราฟิกสำเร็จรูป (HTML), ปลั๊กอิน บอกว่าอันไหนมีแล้ว และสร้างที่ขาดได้ทีเดียว</li>
                        <li><strong>ฟาวล์สะสมฟุตซอล:</strong> ทั้ง 2 ทีม DFK ตั้งแต่ฟาวล์ที่ 6 ส่งไป PlayScore</li>
                        <li><strong>ทดเวลา:</strong> ปุ่มข้าง + / − กดโชว์กราฟิกทดเวลาใน PlayScore</li>
                        <li><strong>หน้าตาตามกีฬา:</strong> เลือกกีฬาแล้วจัดกลุ่มและปุ่มคะแนนให้เข้ากับกีฬานั้น ปิดได้</li>
                        <li><strong>จัดหน้าเอง:</strong> เลื่อนกลุ่มขึ้นลง ซ่อนหรือแสดง บันทึกแยกตามกีฬา</li>
                        <li><strong>ออนไลน์และอันดับ:</strong> ออกแบบใหม่ อ่านง่ายใน Dock แคบ มีค้นหาและอันดับของคุณ</li>
                        <li><strong>ยิงจุดโทษ:</strong> บีบ Dock แคบแล้วไม่ล้น</li>
                    </ul>
                </li>
                <li>
                    <h5>เวอร์ชัน 2.9.5.9</h5>
                    <ul>
                        <li><strong>ทำงานอัตโนมัติเมื่อเวลาเหลือ:</strong> ในหน้าตั้งเวลา เลือกจำนวนวินาที แล้วสั่งซ่อน แสดง หรือสลับ PlayScore, Group ของ PlayGroup หรือ OBS Source ได้ขณะนับถอยหลัง</li>
                    </ul>
                </li>
                <li>
                    <h5>เวอร์ชัน 2.9.5.8</h5>
                    <ul>
                        <li><strong>ธีม Sport ใหม่ + รองรับ Dock แคบ:</strong> หน้าตาแบบงานถ่ายทอดกีฬา (สลับกลับแบบเดิมได้ที่ ตั้งค่า → แสดงผล → ธีม) และไม่มีปุ่มตกบรรทัดหรือล้นขอบเมื่อบีบ Dock แคบมาก</li>
                        <li><strong>รหัส 4 หลัก:</strong> ชื่อผู้ใช้ป้องกันด้วยรหัส 4 หลัก เข้าจากเครื่องไหนก็ได้ แม้ล้างแคชไปแล้ว</li>
                        <li><strong>สีเสื้อเอี้ยม:</strong> เลือกสีผ่านหน้าต่าง Popup มีสีให้เลือก 8 สี และเลือกสีเองได้</li>
                        <li><strong>สลับฝั่งคะแนน:</strong> ปุ่มสลับฝั่งบอกสถานะชัดเจนว่า ปกติ (A | B) หรือ สลับแล้ว (B | A)</li>
                        <li><strong>รีเซ็ต:</strong> รีเซ็ตทั้งหมดส่งค่าเข้า OBS ทีละขั้น เวลาและครึ่งเวลาใน OBS รีเซ็ตตามแน่นอน</li>
                        <li><strong>PlayGroup:</strong> ปุ่ม Action สั่ง Group ของ PlayGroup ตามชื่อได้</li>
                        <li>ปุ่มยืนยันคะแนนแสดงเฉพาะเมื่อเลือก Tournament Manager (Local) ปุ่ม LabelAll เล็กลง และย้าย Tab ตั้งค่า LabelAll เป็นลำดับที่ 3</li>
                        <li><strong>โลโก้ทีมจาก jamornz.com:</strong> เมื่อเชื่อมต่อ Dock จะเก็บโลโก้ทุกทีม (รวมโลโก้ที่ทีมอัปโหลดผ่านพอร์ทัล) ไว้ในเครื่อง และแสดงใน OBS ผ่าน Browser Source <code>logo_team_a_web</code> / <code>logo_team_b_web</code> สร้างได้ในคลิกเดียวที่หน้าตั้งค่า jamornz.com หรือหน้าต่างโลโก้</li>
                        <li><strong>หน้าทีม + คะแนนแบบใหม่:</strong> โลโก้ ชื่อทีม และคะแนนหลักรวมอยู่ในการ์ดเดียวของแต่ละทีม (สีตามสีทีม) ปุ่ม <strong>+</strong> อยู่บนและสูงกว่า ปุ่ม <strong>−</strong> เล็กอยู่ล่าง ปุ่ม ⚙️ มุมขวาบนของการ์ดใช้ตั้งสีหลัก สีรอง และเปิดสีเสื้อเอี้ยม ปุ่มสลับ / ย้อนกลับ / รีเซ็ต เป็นปุ่มเล็กอยู่ตรงกลางระหว่างสองทีม</li>
                        <li><strong>ลายเสื้อ 19 แบบ:</strong> ในหน้าต่าง ⚙️ เลือกลายเสื้อของแต่ละทีมได้ (ลายทางตั้ง ลายขวาง แถบเฉียง ครึ่งซีก ตาราง บั้ง V ลายพราง ฯลฯ) ใช้สีรองเป็นลาย และจำตามชื่อทีม สีรองแสดงเป็นแถบบน/ล่างของการ์ด ตัว VS ใหญ่และชัดขึ้น</li>
                        <li><strong>กราฟิกสนุกเกอร์:</strong> เลือก Snooker ในหน้าตั้งค่ากราฟิกกีฬา จะมีปุ่มลูก 1–7 ฟาวล์ +4 ถึง +7 นับเบรก เบรกสูงสุด แดงที่เหลือ และแต้มที่เหลือบนโต๊ะ กดจบเฟรมได้ (แต้ม = คะแนนหลัก, เฟรม = คะแนนรอง) กราฟิกใน OBS (<code>Snooker_Main_Score</code>) ปรับสีและการแสดงผลได้ทั้งหมด</li>
                    </ul>
                </li>
                <li>
                    <h5>เวอร์ชัน 2.9.5.7</h5>
                    <ul>
                        <li><strong>ยกระดับการตรวจจับเส้นทางโลโก้:</strong> รองรับทั้งชื่อไฟล์แบบสัมพัทธ์ (เช่น 01.png) และเส้นทางเต็ม (Absolute Path) ป้องกันปัญหาพาธซ้ำซ้อน</li>
                        <li><strong>รองรับไฟล์ตารางแบบ CSV:</strong> เพิ่มตัวเลือกเปิดไฟล์ .csv ได้โดยตรงจากปุ่มโหลดตาราง นอกเหนือจากไฟล์ Excel (.xlsx, .xls)</li>
                        <li><strong>ความเข้ากันได้กับระบบจัดการแข่งขัน:</strong> รองรับการดึงตารางแข่งแบบแยกสนาม (Field 1 / Field 2) จาก Tournament Manager ได้แม่นยำ 100%</li>
                    </ul>
                </li>
                <li>
                    <h5>เวอร์ชัน 2.9.5.6 Hotfix</h5>
                    <ul>
                        <li><strong>เพิ่มความเสถียรในการโหลดภาพเข้า OBS:</strong> ปรับให้การอัปเดตโลโก้ทำงานทีละรายการ ไม่ส่งภาพเดิมซ้ำ และเว้นช่วงระหว่างภาพ เพื่อลดปัญหา OBS/NVIDIA เด้งขณะโหลด Match ID</li>
                        <li>หากยังพบปัญหา กรุณาแจ้งมาทาง <a href="https://www.facebook.com/kh.jamorn" target="_blank" rel="noopener noreferrer">Facebook ส่วนตัว Jamornz</a></li>
                    </ul>
                </li>
                <li>
                    <h5>เวอร์ชัน 2.9.5.3</h5>
                    <ul>
                        <li>**ปรับรูปแบบชื่อครึ่งเวลา:** เพิ่มรูปแบบครึ่งเวลาสำเร็จรูป (Q1-Q4, 1-4, H1-H2, ครึ่งแรก-ครึ่งหลัง, Set 1-Set 4, Game 1-Game 2) และกำหนดชื่อเองได้ในส่วนตั้งค่า</li>
                        <li>**ปุ่มย้อนครึ่งเวลา (Undo Half):** เพิ่มปุ่มสำหรับย้อนกลับหรือสลับครึ่งเวลากลับหลังที่แถวปุ่มควบคุมหลัก</li>
                        <li>**ตัวเลือกแสดงปุ่มย้อนครึ่งเวลา:** เพิ่มเช็คบ็อกซ์ในตั้งค่าเพื่อเปิด/ปิดการแสดงผลปุ่มย้อนครึ่งเวลา</li>
                    </ul>
                </li>
                <li>
                    <h5>เวอร์ชัน 2.9.5.2</h5>
                    <ul>
                        <li>**ระบบคีย์ลัดอิสระตามแป้นพิมพ์:** ปุ่มคีย์ลัดทำงานได้ปกติทันทีแม้สลับภาษาแป้นพิมพ์เป็นภาษาไทยหรือภาษาอังกฤษ</li>
                        <li>**แก้บั๊กปุ่ม Spacebar:** แก้ไขปัญหาการบันทึกคีย์ลัด Spacebar ล้มเหลวเนื่องจากการตัดช่องว่าง (Trim) ทิ้ง</li>
                        <li>**ซิงค์เวลาทันที:** เมื่อเริ่มหรือหยุดเวลา ข้อมูลจะแสดงผลบน OBS และหน้าควบคุมมือถือทันทีโดยไม่ต้องรอดีเลย์ 1 วินาที</li>
                        <li>**ประหยัดข้อมูล Firebase:** ปรับปรุงระบบแสดงผู้ใช้ออนไลน์ให้เป็นแบบดึงข้อมูล (Polling) แทนเรียลไทม์ ลดการโหลดและประหยัดข้อมูลอินเทอร์เน็ตลงกว่า 95%</li>
                    </ul>
                </li>
                <li>
                    <h5>เวอร์ชัน 2.9.5</h5>
                    <ul>
                        <li>**ระบบหลายชนิดกีฬา:** เลือกตั้งค่าบาสเกตบอล, ฟุตบอล, สตรีทบอล, และแบดมินตัน เพิ่มเติมจากวอลเลย์บอล พร้อมการปรับเปลี่ยนการแสดงผลตามประเภทกีฬา</li>
                        <li>**ปุ่มคะแนนบาสเกตบอล:** เพิ่มปุ่มบวกแต้ม +1, +2, +3 สำหรับกีฬาบาสเกตบอล</li>
                        <li>**ปุ่มย้อนกลับ (Undo):** จัดเก็บประวัติการทำแต้ม และกดถอยคะแนนกลับได้ทันทีเมื่อใส่คะแนนผิดพลาด</li>
                        <li>**ปรับคอนทราสต์ตัวเลขแต้มอัตโนมัติ:** สีของตัวเลขคะแนนจะเปลี่ยนเป็นดำหรือขาวโดยอิงจากความสว่างของสีพื้นหลังทีมเพื่อให้มองเห็นได้ชัดเจน</li>
                        <li>**การแสดงประวัติการทำแต้ม (Point History):** เพิ่มหน้าแสดงประวัติการทำแต้มแยกต่างหากสำหรับใช้เป็น OBS Browser Source</li>
                        <li>**การแสดงผลตารางคะแนน (Display Table):** เพิ่มหน้าแสดงผลตารางคะแนนจาก Excel/Google Sheets โดยกำหนดคอลัมน์ ฟิลเตอร์ MatchID และสีสลับแถวได้อิสระ</li>
                        <li>**รองรับฟอนต์กำหนดเอง:** อัปโหลดไฟล์ฟอนต์เก็บในแคช (.ttf/.otf/.woff/.woff2) หรือพิมพ์ฟอนต์ในเครื่องเพื่อแสดงผลได้ทันที</li>
                    </ul>
                </li>
                <li>
                    <h5>เวอร์ชัน 2.9.2</h5>
                    <ul>
                        <li>**ตั้งค่า:** จัดเรียงเป็นแท็บ (ประกาศ, ปุ่ม, คีย์ลัด, แสดงผล, ข้อมูล) เข้าถึงง่ายขึ้น</li>
                        <li>**UI:** ปุ่มสีใหญ่ขึ้น, เลือกแสดง 1 หรือ 2 สี, สถานะ timer (เดิน/หยุด)</li>
                        <li>**UX:** ยืนยันก่อน full reset, Enter/Escape แก้ชื่อทีม, tooltips</li>
                        <li>**OBS:** สร้าง sources อัตโนมัติใน scene ปัจจุบันผ่าน WebSocket</li>
                        <li>**แก้บั๊ก:** Popup มัวใน OBS Dock, CSS syntax error, viewport meta, toast</li>
                        <li>**สนับสนุน:** หน้า donate/sponsor ออกแบบใหม่</li>
                    </ul>
                </li>
                <li>
                    <h5>เวอร์ชัน 2.9</h5>
                    <ul>
                        <li>จำนวนคนออนไลน์, Responsive, ซ่อน/แสดงปุ่มเสริม, Logo Cache, Google Sheets</li>
                    </ul>
                </li>
            </ul> `,
        toastLoadFileFirst: "โปรด Upload ไฟล์ก่อน",
        toastMatchNotFound: "ไม่พบ Match ID:",
        toastLoaded: "โหลด ID สำเร็จ:",
        toastSuccess: "สำเร็จ",
        toastSwapped: "สลับฝั่งทีมแล้ว",
        toastNoTextToCopy: "ไม่มีข้อความให้คัดลอก",
        toastCopied: "คัดลอกแล้ว",
        toastCopyFailed: "คัดลอกล้มเหลว",
        toastScoreReset: "รีเซ็ตคะแนนแล้ว",
        toastScore2Reset: "รีเซ็ตคะแนน 2 แล้ว",
        toastFullReset: "รีเซ็ตสกอร์บอร์ดทั้งหมดแล้ว",
        toastCopiedSourceName: "คัดลอกชื่อ Source แล้ว:",
        toastSaved: "บันทึกแล้ว",
        toastKeybindsSaved: "บันทึกคีย์ลัดแล้ว!",
        toastActionSaved: "บันทึกการตั้งค่า Action Button แล้ว! (ควบคุม Source)",
        toastColorsCleared: "ล้างหน่วยความจำสีทีมแล้ว!",
        toastObsError: "เชื่อมต่อ OBS ไม่สำเร็จ",
        toastActionControlFailed: "ส่งคำสั่งควบคุม Source ไม่สำเร็จ:",
        toastInvalidTime: "รูปแบบเวลาไม่ถูกต้อง กรุณาตรวจสอบนาทีและวินาที (0-59)",
        toastTimeSet: "ตั้งค่าและอัปเดตเวลาเริ่มต้นแล้ว",
        logoCacheTitle: "Logo Cache (การแสดงผล Dock UI)",
        logoCacheDesc: "ลากไฟล์โลโก้ (PNG/JPG) มาวางที่นี่เพื่อแสดงบน Dock UI โดยตรงเพื่อเลี่ยงข้อจำกัดด้านความปลอดภัยของไฟล์ในเบราบรเซอร์ ชื่อไฟล์ (ไม่ต้องใส่นามสกุล) จะเป็นชื่อ Key ของโลโก้",
        logoDropZoneText: "ลากและวางไฟล์โลโก้ที่นี่",
        logoCacheListTitle: "โลโก้ที่ถูก Cache ไว้:",
        logoCacheEmpty: "ไม่มีโลโก้ถูก Cache ไว้",
        logoCacheSaved: "บันทึกโลโก้ลง Cache แล้ว:",
        toastCacheSaveFailed: "บันทึกโลโก้ลง Cache ล้มเหลว!",
        clearCache: "ล้าง Logo Cache",
        toastCacheCleared: "ล้าง Logo Cache แล้ว!",
        logoCacheSummary: "สรุปการนำเข้า:",
        logoCacheSuccess: "สำเร็จ:",
        logoCacheFailed: "ล้มเหลว:",
        logoCacheTotal: "จำนวนโลโก้ใน Cache:",

        // NEW STRINGS FOR V2.8
        mobileControlTitle: "ควบคุมผ่านมือถือ (OBSScore Remote)",
        mobileControlDesc: "ควบคุมสกอร์บอร์ดผ่านอินเทอร์เน็ตด้วยมือถือ",
        createRoom: "สร้างห้อง",
        roomName: "ชื่อห้อง",
        roomId: "รหัสห้อง",
        scanQr: "สแกน QR Code เพื่อเชื่อมต่อ",
        waitingConnection: "กำลังรอการเชื่อมต่อ...",
        connectedDevice: "อุปกรณ์ที่เชื่อมต่อ:",
        disconnect: "ตัดการเชื่อมต่อ",
        openMobileApp: "เปิดหน้าเว็บมือถือ",
        remoteStatus: "สถานะ:",
        remoteStatusWait: "เตรียมพร้อม",
        remoteStatusReady: "รอการจับคู่",
        remoteStatusConnected: "เชื่อมต่อแล้ว",
        dataSourceTitle: "ตั้งค่าแหล่งข้อมูล (Data Source)",
        dsExcel: "ไฟล์ Excel (ออฟไลน์)",
        dsGoogleSheet: "Google Sheet (ออนไลน์)",
        confirm: "ยืนยันตกลง",
        toastGoogleSheetSuccess: "ดึงข้อมูลจาก Google Sheet สำเร็จ!",
        toastGoogleSheetError: "ดึงข้อมูลไม่สำเร็จ ตรวจสอบ URL หรือการแชร์",
        loadFromGoogleSheet: "ดึงข้อมูล GS",
        labelCount: "จำนวนป้าย:",
    },
};
