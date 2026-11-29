# Graph Report - SDC_GitHub  (2026-11-29)

## Corpus Check
- 281 files · ~251,698 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 7 file(s) not represented in the graph (top: (none) 5, .doc 1, .rules 1)

## Summary
- 1647 nodes · 4776 edges · 82 communities (76 shown, 6 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 28 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `4d7519e5`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- VenueDisplayView.jsx
- lanRelayConfig.js
- tournamentLogic.js
- doublesReferee.js
- csoRankingScraper.ts
- main.jsx
- translations.js
- AppMain.jsx
- TournamentPreRegSetup.jsx
- RegistrationAdminPanel.jsx
- PublicTournamentDirectory.jsx
- appSession.js
- createManualRegistration.ts
- pairing.ts
- react
- simple-dart-counter/package.json
- GameX01.jsx
- registerPlayer.ts
- TabletBoardQrPanel.jsx
- csoRanking.js
- OnlineVideoContainer.jsx
- OnlineHub.jsx
- with
- authz.ts
- submitTabletMatchUpdate.ts
- with
- steps
- ref_node_fs
- @testing-library/react
- functions/package.json
- index.ts
- tabletKioskLock.js
- ref_vitest
- onlineGamesService.js
- lanRelay.js
- doublesThrowOrder.js
- normalizeCompetitionType
- firebase-admin
- tournamentPreRegService.js
- TournamentBoardAssignment.jsx
- createLanStore
- compilerOptions
- ThemeContext.jsx
- unregisterPlayer.ts
- manifest.json
- TournamentBracketView.jsx
- eslint.config.js
- App.jsx
- drawRandomPairs.js
- pairingTransactions.test.ts
- scripts
- MatchStatsView.jsx
- MyPreRegTournamentsList.jsx
- preregStorage.js
- contextHelp.js
- uiResumeStorage.js
- preregTeamImport.js
- @playwright/test
- tabletMatchPatch.ts
- playerIdentity.js
- tabletCheckInTimeout.js
- dependencies
- AdminVirtualKeyboardContext.jsx
- GameCricket.jsx
- TournamentGroupsView.jsx
- vite.config.js
- groupParallelPlay.js
- matchKeepAlive.test.js
- openExternalUrl.js
- tournamentLogic.test.js
- calculateLiveTournamentEndPrediction
- appNavigation.js
- tournamentRemoteSync.test.js
- lazyScreen
- tabletBoardSchedule.js
- wsLite.js
- scripts
- HomeOnlineMenu.jsx
- @testing-library/jest-dom

## God Nodes (most connected - your core abstractions)
1. `AppMain()` - 135 edges
2. `react` - 83 edges
3. `lucide-react` - 53 edges
4. `translations` - 49 edges
5. `TournamentSetup()` - 43 edges
6. `RegistrationAdminPanel()` - 39 edges
7. `VenueDisplayView()` - 38 edges
8. `GameX01()` - 32 edges
9. `@testing-library/react` - 28 edges
10. `registerPlayer` - 26 edges

## Surprising Connections (you probably didn't know these)
- `buildDrawRankingSnapshot()` --indirect_call--> `compareTeamSeeds()`  [INFERRED]
  simple-dart-counter/src/utils/csoRanking.js → simple-dart-counter/src/utils/doublesSeeding.js
- `AppMain()` --calls--> `isTournamentBracketOnlyFormat()`  [EXTRACTED]
  simple-dart-counter/src/AppMain.jsx → simple-dart-counter/src/utils/tournamentLogic.js
- `TournamentBoardAssignment()` --calls--> `isTournamentBracketOnlyFormat()`  [EXTRACTED]
  simple-dart-counter/src/components/TournamentBoardAssignment.jsx → simple-dart-counter/src/utils/tournamentLogic.js
- `TournamentSetup()` --calls--> `isTournamentBracketOnlyFormat()`  [EXTRACTED]
  simple-dart-counter/src/components/TournamentSetup.jsx → simple-dart-counter/src/utils/tournamentLogic.js
- `TournamentSetup()` --calls--> `isTournamentGroupsThenBracketFormat()`  [EXTRACTED]
  simple-dart-counter/src/components/TournamentSetup.jsx → simple-dart-counter/src/utils/tournamentLogic.js

## Import Cycles
- None detected.

## Communities (82 total, 6 thin omitted)

### Community 0 - "VenueDisplayView.jsx"
Cohesion: 0.05
Nodes (99): BoardsGrid(), BracketMatchCard(), buildVenueDevMockDoc(), CallOverlay(), formatAvgValue(), formatBoardBadge(), formatRemainingLegPoints(), GROUP_DENSITY_RULES (+91 more)

### Community 1 - "lanRelayConfig.js"
Cohesion: 0.19
Nodes (24): LAN_ADMIN_TOKEN_KEY, LAN_DEFAULT_PORT, LAN_PATHS, LAN_STORAGE_KEY, SYNC_ADAPTER_METHODS, clearLanRelayConfig(), fetchLanRelayHealth(), generateLanAdminToken() (+16 more)

### Community 2 - "tournamentLogic.js"
Cohesion: 0.08
Nodes (53): resolveRefereePerson(), addStandingAvg(), assignMissingBracketBoards(), autoAssignBracketBoards(), autoAssignRoundBoards(), bracketFirstRoundSameGroup(), bracketHalfGroupCounts(), bracketHalfHasGroupCollision() (+45 more)

### Community 3 - "doublesReferee.js"
Cohesion: 0.19
Nodes (19): compareWorseFirst(), expandBusyIdsWithTeamMembers(), memberMatchAvg(), membersMapFromMatch(), memberTournamentAvg(), numOrNull(), pickRefereePeopleFromTeam(), pickRotatingRefereeFromTeam() (+11 more)

### Community 4 - "csoRankingScraper.ts"
Cohesion: 0.05
Nodes (46): CsoGender, CsoPlayer, CsoRankingDocId, CsoRankingPageMeta, CsoRankingPayload, CsoRankingUpdateResult, db, DOUBLES_RANKING_CONFIG (+38 more)

### Community 5 - "main.jsx"
Cohesion: 0.21
Nodes (9): AppErrorBoundary, BootCrashScreen(), updateSW, clearPwaCaches(), getStaleRecoveryCount(), installStaleAssetRecovery(), isLikelyStaleAssetError(), recoverFromStaleAssets() (+1 more)

### Community 6 - "translations.js"
Cohesion: 0.05
Nodes (54): qrcode.react, ContextHelpButton(), computePostMatchX01Stats(), emptyOnlinePlayerStats(), fillI18nTemplate(), PostMatchView(), sortLegMovesChrono(), PaymentQrModal() (+46 more)

### Community 7 - "AppMain.jsx"
Cohesion: 0.11
Nodes (40): ACTIVE_PREREG_STATUSES, AppMain(), AppMainWithProviders(), FlagIcon(), useAdminVirtualKeyboard(), useSetSyncAdapter(), GameCricket, MatchStatsView (+32 more)

### Community 8 - "TournamentPreRegSetup.jsx"
Cohesion: 0.15
Nodes (26): DateTimeLocalFields(), HOURS, joinDateTimeLocal(), MINUTES_BASE, splitDateTimeLocal(), PlaceSuggestField(), TournamentPreRegSetup(), createPreRegTournament() (+18 more)

### Community 9 - "RegistrationAdminPanel.jsx"
Cohesion: 0.17
Nodes (22): buildAdminTableRows(), FILTERS, formatConfirmedPairLine(), isRefundDue(), pairPayer(), pairSurname(), RegistrationAdminPanel(), registrationStatusLabel() (+14 more)

### Community 10 - "PublicTournamentDirectory.jsx"
Cohesion: 0.18
Nodes (18): BADGE_CLASS, BADGE_KEYS, formatStartsAt(), SCOPES, SORTS, TABS, TournamentCard(), VenueMapLink() (+10 more)

### Community 11 - "appSession.js"
Cohesion: 0.10
Nodes (30): appendLocalTournamentHistory(), clearSpectatorSession(), createDefaultTournamentDraft(), generatePin(), getBootUiResumeOnce(), getInitialTournamentBootstrapOnce(), getSkipUiResumePersist(), loadInitialState() (+22 more)

### Community 12 - "createManualRegistration.ts"
Cohesion: 0.10
Nodes (31): firebase-admin, assertTournamentAdmin(), buildVariableSymbol(), createManualRegistration, db, normalizeManualSource(), resolveStoredCsoPlayerId(), ACTIVE_PREREG_STATUSES (+23 more)

### Community 13 - "pairing.ts"
Cohesion: 0.15
Nodes (34): assertOpen(), assertPairingTournament(), confirmPair, db, declinePair, listAvailablePartners, newInviteToken(), requestPair (+26 more)

### Community 14 - "react"
Cohesion: 0.19
Nodes (14): react, LanRelayStatusPanel(), PlayerDuplicateModal(), RandomPairDrawPanel(), draft, formatGroupComposition(), parseRankingFromInput(), TournamentSetup() (+6 more)

### Community 15 - "simple-dart-counter/package.json"
Cohesion: 0.11
Nodes (24): autoprefixer, jsdom, postcss, tailwindcss, @types/react, @types/react-dom, vite, devDependencies (+16 more)

### Community 16 - "GameX01.jsx"
Cohesion: 0.15
Nodes (24): buildOnlineLegTransition(), DOUBLE_OUT_FINISH_VALUES, DOUBLE_OUT_IMPOSSIBLE_TOTAL, EditScoreModal(), fillI18nTemplate(), FinishDartsSelector(), GameX01(), getMinDartsToCheckout() (+16 more)

### Community 17 - "registerPlayer.ts"
Cohesion: 0.13
Nodes (23): newCancelToken(), canAttachGoogleUserToRegistration(), ClaimReason, normalizeEmail(), officialCsoId(), playerAuthUidOf(), playerEmailOf(), PlayerFields (+15 more)

### Community 18 - "TabletBoardQrPanel.jsx"
Cohesion: 0.20
Nodes (18): BoardGrid(), BoardQrModal(), TabletBoardQrPanel(), VenueTvLinkCard(), buildTabletBoardQrUrl(), ensureBoardAuthTokens(), generateBoardAuthToken(), isBoardOnline() (+10 more)

### Community 19 - "csoRanking.js"
Cohesion: 0.18
Nodes (21): CsoRankingUpdateButton(), CsoPlayerNameField(), cache, clearCsoRankingCache(), CSO_RANKING_FILES, CSO_RANKING_URLS, findCsoPlayerByName(), findCsoPlayerEntry() (+13 more)

### Community 20 - "OnlineVideoContainer.jsx"
Cohesion: 0.18
Nodes (16): firebase, OnlineVideo(), applyLocalMicToStream(), OnlineVideoContainer(), stopStream(), requireApp(), updateCsoRankingsNow(), ONLINE_GAMES_COLLECTION (+8 more)

### Community 21 - "OnlineHub.jsx"
Cohesion: 0.12
Nodes (25): GuestJoinPanel(), clampLegs(), HostSetupForm(), PublicGamesList(), WaitingRoom(), mapJoinError(), OnlineHub(), suggestGuestNameFromSettings() (+17 more)

### Community 22 - "with"
Cohesion: 0.08
Nodes (23): if, runs-on, steps, jobs, build_and_preview, name, on, permissions (+15 more)

### Community 23 - "authz.ts"
Cohesion: 0.18
Nodes (20): firebase-functions, dependencies, firebase-admin@^13.0.2, firebase-functions@^6.3.0, CALLABLE_PUBLIC, googleEmailOf(), googleUidOf(), hashCancelToken() (+12 more)

### Community 24 - "submitTabletMatchUpdate.ts"
Cohesion: 0.16
Nodes (18): db, RegisterPayload, registerTabletBoardOnline, db, MatchType, stripUndefinedDeep(), SubmitPayload, submitTabletMatchUpdate (+10 more)

### Community 25 - "with"
Cohesion: 0.09
Nodes (22): runs-on, steps, jobs, build_and_deploy, name, on, push, branches (+14 more)

### Community 26 - "steps"
Cohesion: 0.09
Nodes (21): jobs, update-rankings, name, on, schedule, workflow_dispatch, contents, cron (+13 more)

### Community 28 - "@testing-library/react"
Cohesion: 0.14
Nodes (10): @testing-library/react, @testing-library/user-event, @testing-library/user-event@^14.6.6, ActiveSessionBanner(), PauseMenuOverlay(), listeners, registrationsState, TabletKioskLockBadge() (+2 more)

### Community 29 - "functions/package.json"
Cohesion: 0.16
Nodes (13): typescript, cheerio@^1.2.0, devDependencies, typescript@^5.7.3, vitest@^4.1.11, engines, node, vitest (+5 more)

### Community 30 - "index.ts"
Cohesion: 0.20
Nodes (12): requireGoogleUid(), claimAdminInvite, db, InviteTokens, inviteTokensOf(), loadInviteTokens(), verifyAdminInvite, getWebRtcIceServers (+4 more)

### Community 31 - "tabletKioskLock.js"
Cohesion: 0.21
Nodes (14): TabletKioskPinModal(), clearTabletKioskLock(), getTabletKioskLockStorageKey(), isTabletKioskSessionValid(), loadTabletKioskLocked(), normalizeKioskPinCandidate(), persistTabletKioskLocked(), resolveTabletKioskPin() (+6 more)

### Community 32 - "ref_vitest"
Cohesion: 0.06
Nodes (66): auth, db, firebaseConfig, deletePublicMatch(), deletePublicMatchesForUser(), isCloudDbReady(), matchesCollection(), PUBLIC_MATCHES_APP_ID (+58 more)

### Community 33 - "onlineGamesService.js"
Cohesion: 0.19
Nodes (16): abandonOnlineGameSession(), buildGameFormatLabel(), completeOnlineGameSession(), createOnlineGame(), ensureAnonymousAuth(), findWaitingGameByPin(), getOnlineGameById(), hashOnlinePin() (+8 more)

### Community 34 - "lanRelay.js"
Cohesion: 0.16
Nodes (18): adminTokenFrom(), APP_ROOT, corsPreflight(), __dirname, injectLanMeta(), json(), listLanAddresses(), readBody() (+10 more)

### Community 35 - "doublesThrowOrder.js"
Cohesion: 0.25
Nodes (12): DoublesThrowerPicker(), attachDoublesRecordFields(), buildDoublesSettingsFromSlots(), collectLegStarters(), computeMemberStatsFromLegs(), deriveThrowerFromHistory(), getTeamMembers(), isDoublesMatch() (+4 more)

### Community 36 - "normalizeCompetitionType"
Cohesion: 0.25
Nodes (17): PublicTournamentPage(), RegistrationForm(), listMyRegistrationsApi(), lookupStoredRegistrationApi(), PREREG_NOT_FOUND, registerPlayerApi(), requireApp(), unregisterPlayerApi() (+9 more)

### Community 37 - "firebase-admin"
Cohesion: 0.31
Nodes (10): db, itemKey(), listMyRegistrations, loadItemFromRegistration(), MyRegistrationItem, normalizeEmail(), PUBLIC_CATALOG_STATUSES, sanitizeTournament() (+2 more)

### Community 38 - "tournamentPreRegService.js"
Cohesion: 0.16
Nodes (28): PairStatusPanel(), adminConfirmPair(), callPreRegFunction(), cancelRegistration(), claimAdminInviteAccess(), confirmPairApi(), createdAtMs(), declinePairApi() (+20 more)

### Community 39 - "TournamentBoardAssignment.jsx"
Cohesion: 0.22
Nodes (15): StickyActionBar(), Harness(), makePlayers(), makeTournamentData(), boardToGroupsMap(), distinctBoardNumbers(), EMPTY_BOARD_ASSIGNMENTS, findSharedBoards() (+7 more)

### Community 40 - "createLanStore"
Cohesion: 0.22
Nodes (17): clone(), createLanStore(), appendEvent(), applyTabletMatch(), authorizeTablet(), connectedTabletCount(), get(), persist() (+9 more)

### Community 41 - "compilerOptions"
Cohesion: 0.14
Nodes (13): compileOnSave, compilerOptions, esModuleInterop, module, noImplicitReturns, noUnusedLocals, outDir, skipLibCheck (+5 more)

### Community 42 - "ThemeContext.jsx"
Cohesion: 0.29
Nodes (10): AppNavBar(), renderWithTheme(), ThemeProbe(), normalizeTheme(), readInitialTheme(), THEME_STORAGE_KEY, ThemeContext, ThemeProvider() (+2 more)

### Community 43 - "unregisterPlayer.ts"
Cohesion: 0.24
Nodes (9): PLAYER_REG_LINKS_COLLECTION, isCancellableStatus(), UnregisterPlayerResult, db, fail(), TxFail, TxOk, TxOutcome (+1 more)

### Community 44 - "manifest.json"
Cohesion: 0.15
Nodes (12): background_color, description, dir, display, icons, id, name, orientation (+4 more)

### Community 45 - "TournamentBracketView.jsx"
Cohesion: 0.24
Nodes (14): AdminTapTextField(), clampInt(), NumericStepper(), BracketModal(), formatLegsWinPhrase(), getRoundName(), isByeMatch(), outModeLabel() (+6 more)

### Community 46 - "eslint.config.js"
Cohesion: 0.18
Nodes (10): eslint, @eslint/js, eslint-plugin-react-hooks, eslint-plugin-react-refresh, globals, eslint@^9.39.1, @eslint/js@^9.39.1, eslint-plugin-react-hooks@^7.0.1 (+2 more)

### Community 47 - "App.jsx"
Cohesion: 0.32
Nodes (8): App(), AppMain, ShellFallback(), VenueDisplayView, venueRouteAtBoot, parseVenueDisplayRouteFromUrl(), resolveAppEntry(), resolveVenueLang()

### Community 48 - "drawRandomPairs.js"
Cohesion: 0.33
Nodes (9): computeTeamSeed(), buildDrawnTeam(), drawRandomPairs(), flattenPairDraw(), isPairDrawComplete(), isRandomDoublesDraft(), isSinglesSlot(), memberFromSinglesPlayer() (+1 more)

### Community 49 - "pairingTransactions.test.ts"
Cohesion: 0.38
Nodes (6): mockRef(), mockSnap(), mockTransaction(), patchOf(), TxUpdate, doublesTour

### Community 50 - "scripts"
Cohesion: 0.20
Nodes (10): scripts, build, dev, lan-server, lint, preview, test, test:e2e (+2 more)

### Community 51 - "MatchStatsView.jsx"
Cohesion: 0.51
Nodes (6): MatchStatsView(), UserProfile(), calculateStats(), doublesResultExtras(), getTranslatedName(), loserRefereePerson()

### Community 52 - "MyPreRegTournamentsList.jsx"
Cohesion: 0.22
Nodes (10): CompetitionTypeBadge(), TYPE_CLASS, formatStartsAt(), getStartsAtMs(), MyPreRegTournamentsList(), sortByNearestStart(), STATUS_FILTERS, STATUS_KEYS (+2 more)

### Community 53 - "preregStorage.js"
Cohesion: 0.35
Nodes (11): PublicTournamentDirectory(), clearStoredRegistration(), deletePreregSetupTemplate(), listAllStoredRegistrations(), loadPreferredCity(), loadPreregSetupTemplates(), loadStoredRegistration(), savePreferredCity() (+3 more)

### Community 54 - "contextHelp.js"
Cohesion: 0.36
Nodes (7): buildHelpReturnState(), HELP_TOPIC_DEFAULT, HELP_TOPIC_TO_TAB, normalizeHelpTopic(), resolveHelpBackSectionKey(), resolveHelpTab(), sanitizeStep()

### Community 55 - "uiResumeStorage.js"
Cohesion: 0.36
Nodes (8): canUseStorage(), clearUiResume(), loadUiResume(), RESUME_SET, saveUiResume(), UI_RESUME_KEY, UI_RESUME_MAX_AGE_MS, UI_RESUME_STATES

### Community 56 - "preregTeamImport.js"
Cohesion: 0.35
Nodes (6): ImportToTournamentButton(), buildImportedTeam(), buildImportedTeams(), collectCheckedInPairs(), isPreregImportEligible(), memberFromReg()

### Community 57 - "@playwright/test"
Cohesion: 0.29
Nodes (4): @playwright/test, contrastRatio(), relativeLuminance(), @playwright/test@^1.62.1

### Community 58 - "tabletMatchPatch.ts"
Cohesion: 0.54
Nodes (6): applyMatchPatchPreservingTerminal(), buildTabletMatchDocPatch(), deriveTournamentStatus(), findBracketMatchLoc(), findGroupMatchIndex(), isMatchTerminal()

### Community 59 - "playerIdentity.js"
Cohesion: 0.32
Nodes (11): ManualRegistrationModal(), createManualRegistration(), ACTIVE_PREREG_STATUSES, blocksNewPreregistration(), findDuplicatePlayer(), findDuplicateRegistration(), normalizePlayerNameKey(), playersAreSame() (+3 more)

### Community 60 - "tabletCheckInTimeout.js"
Cohesion: 0.46
Nodes (6): bumpRoleWarningCounts(), checkInSecondsAfterWarningAck(), TABLET_CHECKIN_AFTER_WARN1_SECONDS, TABLET_CHECKIN_AFTER_WARN2_SECONDS, TABLET_CHECKIN_DEFAULT_SECONDS, TABLET_CHECKIN_MAX_WARNINGS

### Community 61 - "dependencies"
Cohesion: 0.29
Nodes (7): react-dom, dependencies, firebase@^12.11.0, lucide-react@^1.7.0, qrcode.react@^4.2.0, react@^19.2.0, react-dom@^19.2.0

### Community 62 - "AdminVirtualKeyboardContext.jsx"
Cohesion: 0.33
Nodes (7): lucide-react, NumericKeyboard(), ROWS, VirtualKeyboard(), AdminVirtualKeyboardContext, AdminVirtualKeyboardProvider(), computeInternalKeyboardEnabled()

### Community 63 - "GameCricket.jsx"
Cohesion: 0.38
Nodes (6): CricketMark(), DartsIndicator(), GameCricket(), INITIAL_MARKS, TARGETS, translations

### Community 64 - "TournamentGroupsView.jsx"
Cohesion: 0.27
Nodes (13): GroupCard(), GroupStandingsTable(), ScrollableMatchList(), TournamentGroupsView(), formatWhen(), readLocalHistory(), sortMs(), TournamentHistory() (+5 more)

### Community 65 - "vite.config.js"
Cohesion: 0.33
Nodes (4): vite-plugin-pwa, @vitejs/plugin-react, vite-plugin-pwa@^0.19.8, @vitejs/plugin-react@^5.1.1

### Community 66 - "groupParallelPlay.js"
Cohesion: 0.32
Nodes (11): findSlotById(), adaptGroupParallelPlay(), assignParallelReferees(), isFinished(), isLive(), matchKey(), matchPhaseSignature(), parallelAssignSignature() (+3 more)

### Community 67 - "matchKeepAlive.test.js"
Cohesion: 0.67
Nodes (4): isMatchParkedKept(), shouldKeepMatchUnderStats(), shouldMountMatchSurface(), parkedMatch

### Community 68 - "openExternalUrl.js"
Cohesion: 0.60
Nodes (5): clickAnchor(), handleExternalLinkClick(), isAndroidStandaloneOrTwa(), openExternalUrl(), toAbsoluteHttpUrl()

### Community 69 - "tournamentLogic.test.js"
Cohesion: 0.19
Nodes (13): completedMatch(), walkoverMatch(), countPlayersAdvancingFromGroups(), estimateSingleEliminationWallMs(), estimateTotalTournamentTime(), generateTournamentVariants(), getGroupSplit(), isAllowedGroupSplit() (+5 more)

### Community 70 - "calculateLiveTournamentEndPrediction"
Cohesion: 0.29
Nodes (11): bracketMatchTerminal(), calculateLiveTournamentEndPrediction(), countDistinctBracketBoards(), defaultAvgMatchMsFromLegs(), estimateGroupsPhaseRemainingMs(), estimateRemainingMsForMatch(), inferAverageMatchDurationMsFromCompleted(), inferBracketAvgMatchMsFromCompleted() (+3 more)

### Community 71 - "appNavigation.js"
Cohesion: 0.60
Nodes (3): resolveAppNav(), shouldParkTournamentSession(), TOURNAMENT_PARKABLE_STATES

### Community 73 - "lazyScreen"
Cohesion: 0.67
Nodes (3): lazyScreen(), LazyWrapped(), ScreenFallback()

### Community 77 - "tabletBoardSchedule.js"
Cohesion: 0.42
Nodes (8): formatRefereeNames(), findTournamentSlot(), buildTabletBoardSchedule(), enrichTabletMatchPlayerNames(), formatCompletedMatchScoreForSchedule(), pickTabletMatchForBoard(), resolveTournamentPlayerName(), tournamentData

### Community 78 - "wsLite.js"
Cohesion: 0.36
Nodes (4): acceptKey(), encodeFrame(), unmask(), upgradeWebSocket()

### Community 79 - "scripts"
Cohesion: 0.29
Nodes (7): scripts, build, build:watch, deploy, serve, test, test:watch

### Community 80 - "HomeOnlineMenu.jsx"
Cohesion: 0.67
Nodes (3): HomeOnlineMenuTile(), HomeOnlineSubmenu(), OnlineHub

## Knowledge Gaps
- **6 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `react` to `VenueDisplayView.jsx`, `main.jsx`, `translations.js`, `AppMain.jsx`, `TournamentPreRegSetup.jsx`, `RegistrationAdminPanel.jsx`, `PublicTournamentDirectory.jsx`, `simple-dart-counter/package.json`, `GameX01.jsx`, `TabletBoardQrPanel.jsx`, `csoRanking.js`, `OnlineVideoContainer.jsx`, `OnlineHub.jsx`, `@testing-library/react`, `tabletKioskLock.js`, `doublesThrowOrder.js`, `normalizeCompetitionType`, `tournamentPreRegService.js`, `TournamentBoardAssignment.jsx`, `ThemeContext.jsx`, `TournamentBracketView.jsx`, `App.jsx`, `MatchStatsView.jsx`, `MyPreRegTournamentsList.jsx`, `preregTeamImport.js`, `dependencies`, `AdminVirtualKeyboardContext.jsx`, `GameCricket.jsx`, `TournamentGroupsView.jsx`, `HomeOnlineMenu.jsx`?**
  _High betweenness centrality (0.129) - this node is a cross-community bridge._
- **Should `VenueDisplayView.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.05444507900247478 - nodes in this community are weakly interconnected._
- **Why does `lucide-react` connect `AdminVirtualKeyboardContext.jsx` to `VenueDisplayView.jsx`, `translations.js`, `AppMain.jsx`, `TournamentPreRegSetup.jsx`, `RegistrationAdminPanel.jsx`, `PublicTournamentDirectory.jsx`, `react`, `simple-dart-counter/package.json`, `GameX01.jsx`, `TabletBoardQrPanel.jsx`, `csoRanking.js`, `OnlineVideoContainer.jsx`, `OnlineHub.jsx`, `@testing-library/react`, `tabletKioskLock.js`, `normalizeCompetitionType`, `tournamentPreRegService.js`, `TournamentBoardAssignment.jsx`, `ThemeContext.jsx`, `TournamentBracketView.jsx`, `MatchStatsView.jsx`, `MyPreRegTournamentsList.jsx`, `preregTeamImport.js`, `dependencies`, `GameCricket.jsx`, `TournamentGroupsView.jsx`, `HomeOnlineMenu.jsx`?**
  _High betweenness centrality (0.046) - this node is a cross-community bridge._
- **Should `tournamentLogic.js` be split into smaller, more focused modules?**
  _Cohesion score 0.08245981830887492 - nodes in this community are weakly interconnected._
- **Why does `firebase-functions` connect `authz.ts` to `csoRankingScraper.ts`, `firebase-admin`, `unregisterPlayer.ts`, `createManualRegistration.ts`, `pairing.ts`, `registerPlayer.ts`, `submitTabletMatchUpdate.ts`, `functions/package.json`, `index.ts`?**
  _High betweenness centrality (0.032) - this node is a cross-community bridge._
- **Should `csoRankingScraper.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.05143191116306254 - nodes in this community are weakly interconnected._
- **Should `translations.js` be split into smaller, more focused modules?**
  _Cohesion score 0.05389942788316772 - nodes in this community are weakly interconnected._