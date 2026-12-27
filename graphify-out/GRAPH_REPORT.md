# Graph Report - SDC_GitHub  (2026-12-27)

## Corpus Check
- 281 files · ~251,938 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 7 file(s) not represented in the graph (top: (none) 5, .doc 1, .rules 1)

## Summary
- 1651 nodes · 4788 edges · 92 communities (87 shown, 5 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 28 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `6e136096`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- VenueDisplayView.jsx
- lanRelayConfig.js
- tournamentLogic.js
- doublesReferee.js
- csoRankingScraper.ts
- main.jsx
- ContextHelpButton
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
- react
- ref_vitest
- functions/package.json
- index.ts
- tabletKioskLock.js
- tournamentSync.js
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
- cloudSyncAdapter.js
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
- catalog.js
- matchKeepAlive.test.js
- openExternalUrl.js
- tournamentLogic.test.js
- preregPlaces.js
- appNavigation.js
- tournamentRemoteSync.test.js
- lazyScreen
- tabletBoardSchedule.js
- wsLite.js
- publicResultsService.js
- HomeOnlineMenu.jsx
- devDependencies
- mergeAdminGroupMatchesFromTabletCloud
- WaitingRoom.jsx
- PublicTournamentResultsView.jsx
- matchHistoryCloud.js
- deepEqual
- PostMatchView.jsx
- VenueDisplayView.test.jsx
- preregFinance.js
- bankAccount.js
- @types/react-dom

## God Nodes (most connected - your core abstractions)
1. `AppMain()` - 136 edges
2. `react` - 83 edges
3. `lucide-react` - 53 edges
4. `translations` - 49 edges
5. `TournamentSetup()` - 44 edges
6. `RegistrationAdminPanel()` - 39 edges
7. `VenueDisplayView()` - 38 edges
8. `GameX01()` - 32 edges
9. `@testing-library/react` - 28 edges
10. `registerPlayer` - 26 edges

## Surprising Connections (you probably didn't know these)
- `deriveTournamentStatus()` --indirect_call--> `isMatchTerminal()`  [INFERRED]
  simple-dart-counter/src/services/tournamentSync.js → simple-dart-counter/src/utils/matchTerminal.js
- `buildDrawRankingSnapshot()` --indirect_call--> `compareTeamSeeds()`  [INFERRED]
  simple-dart-counter/src/utils/csoRanking.js → simple-dart-counter/src/utils/doublesSeeding.js
- `registerPlayer` --calls--> `newCancelToken()`  [EXTRACTED]
  simple-dart-counter/functions/src/registerPlayer.ts → simple-dart-counter/functions/src/authz.ts
- `registerPlayer` --calls--> `hashCancelToken()`  [EXTRACTED]
  simple-dart-counter/functions/src/registerPlayer.ts → simple-dart-counter/functions/src/authz.ts
- `canActAsPlayer()` --calls--> `playerEmailOf()`  [EXTRACTED]
  simple-dart-counter/functions/src/playerActor.ts → simple-dart-counter/functions/src/claimRegistration.ts

## Import Cycles
- None detected.

## Communities (92 total, 5 thin omitted)

### Community 0 - "VenueDisplayView.jsx"
Cohesion: 0.05
Nodes (99): BoardsGrid(), BracketMatchCard(), buildVenueDevMockDoc(), CallOverlay(), formatAvgValue(), formatBoardBadge(), formatRemainingLegPoints(), GROUP_DENSITY_RULES (+91 more)

### Community 1 - "lanRelayConfig.js"
Cohesion: 0.18
Nodes (25): LAN_ADMIN_TOKEN_KEY, LAN_DEFAULT_PORT, LAN_PATHS, LAN_STORAGE_KEY, LAN_WS_TYPES, SYNC_ADAPTER_METHODS, clearLanRelayConfig(), fetchLanRelayHealth() (+17 more)

### Community 2 - "tournamentLogic.js"
Cohesion: 0.06
Nodes (77): AdminTapTextField(), clampInt(), NumericStepper(), BracketModal(), formatLegsWinPhrase(), getRoundName(), isByeMatch(), outModeLabel() (+69 more)

### Community 3 - "doublesReferee.js"
Cohesion: 0.13
Nodes (31): compareWorseFirst(), expandBusyIdsWithTeamMembers(), findSlotById(), memberMatchAvg(), membersMapFromMatch(), memberTournamentAvg(), numOrNull(), pickRefereePeopleFromTeam() (+23 more)

### Community 4 - "csoRankingScraper.ts"
Cohesion: 0.05
Nodes (43): CsoGender, CsoPlayer, CsoRankingDocId, CsoRankingPageMeta, CsoRankingPayload, CsoRankingUpdateResult, db, DOUBLES_RANKING_CONFIG (+35 more)

### Community 5 - "main.jsx"
Cohesion: 0.21
Nodes (9): AppErrorBoundary, BootCrashScreen(), updateSW, clearPwaCaches(), getStaleRecoveryCount(), installStaleAssetRecovery(), isLikelyStaleAssetError(), recoverFromStaleAssets() (+1 more)

### Community 6 - "ContextHelpButton"
Cohesion: 0.20
Nodes (15): ContextHelpButton(), PublicResultsHome(), PublicTournamentCard(), toLocaleDate(), PerformanceCard(), PublicTopPerformancesView(), formatMmSs(), TabletWaitingRoom() (+7 more)

### Community 7 - "AppMain.jsx"
Cohesion: 0.10
Nodes (46): ACTIVE_PREREG_STATUSES, AppMain(), AppMainWithProviders(), ActiveSessionBanner(), FlagIcon(), PauseMenuOverlay(), TabletKioskLockBadge(), useAdminVirtualKeyboard() (+38 more)

### Community 8 - "TournamentPreRegSetup.jsx"
Cohesion: 0.24
Nodes (17): DateTimeLocalFields(), HOURS, joinDateTimeLocal(), MINUTES_BASE, splitDateTimeLocal(), TournamentPreRegSetup(), createPreRegTournament(), clampDateTimeLocal() (+9 more)

### Community 9 - "RegistrationAdminPanel.jsx"
Cohesion: 0.15
Nodes (30): PaymentQrModal(), buildAdminTableRows(), FILTERS, formatConfirmedPairLine(), isRefundDue(), pairPayer(), pairSurname(), RegistrationAdminPanel() (+22 more)

### Community 10 - "PublicTournamentDirectory.jsx"
Cohesion: 0.19
Nodes (17): BADGE_CLASS, BADGE_KEYS, formatStartsAt(), SCOPES, SORTS, TABS, TournamentCard(), VenueMapLink() (+9 more)

### Community 11 - "appSession.js"
Cohesion: 0.10
Nodes (29): appendLocalTournamentHistory(), clearSpectatorSession(), clearTournamentWip(), createDefaultTournamentDraft(), generatePin(), getInitialTournamentBootstrapOnce(), getSkipUiResumePersist(), loadInitialState() (+21 more)

### Community 12 - "createManualRegistration.ts"
Cohesion: 0.10
Nodes (30): assertTournamentAdmin(), buildVariableSymbol(), createManualRegistration, db, normalizeManualSource(), resolveStoredCsoPlayerId(), ACTIVE_PREREG_STATUSES, normalizePlayerNameKey() (+22 more)

### Community 13 - "pairing.ts"
Cohesion: 0.17
Nodes (30): newCancelToken(), assertOpen(), assertPairingTournament(), confirmPair, db, declinePair, listAvailablePartners, newInviteToken() (+22 more)

### Community 14 - "react"
Cohesion: 0.22
Nodes (18): LanRelayStatusPanel(), PlayerDuplicateModal(), RandomPairDrawPanel(), draft, formatGroupComposition(), parseRankingFromInput(), TournamentSetup(), applyAdvancementPhrase() (+10 more)

### Community 15 - "simple-dart-counter/package.json"
Cohesion: 0.13
Nodes (14): postcss, react-dom, vite, react-dom@^19.2.0, postcss@^8.5.8, vite@^8.0.0-beta.13, vitest@^4.1.11, vitest (+6 more)

### Community 16 - "GameX01.jsx"
Cohesion: 0.17
Nodes (20): buildOnlineLegTransition(), DOUBLE_OUT_FINISH_VALUES, DOUBLE_OUT_IMPOSSIBLE_TOTAL, EditScoreModal(), fillI18nTemplate(), FinishDartsSelector(), GameX01(), getMinDartsToCheckout() (+12 more)

### Community 17 - "registerPlayer.ts"
Cohesion: 0.15
Nodes (21): canAttachGoogleUserToRegistration(), ClaimReason, normalizeEmail(), officialCsoId(), playerEmailOf(), PlayerFields, allowsPairing(), upsertPlayerRegistrationLink() (+13 more)

### Community 18 - "TabletBoardQrPanel.jsx"
Cohesion: 0.20
Nodes (18): BoardGrid(), BoardQrModal(), TabletBoardQrPanel(), VenueTvLinkCard(), buildTabletBoardQrUrl(), ensureBoardAuthTokens(), generateBoardAuthToken(), isBoardOnline() (+10 more)

### Community 19 - "csoRanking.js"
Cohesion: 0.17
Nodes (24): CsoRankingUpdateButton(), CsoPlayerNameField(), buildDrawRankingSnapshot(), cache, clearCsoRankingCache(), CSO_RANKING_FILES, CSO_RANKING_URLS, findCsoPlayerByName() (+16 more)

### Community 20 - "OnlineVideoContainer.jsx"
Cohesion: 0.17
Nodes (17): firebase, OnlineVideo(), applyLocalMicToStream(), OnlineVideoContainer(), stopStream(), auth, db, firebaseConfig (+9 more)

### Community 21 - "OnlineHub.jsx"
Cohesion: 0.16
Nodes (18): clampLegs(), HostSetupForm(), PublicGamesList(), mapJoinError(), OnlineHub(), suggestGuestNameFromSettings(), clearLastOnlineSession(), LS_LAST_ONLINE_GAME_ID (+10 more)

### Community 22 - "with"
Cohesion: 0.08
Nodes (23): if, runs-on, steps, jobs, build_and_preview, name, on, permissions (+15 more)

### Community 23 - "authz.ts"
Cohesion: 0.18
Nodes (19): firebase-functions, googleEmailOf(), googleUidOf(), hashCancelToken(), hashOnlinePin(), isAnonymousAuth(), requireAuthUid(), safeEqualHex() (+11 more)

### Community 24 - "submitTabletMatchUpdate.ts"
Cohesion: 0.16
Nodes (19): CALLABLE_PUBLIC, db, RegisterPayload, registerTabletBoardOnline, db, MatchType, stripUndefinedDeep(), SubmitPayload (+11 more)

### Community 25 - "with"
Cohesion: 0.09
Nodes (22): runs-on, steps, jobs, build_and_deploy, name, on, push, branches (+14 more)

### Community 26 - "steps"
Cohesion: 0.09
Nodes (21): jobs, update-rankings, name, on, schedule, workflow_dispatch, contents, cron (+13 more)

### Community 27 - "react"
Cohesion: 0.20
Nodes (9): lucide-react, qrcode.react, react, ROWS, isPowerOfTwo(), TournamentBracketSetup(), translations, czechAccountToIban() (+1 more)

### Community 28 - "ref_vitest"
Cohesion: 0.14
Nodes (7): @testing-library/react, @testing-library/user-event, listeners, registrationsState, settings, makePlayers(), makeTournamentData()

### Community 29 - "functions/package.json"
Cohesion: 0.10
Nodes (22): typescript, dependencies, cheerio@^1.2.0, firebase-admin@^13.0.2, firebase-functions@^6.3.0, devDependencies, typescript@^5.7.3, vitest@^4.1.11 (+14 more)

### Community 30 - "index.ts"
Cohesion: 0.18
Nodes (14): requireGoogleUid(), claimAdminInvite, db, InviteTokens, inviteTokensOf(), loadInviteTokens(), verifyAdminInvite, runCsoRankingUpdate() (+6 more)

### Community 31 - "tabletKioskLock.js"
Cohesion: 0.20
Nodes (15): TabletKioskPinModal(), clearTabletKioskLock(), ensureKioskPin(), getTabletKioskLockStorageKey(), isTabletKioskSessionValid(), loadTabletKioskLocked(), normalizeKioskPinCandidate(), persistTabletKioskLocked() (+7 more)

### Community 32 - "tournamentSync.js"
Cohesion: 0.22
Nodes (18): archivePastTournamentAndDeleteActive(), buildPublicTournamentPayload(), buildRegisterTabletBoardOnlineUrl(), cloneJsonSafe(), computePublicCounts(), deletePublicLiveTournamentByPin(), deriveTournamentStatus(), existingFieldsForPatch() (+10 more)

### Community 33 - "onlineGamesService.js"
Cohesion: 0.18
Nodes (16): abandonOnlineGameSession(), buildGameFormatLabel(), completeOnlineGameSession(), createOnlineGame(), ensureAnonymousAuth(), hashOnlinePin(), joinOnlineGame(), ONLINE_AUTH_FAILED (+8 more)

### Community 34 - "lanRelay.js"
Cohesion: 0.14
Nodes (18): adminTokenFrom(), APP_ROOT, corsPreflight(), __dirname, injectLanMeta(), json(), listLanAddresses(), readBody() (+10 more)

### Community 35 - "doublesThrowOrder.js"
Cohesion: 0.22
Nodes (15): DoublesThrowerPicker(), attachDoublesRecordFields(), buildDoublesSettingsFromSlots(), collectLegStarters(), computeMemberStatsFromLegs(), deriveThrowerFromHistory(), getTeamMembers(), isDoublesMatch() (+7 more)

### Community 36 - "normalizeCompetitionType"
Cohesion: 0.36
Nodes (11): RegistrationForm(), registerPlayerApi(), allowsPairing(), COMPETITION_TYPES, countConfirmedTeams(), normalizeCompetitionType(), normalizeFeeMode(), occupiedSlots() (+3 more)

### Community 37 - "firebase-admin"
Cohesion: 0.24
Nodes (12): firebase-admin, db, itemKey(), listMyRegistrations, loadItemFromRegistration(), MyRegistrationItem, normalizeEmail(), PUBLIC_CATALOG_STATUSES (+4 more)

### Community 38 - "tournamentPreRegService.js"
Cohesion: 0.19
Nodes (24): PairStatusPanel(), PublicTournamentPage(), SpdQrCard(), callPreRegFunction(), claimAdminInviteAccess(), confirmPairApi(), createManualRegistration(), declinePairApi() (+16 more)

### Community 39 - "TournamentBoardAssignment.jsx"
Cohesion: 0.29
Nodes (13): StickyActionBar(), Harness(), boardToGroupsMap(), distinctBoardNumbers(), EMPTY_BOARD_ASSIGNMENTS, findSharedBoards(), groupInputIsEmpty(), groupSharedBoards() (+5 more)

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
Cohesion: 0.22
Nodes (12): findOldestWaitlistPair(), ApplyCancelResult, applyRegistrationCancel(), CancelledBy, createdAtMs(), isCancellableStatus(), db, fail() (+4 more)

### Community 44 - "manifest.json"
Cohesion: 0.15
Nodes (12): background_color, description, dir, display, icons, id, name, orientation (+4 more)

### Community 45 - "cloudSyncAdapter.js"
Cohesion: 0.23
Nodes (13): createCloudSyncAdapter(), loadPreReg, mocked, deleteCloudTournament(), heartbeatTabletBoardPresence(), listenToCloudTournament(), loadTournamentSecrets(), registerTabletBoardOnline() (+5 more)

### Community 46 - "eslint.config.js"
Cohesion: 0.18
Nodes (10): eslint, @eslint/js, eslint-plugin-react-hooks, eslint-plugin-react-refresh, globals, eslint@^9.39.1, @eslint/js@^9.39.1, eslint-plugin-react-hooks@^7.0.1 (+2 more)

### Community 47 - "App.jsx"
Cohesion: 0.36
Nodes (9): App(), AppMain, ShellFallback(), VenueDisplayView, venueRouteAtBoot, buildVenueDisplayUrl(), parseVenueDisplayRouteFromUrl(), resolveAppEntry() (+1 more)

### Community 48 - "drawRandomPairs.js"
Cohesion: 0.36
Nodes (8): buildDrawnTeam(), drawRandomPairs(), flattenPairDraw(), isPairDrawComplete(), isRandomDoublesDraft(), isSinglesSlot(), memberFromSinglesPlayer(), shuffleInPlace()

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
Cohesion: 0.19
Nodes (12): CompetitionTypeBadge(), TYPE_CLASS, formatStartsAt(), getStartsAtMs(), MyPreRegTournamentsList(), sortByNearestStart(), STATUS_FILTERS, STATUS_KEYS (+4 more)

### Community 53 - "preregStorage.js"
Cohesion: 0.35
Nodes (11): PublicTournamentDirectory(), clearStoredRegistration(), deletePreregSetupTemplate(), listAllStoredRegistrations(), loadPreferredCity(), loadPreregSetupTemplates(), loadStoredRegistration(), savePreferredCity() (+3 more)

### Community 54 - "contextHelp.js"
Cohesion: 0.31
Nodes (8): buildHelpReturnState(), getCurrentRoute(), HELP_TOPIC_DEFAULT, HELP_TOPIC_TO_TAB, normalizeHelpTopic(), resolveHelpBackSectionKey(), resolveHelpTab(), sanitizeStep()

### Community 55 - "uiResumeStorage.js"
Cohesion: 0.36
Nodes (8): canUseStorage(), clearUiResume(), loadUiResume(), RESUME_SET, saveUiResume(), UI_RESUME_KEY, UI_RESUME_MAX_AGE_MS, UI_RESUME_STATES

### Community 56 - "preregTeamImport.js"
Cohesion: 0.26
Nodes (8): ImportToTournamentButton(), compareTeamSeeds(), computeTeamSeed(), buildImportedTeam(), buildImportedTeams(), collectCheckedInPairs(), isPreregImportEligible(), memberFromReg()

### Community 57 - "@playwright/test"
Cohesion: 0.29
Nodes (4): @playwright/test, contrastRatio(), relativeLuminance(), @playwright/test@^1.62.1

### Community 58 - "tabletMatchPatch.ts"
Cohesion: 0.54
Nodes (6): applyMatchPatchPreservingTerminal(), buildTabletMatchDocPatch(), deriveTournamentStatus(), findBracketMatchLoc(), findGroupMatchIndex(), isMatchTerminal()

### Community 59 - "playerIdentity.js"
Cohesion: 0.40
Nodes (9): ManualRegistrationModal(), ACTIVE_PREREG_STATUSES, blocksNewPreregistration(), findDuplicatePlayer(), findDuplicateRegistration(), normalizePlayerNameKey(), playersAreSame(), resolveCsoPlayerId() (+1 more)

### Community 60 - "tabletCheckInTimeout.js"
Cohesion: 0.46
Nodes (6): bumpRoleWarningCounts(), checkInSecondsAfterWarningAck(), TABLET_CHECKIN_AFTER_WARN1_SECONDS, TABLET_CHECKIN_AFTER_WARN2_SECONDS, TABLET_CHECKIN_DEFAULT_SECONDS, TABLET_CHECKIN_MAX_WARNINGS

### Community 61 - "dependencies"
Cohesion: 0.40
Nodes (5): dependencies, firebase@^12.11.0, lucide-react@^1.7.0, qrcode.react@^4.2.0, react@^19.2.0

### Community 62 - "AdminVirtualKeyboardContext.jsx"
Cohesion: 0.53
Nodes (5): NumericKeyboard(), VirtualKeyboard(), AdminVirtualKeyboardContext, AdminVirtualKeyboardProvider(), computeInternalKeyboardEnabled()

### Community 63 - "GameCricket.jsx"
Cohesion: 0.38
Nodes (6): CricketMark(), DartsIndicator(), GameCricket(), INITIAL_MARKS, TARGETS, translations

### Community 64 - "TournamentGroupsView.jsx"
Cohesion: 0.31
Nodes (11): GroupCard(), GroupStandingsTable(), ScrollableMatchList(), TournamentGroupsView(), formatWhen(), readLocalHistory(), sortMs(), TournamentHistory() (+3 more)

### Community 65 - "vite.config.js"
Cohesion: 0.33
Nodes (4): vite-plugin-pwa, @vitejs/plugin-react, vite-plugin-pwa@^0.19.8, @vitejs/plugin-react@^5.1.1

### Community 66 - "catalog.js"
Cohesion: 0.23
Nodes (9): ensureLocale(), inflight, loaders, normalizeLang(), prefetchOtherLocales(), SUPPORTED_LANGS, cs, en (+1 more)

### Community 67 - "matchKeepAlive.test.js"
Cohesion: 0.67
Nodes (4): isMatchParkedKept(), shouldKeepMatchUnderStats(), shouldMountMatchSurface(), parkedMatch

### Community 68 - "openExternalUrl.js"
Cohesion: 0.60
Nodes (5): clickAnchor(), handleExternalLinkClick(), isAndroidStandaloneOrTwa(), openExternalUrl(), toAbsoluteHttpUrl()

### Community 69 - "tournamentLogic.test.js"
Cohesion: 0.22
Nodes (8): completedMatch(), walkoverMatch(), calculateFinalStandings(), estimateSingleEliminationWallMs(), hasDrawRankingSnapshot(), isTournamentRankingLocked(), stripPlayerRankingsForLive(), withRankingsLocked()

### Community 70 - "preregPlaces.js"
Cohesion: 0.26
Nodes (9): PlaceSuggestField(), useListboxKeyboard(), CZECH_REGIONS, filterPlaces(), KNOWN_CITIES, POLISH_REGIONS, REGION_SUGGESTIONS, regionForCity() (+1 more)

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

### Community 79 - "publicResultsService.js"
Cohesion: 0.36
Nodes (11): getMatchesCount(), getPlayersCount(), getPublicResultById(), groupFeed(), listenPublicResultsFeed(), normalizeActiveDoc(), normalizeName(), normalizePublicDoc() (+3 more)

### Community 80 - "HomeOnlineMenu.jsx"
Cohesion: 0.67
Nodes (3): HomeOnlineMenuTile(), HomeOnlineSubmenu(), OnlineHub

### Community 81 - "devDependencies"
Cohesion: 0.13
Nodes (15): autoprefixer, jsdom, tailwindcss, @testing-library/jest-dom, @types/react, devDependencies, autoprefixer@^10.4.27, cheerio@^1.2.0 (+7 more)

### Community 82 - "mergeAdminGroupMatchesFromTabletCloud"
Cohesion: 0.27
Nodes (9): applyTabletCheckInCloudPatch(), bracketMatchKey(), findCloudGroupMatch(), groupCompletedMergeUnchanged(), groupMatchKeys(), mergeAdminBracketFromTabletCloud(), mergeAdminGroupMatchesFromTabletCloud(), applyMatchPatchPreservingTerminal() (+1 more)

### Community 83 - "WaitingRoom.jsx"
Cohesion: 0.35
Nodes (8): GuestJoinPanel(), WaitingRoom(), buildVideoConstraint(), stopStream(), useLobbyMedia(), cancelOnlineGame(), subscribeOnlineGame(), updateHeartbeat()

### Community 84 - "PublicTournamentResultsView.jsx"
Cohesion: 0.33
Nodes (8): buildPlayerNameMap(), EMPTY_PUBLIC_RESULTS_DICT, getRoundLabel(), MatchesTab(), PublicTournamentResultsView(), renderScore(), toDateLabel(), { getPublicResultById }

### Community 85 - "matchHistoryCloud.js"
Cohesion: 0.33
Nodes (8): deletePublicMatch(), deletePublicMatchesForUser(), isCloudDbReady(), matchesCollection(), PUBLIC_MATCHES_APP_ID, savePublicMatch(), loadMatchHistory, firestore

### Community 86 - "deepEqual"
Cohesion: 0.39
Nodes (4): deepEqual(), next, buildTournamentFieldPatch(), PATCH_FIELDS

### Community 87 - "PostMatchView.jsx"
Cohesion: 0.48
Nodes (6): PostMatchView, computePostMatchX01Stats(), emptyOnlinePlayerStats(), fillI18nTemplate(), PostMatchView(), sortLegMovesChrono()

### Community 88 - "VenueDisplayView.test.jsx"
Cohesion: 0.43
Nodes (5): finishedDoc(), listenMock, liveDoc(), renderWithAdapter(), SyncAdapterProvider()

### Community 89 - "preregFinance.js"
Cohesion: 0.73
Nodes (4): isOnSiteRegistration(), isOnSiteRegistrationSource(), resolveRegistrationAmount(), sumConfirmedEntryFees()

### Community 90 - "bankAccount.js"
Cohesion: 0.80
Nodes (3): buildCzechBankAccount(), parseCzechBankAccount(), resolveBankAccountString()

## Knowledge Gaps
- **5 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `react` to `VenueDisplayView.jsx`, `tournamentLogic.js`, `main.jsx`, `ContextHelpButton`, `AppMain.jsx`, `TournamentPreRegSetup.jsx`, `RegistrationAdminPanel.jsx`, `PublicTournamentDirectory.jsx`, `react`, `simple-dart-counter/package.json`, `GameX01.jsx`, `TabletBoardQrPanel.jsx`, `csoRanking.js`, `OnlineVideoContainer.jsx`, `OnlineHub.jsx`, `ref_vitest`, `tabletKioskLock.js`, `normalizeCompetitionType`, `tournamentPreRegService.js`, `TournamentBoardAssignment.jsx`, `ThemeContext.jsx`, `App.jsx`, `MatchStatsView.jsx`, `MyPreRegTournamentsList.jsx`, `preregTeamImport.js`, `dependencies`, `AdminVirtualKeyboardContext.jsx`, `GameCricket.jsx`, `TournamentGroupsView.jsx`, `preregPlaces.js`, `HomeOnlineMenu.jsx`, `WaitingRoom.jsx`, `PublicTournamentResultsView.jsx`, `PostMatchView.jsx`?**
  _High betweenness centrality (0.113) - this node is a cross-community bridge._
- **Should `VenueDisplayView.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.05444507900247478 - nodes in this community are weakly interconnected._
- **Why does `firebase-functions` connect `authz.ts` to `csoRankingScraper.ts`, `firebase-admin`, `unregisterPlayer.ts`, `createManualRegistration.ts`, `pairing.ts`, `registerPlayer.ts`, `submitTabletMatchUpdate.ts`, `functions/package.json`, `index.ts`?**
  _High betweenness centrality (0.064) - this node is a cross-community bridge._
- **Should `tournamentLogic.js` be split into smaller, more focused modules?**
  _Cohesion score 0.06018518518518518 - nodes in this community are weakly interconnected._
- **Why does `lucide-react` connect `react` to `VenueDisplayView.jsx`, `tournamentLogic.js`, `ContextHelpButton`, `AppMain.jsx`, `TournamentPreRegSetup.jsx`, `RegistrationAdminPanel.jsx`, `PublicTournamentDirectory.jsx`, `react`, `simple-dart-counter/package.json`, `GameX01.jsx`, `TabletBoardQrPanel.jsx`, `csoRanking.js`, `OnlineVideoContainer.jsx`, `OnlineHub.jsx`, `tabletKioskLock.js`, `normalizeCompetitionType`, `tournamentPreRegService.js`, `TournamentBoardAssignment.jsx`, `ThemeContext.jsx`, `MatchStatsView.jsx`, `MyPreRegTournamentsList.jsx`, `preregTeamImport.js`, `dependencies`, `GameCricket.jsx`, `TournamentGroupsView.jsx`, `HomeOnlineMenu.jsx`, `WaitingRoom.jsx`, `PublicTournamentResultsView.jsx`?**
  _High betweenness centrality (0.036) - this node is a cross-community bridge._
- **Should `doublesReferee.js` be split into smaller, more focused modules?**
  _Cohesion score 0.12802275960170698 - nodes in this community are weakly interconnected._
- **Should `csoRankingScraper.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.05389610389610389 - nodes in this community are weakly interconnected._