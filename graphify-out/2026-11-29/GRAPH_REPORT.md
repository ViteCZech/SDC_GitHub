# Graph Report - SDC_GitHub  (2026-11-29)

## Corpus Check
- cluster-only mode — file stats not available

## Summary
- 1640 nodes · 4761 edges · 77 communities (73 shown, 4 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 28 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `4d7519e5`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- VenueDisplayView.jsx
- lanRelay.js
- tournamentLogic.js
- TournamentGroupsView.jsx
- csoRankingScraper.ts
- App.jsx
- react
- AppMain.jsx
- TournamentPreRegSetup.jsx
- RegistrationAdminPanel.jsx
- PublicTournamentDirectory.jsx
- appSession.js
- createManualRegistration.ts
- pairing.ts
- TournamentSetup.jsx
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
- cloudSyncAdapter.js
- @testing-library/react
- functions/package.json
- index.ts
- tabletKioskLock.js
- tournamentSync.js
- onlineGamesService.js
- ref_vitest
- doublesThrowOrder.js
- normalizeCompetitionType
- firebase-admin
- tournamentPreRegService.js
- TournamentBoardAssignment.jsx
- PaymentQrModal.jsx
- compilerOptions
- ThemeContext.jsx
- unregisterPlayer.ts
- manifest.json
- publicResultsService.js
- eslint.config.js
- WaitingRoom.jsx
- drawRandomPairs.js
- pairingTransactions.test.ts
- scripts
- MatchStatsView.jsx
- MyPreRegTournamentsList.jsx
- matchHistoryCloud.js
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
- TournamentHistory.jsx
- vite.config.js
- PostMatchView.jsx
- matchKeepAlive.test.js
- openExternalUrl.js
- tournamentRanking.js
- isMatchTerminal
- appNavigation.js
- tournamentRemoteSync.test.js
- lazyScreen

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
- `ImportToTournamentButton()` --indirect_call--> `isPreregImportEligible()`  [INFERRED]
  simple-dart-counter/src/components/prereg/ImportToTournamentButton.jsx → simple-dart-counter/src/utils/preregTeamImport.js
- `VenueDisplayView()` --calls--> `useSyncAdapter()`  [EXTRACTED]
  simple-dart-counter/src/components/VenueDisplayView.jsx → simple-dart-counter/src/context/SyncAdapterContext.jsx
- `buildVenueBoardSnapshots()` --calls--> `resolveTotalBoards()`  [EXTRACTED]
  simple-dart-counter/src/utils/venueDisplay.js → simple-dart-counter/src/utils/tabletBoardQr.js
- `buildVenueCarouselSlides()` --calls--> `calculateGroupStandings()`  [EXTRACTED]
  simple-dart-counter/src/utils/venueDisplay.js → simple-dart-counter/src/utils/tournamentLogic.js

## Import Cycles
- None detected.

## Communities (77 total, 4 thin omitted)

### Community 0 - "VenueDisplayView.jsx"
Cohesion: 0.05
Nodes (99): BoardsGrid(), BracketMatchCard(), buildVenueDevMockDoc(), CallOverlay(), formatAvgValue(), formatBoardBadge(), formatRemainingLegPoints(), GROUP_DENSITY_RULES (+91 more)

### Community 1 - "lanRelay.js"
Cohesion: 0.06
Nodes (63): adminTokenFrom(), APP_ROOT, corsPreflight(), __dirname, injectLanMeta(), json(), listLanAddresses(), readBody() (+55 more)

### Community 2 - "tournamentLogic.js"
Cohesion: 0.06
Nodes (71): AdminTapTextField(), clampInt(), NumericStepper(), BracketModal(), formatLegsWinPhrase(), getRoundName(), isByeMatch(), outModeLabel() (+63 more)

### Community 3 - "TournamentGroupsView.jsx"
Cohesion: 0.09
Nodes (46): GroupCard(), GroupStandingsTable(), ScrollableMatchList(), TournamentGroupsView(), compareWorseFirst(), expandBusyIdsWithTeamMembers(), findSlotById(), formatRefereeNames() (+38 more)

### Community 4 - "csoRankingScraper.ts"
Cohesion: 0.05
Nodes (43): CsoGender, CsoPlayer, CsoRankingDocId, CsoRankingPageMeta, CsoRankingPayload, CsoRankingUpdateResult, db, DOUBLES_RANKING_CONFIG (+35 more)

### Community 5 - "App.jsx"
Cohesion: 0.07
Nodes (31): App(), AppMain, ShellFallback(), VenueDisplayView, venueRouteAtBoot, AppErrorBoundary, BootCrashScreen(), finishedDoc() (+23 more)

### Community 6 - "react"
Cohesion: 0.12
Nodes (30): lucide-react, react, ContextHelpButton(), ROWS, PublicResultsHome(), PublicTournamentCard(), toLocaleDate(), PerformanceCard() (+22 more)

### Community 7 - "AppMain.jsx"
Cohesion: 0.11
Nodes (41): ACTIVE_PREREG_STATUSES, AppMain(), AppMainWithProviders(), FlagIcon(), HomeOnlineMenuTile(), HomeOnlineSubmenu(), OnlineHub, TabletKioskLockBadge() (+33 more)

### Community 8 - "TournamentPreRegSetup.jsx"
Cohesion: 0.11
Nodes (35): DateTimeLocalFields(), HOURS, joinDateTimeLocal(), MINUTES_BASE, splitDateTimeLocal(), PlaceSuggestField(), TournamentPreRegSetup(), createPreRegTournament() (+27 more)

### Community 9 - "RegistrationAdminPanel.jsx"
Cohesion: 0.12
Nodes (37): PlayerDuplicateModal(), buildAdminTableRows(), FILTERS, formatConfirmedPairLine(), isRefundDue(), ManualRegistrationModal(), pairPayer(), pairSurname() (+29 more)

### Community 10 - "PublicTournamentDirectory.jsx"
Cohesion: 0.12
Nodes (32): CompetitionTypeBadge(), TYPE_CLASS, PreRegPageShell(), BADGE_CLASS, BADGE_KEYS, formatStartsAt(), PublicTournamentDirectory(), SCOPES (+24 more)

### Community 11 - "appSession.js"
Cohesion: 0.09
Nodes (32): appendLocalTournamentHistory(), clearSpectatorSession(), clearTournamentWip(), createDefaultTournamentDraft(), generatePin(), getBootUiResumeOnce(), getInitialTournamentBootstrapOnce(), getSkipUiResumePersist() (+24 more)

### Community 12 - "createManualRegistration.ts"
Cohesion: 0.09
Nodes (31): assertTournamentAdmin(), buildVariableSymbol(), createManualRegistration, db, normalizeManualSource(), resolveStoredCsoPlayerId(), ACTIVE_PREREG_STATUSES, normalizePlayerNameKey() (+23 more)

### Community 13 - "pairing.ts"
Cohesion: 0.17
Nodes (30): newCancelToken(), assertOpen(), assertPairingTournament(), confirmPair, db, declinePair, listAvailablePartners, newInviteToken() (+22 more)

### Community 14 - "TournamentSetup.jsx"
Cohesion: 0.15
Nodes (21): LanRelayStatusPanel(), RandomPairDrawPanel(), draft, formatGroupComposition(), parseRankingFromInput(), TournamentSetup(), buildDrawRankingSnapshot(), resolvePlayerLiveRank() (+13 more)

### Community 15 - "simple-dart-counter/package.json"
Cohesion: 0.09
Nodes (27): autoprefixer, jsdom, postcss, tailwindcss, @testing-library/jest-dom, @types/react, @types/react-dom, vite (+19 more)

### Community 16 - "GameX01.jsx"
Cohesion: 0.15
Nodes (24): buildOnlineLegTransition(), DOUBLE_OUT_FINISH_VALUES, DOUBLE_OUT_IMPOSSIBLE_TOTAL, EditScoreModal(), fillI18nTemplate(), FinishDartsSelector(), GameX01(), getMinDartsToCheckout() (+16 more)

### Community 17 - "registerPlayer.ts"
Cohesion: 0.14
Nodes (22): canAttachGoogleUserToRegistration(), ClaimReason, normalizeEmail(), officialCsoId(), playerEmailOf(), PlayerFields, allowsPairing(), emptyPair() (+14 more)

### Community 18 - "TabletBoardQrPanel.jsx"
Cohesion: 0.19
Nodes (19): BoardGrid(), BoardQrModal(), TabletBoardQrPanel(), VenueTvLinkCard(), buildTabletBoardQrUrl(), ensureBoardAuthTokens(), generateBoardAuthToken(), isBoardOnline() (+11 more)

### Community 19 - "csoRanking.js"
Cohesion: 0.17
Nodes (21): CsoRankingUpdateButton(), CsoPlayerNameField(), useListboxKeyboard(), cache, clearCsoRankingCache(), CSO_RANKING_FILES, CSO_RANKING_URLS, findCsoPlayerByName() (+13 more)

### Community 20 - "OnlineVideoContainer.jsx"
Cohesion: 0.17
Nodes (17): firebase, OnlineVideo(), applyLocalMicToStream(), OnlineVideoContainer(), stopStream(), auth, db, firebaseConfig (+9 more)

### Community 21 - "OnlineHub.jsx"
Cohesion: 0.14
Nodes (20): clampLegs(), HostSetupForm(), PublicGamesList(), mapJoinError(), OnlineHub(), suggestGuestNameFromSettings(), clearLastOnlineSession(), LS_LAST_ONLINE_GAME_ID (+12 more)

### Community 22 - "with"
Cohesion: 0.08
Nodes (23): if, runs-on, steps, jobs, build_and_preview, name, on, permissions (+15 more)

### Community 23 - "authz.ts"
Cohesion: 0.20
Nodes (18): firebase-functions, CALLABLE_PUBLIC, googleEmailOf(), googleUidOf(), hashCancelToken(), hashOnlinePin(), isAnonymousAuth(), requireAuthUid() (+10 more)

### Community 24 - "submitTabletMatchUpdate.ts"
Cohesion: 0.16
Nodes (18): db, RegisterPayload, registerTabletBoardOnline, db, MatchType, stripUndefinedDeep(), SubmitPayload, submitTabletMatchUpdate (+10 more)

### Community 25 - "with"
Cohesion: 0.09
Nodes (22): runs-on, steps, jobs, build_and_deploy, name, on, push, branches (+14 more)

### Community 26 - "steps"
Cohesion: 0.09
Nodes (21): jobs, update-rankings, name, on, schedule, workflow_dispatch, contents, cron (+13 more)

### Community 27 - "cloudSyncAdapter.js"
Cohesion: 0.17
Nodes (13): css, createCloudSyncAdapter(), loadPreReg, mocked, deleteCloudTournament(), heartbeatTabletBoardPresence(), listenToCloudTournament(), loadTournamentSecrets() (+5 more)

### Community 28 - "@testing-library/react"
Cohesion: 0.14
Nodes (8): @testing-library/react, @testing-library/user-event, ActiveSessionBanner(), PauseMenuOverlay(), listeners, registrationsState, makePlayers(), makeTournamentData()

### Community 29 - "functions/package.json"
Cohesion: 0.10
Nodes (20): typescript, cheerio@^1.2.0, devDependencies, typescript@^5.7.3, vitest@^4.1.11, engines, node, vitest (+12 more)

### Community 30 - "index.ts"
Cohesion: 0.17
Nodes (15): requireGoogleUid(), claimAdminInvite, db, InviteTokens, inviteTokensOf(), loadInviteTokens(), verifyAdminInvite, runCsoRankingUpdate() (+7 more)

### Community 31 - "tabletKioskLock.js"
Cohesion: 0.21
Nodes (14): TabletKioskPinModal(), clearTabletKioskLock(), getTabletKioskLockStorageKey(), isTabletKioskSessionValid(), loadTabletKioskLocked(), normalizeKioskPinCandidate(), persistTabletKioskLocked(), resolveTabletKioskPin() (+6 more)

### Community 32 - "tournamentSync.js"
Cohesion: 0.22
Nodes (18): archivePastTournamentAndDeleteActive(), buildPublicTournamentPayload(), buildRegisterTabletBoardOnlineUrl(), cloneJsonSafe(), computePublicCounts(), deletePublicLiveTournamentByPin(), existingFieldsForPatch(), inferEventStartAt() (+10 more)

### Community 33 - "onlineGamesService.js"
Cohesion: 0.20
Nodes (14): abandonOnlineGameSession(), buildGameFormatLabel(), completeOnlineGameSession(), createOnlineGame(), ensureAnonymousAuth(), hashOnlinePin(), joinOnlineGame(), randomFourDigitPin() (+6 more)

### Community 34 - "ref_vitest"
Cohesion: 0.18
Nodes (11): applyTabletCheckInCloudPatch(), bracketMatchKey(), findCloudGroupMatch(), groupCompletedMergeUnchanged(), groupMatchKeys(), mergeAdminBracketFromTabletCloud(), mergeAdminGroupMatchesFromTabletCloud(), deepEqual() (+3 more)

### Community 35 - "doublesThrowOrder.js"
Cohesion: 0.22
Nodes (13): DoublesThrowerPicker(), settings, attachDoublesRecordFields(), buildDoublesSettingsFromSlots(), collectLegStarters(), computeMemberStatsFromLegs(), deriveThrowerFromHistory(), getTeamMembers() (+5 more)

### Community 36 - "normalizeCompetitionType"
Cohesion: 0.27
Nodes (12): ImportToTournamentButton(), RegistrationForm(), registerPlayerApi(), allowsPairing(), COMPETITION_TYPES, countConfirmedTeams(), normalizeCompetitionType(), normalizeFeeMode() (+4 more)

### Community 37 - "firebase-admin"
Cohesion: 0.18
Nodes (15): firebase-admin, dependencies, firebase-admin@^13.0.2, firebase-functions@^6.3.0, db, itemKey(), listMyRegistrations, loadItemFromRegistration() (+7 more)

### Community 38 - "tournamentPreRegService.js"
Cohesion: 0.26
Nodes (14): PairStatusPanel(), callPreRegFunction(), claimAdminInviteAccess(), confirmPairApi(), createdAtMs(), declinePairApi(), listAvailablePartnersApi(), PREREG_NO_DB (+6 more)

### Community 39 - "TournamentBoardAssignment.jsx"
Cohesion: 0.29
Nodes (13): StickyActionBar(), Harness(), boardToGroupsMap(), distinctBoardNumbers(), EMPTY_BOARD_ASSIGNMENTS, findSharedBoards(), groupInputIsEmpty(), groupSharedBoards() (+5 more)

### Community 40 - "PaymentQrModal.jsx"
Cohesion: 0.32
Nodes (8): qrcode.react, PaymentQrModal(), SpdQrCard(), buildCzechBankAccount(), parseCzechBankAccount(), resolveBankAccountString(), czechAccountToIban(), generateSpdString()

### Community 41 - "compilerOptions"
Cohesion: 0.14
Nodes (13): compileOnSave, compilerOptions, esModuleInterop, module, noImplicitReturns, noUnusedLocals, outDir, skipLibCheck (+5 more)

### Community 42 - "ThemeContext.jsx"
Cohesion: 0.29
Nodes (10): AppNavBar(), renderWithTheme(), ThemeProbe(), normalizeTheme(), readInitialTheme(), THEME_STORAGE_KEY, ThemeContext, ThemeProvider() (+2 more)

### Community 43 - "unregisterPlayer.ts"
Cohesion: 0.23
Nodes (11): ApplyCancelResult, applyRegistrationCancel(), CancelledBy, createdAtMs(), isCancellableStatus(), db, fail(), TxFail (+3 more)

### Community 44 - "manifest.json"
Cohesion: 0.15
Nodes (12): background_color, description, dir, display, icons, id, name, orientation (+4 more)

### Community 45 - "publicResultsService.js"
Cohesion: 0.36
Nodes (11): getMatchesCount(), getPlayersCount(), getPublicResultById(), groupFeed(), listenPublicResultsFeed(), normalizeActiveDoc(), normalizeName(), normalizePublicDoc() (+3 more)

### Community 46 - "eslint.config.js"
Cohesion: 0.18
Nodes (10): eslint, @eslint/js, eslint-plugin-react-hooks, eslint-plugin-react-refresh, globals, eslint@^9.39.1, @eslint/js@^9.39.1, eslint-plugin-react-hooks@^7.0.1 (+2 more)

### Community 47 - "WaitingRoom.jsx"
Cohesion: 0.35
Nodes (8): GuestJoinPanel(), WaitingRoom(), buildVideoConstraint(), stopStream(), useLobbyMedia(), cancelOnlineGame(), subscribeOnlineGame(), updateHeartbeat()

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
Cohesion: 0.31
Nodes (9): formatStartsAt(), getStartsAtMs(), MyPreRegTournamentsList(), sortByNearestStart(), STATUS_FILTERS, STATUS_KEYS, statusBadgeClass(), listOwnerTournaments() (+1 more)

### Community 53 - "matchHistoryCloud.js"
Cohesion: 0.33
Nodes (8): deletePublicMatch(), deletePublicMatchesForUser(), isCloudDbReady(), matchesCollection(), PUBLIC_MATCHES_APP_ID, savePublicMatch(), loadMatchHistory, firestore

### Community 54 - "contextHelp.js"
Cohesion: 0.31
Nodes (8): buildHelpReturnState(), getCurrentRoute(), HELP_TOPIC_DEFAULT, HELP_TOPIC_TO_TAB, normalizeHelpTopic(), resolveHelpBackSectionKey(), resolveHelpTab(), sanitizeStep()

### Community 55 - "uiResumeStorage.js"
Cohesion: 0.36
Nodes (8): canUseStorage(), clearUiResume(), loadUiResume(), RESUME_SET, saveUiResume(), UI_RESUME_KEY, UI_RESUME_MAX_AGE_MS, UI_RESUME_STATES

### Community 56 - "preregTeamImport.js"
Cohesion: 0.44
Nodes (6): computeTeamSeed(), buildImportedTeam(), buildImportedTeams(), collectCheckedInPairs(), isPreregImportEligible(), memberFromReg()

### Community 57 - "@playwright/test"
Cohesion: 0.29
Nodes (4): @playwright/test, contrastRatio(), relativeLuminance(), @playwright/test@^1.62.1

### Community 58 - "tabletMatchPatch.ts"
Cohesion: 0.54
Nodes (6): applyMatchPatchPreservingTerminal(), buildTabletMatchDocPatch(), deriveTournamentStatus(), findBracketMatchLoc(), findGroupMatchIndex(), isMatchTerminal()

### Community 59 - "playerIdentity.js"
Cohesion: 0.50
Nodes (6): ACTIVE_PREREG_STATUSES, findDuplicatePlayer(), normalizePlayerNameKey(), playersAreSame(), resolveCsoPlayerId(), stableNamePlayerId()

### Community 60 - "tabletCheckInTimeout.js"
Cohesion: 0.46
Nodes (6): bumpRoleWarningCounts(), checkInSecondsAfterWarningAck(), TABLET_CHECKIN_AFTER_WARN1_SECONDS, TABLET_CHECKIN_AFTER_WARN2_SECONDS, TABLET_CHECKIN_DEFAULT_SECONDS, TABLET_CHECKIN_MAX_WARNINGS

### Community 61 - "dependencies"
Cohesion: 0.29
Nodes (7): react-dom, dependencies, firebase@^12.11.0, lucide-react@^1.7.0, qrcode.react@^4.2.0, react@^19.2.0, react-dom@^19.2.0

### Community 62 - "AdminVirtualKeyboardContext.jsx"
Cohesion: 0.48
Nodes (5): NumericKeyboard(), VirtualKeyboard(), AdminVirtualKeyboardContext, AdminVirtualKeyboardProvider(), computeInternalKeyboardEnabled()

### Community 63 - "GameCricket.jsx"
Cohesion: 0.38
Nodes (6): CricketMark(), DartsIndicator(), GameCricket(), INITIAL_MARKS, TARGETS, translations

### Community 64 - "TournamentHistory.jsx"
Cohesion: 0.57
Nodes (6): formatWhen(), readLocalHistory(), sortMs(), TournamentHistory(), load(), writeLocalHistory()

### Community 65 - "vite.config.js"
Cohesion: 0.33
Nodes (4): vite-plugin-pwa, @vitejs/plugin-react, vite-plugin-pwa@^0.19.8, @vitejs/plugin-react@^5.1.1

### Community 66 - "PostMatchView.jsx"
Cohesion: 0.60
Nodes (5): computePostMatchX01Stats(), emptyOnlinePlayerStats(), fillI18nTemplate(), PostMatchView(), sortLegMovesChrono()

### Community 67 - "matchKeepAlive.test.js"
Cohesion: 0.67
Nodes (4): isMatchParkedKept(), shouldKeepMatchUnderStats(), shouldMountMatchSurface(), parkedMatch

### Community 68 - "openExternalUrl.js"
Cohesion: 0.60
Nodes (5): clickAnchor(), handleExternalLinkClick(), isAndroidStandaloneOrTwa(), openExternalUrl(), toAbsoluteHttpUrl()

### Community 69 - "tournamentRanking.js"
Cohesion: 0.60
Nodes (4): hasDrawRankingSnapshot(), isTournamentRankingLocked(), stripPlayerRankingsForLive(), withRankingsLocked()

### Community 70 - "isMatchTerminal"
Cohesion: 0.70
Nodes (3): deriveTournamentStatus(), applyMatchPatchPreservingTerminal(), isMatchTerminal()

### Community 71 - "appNavigation.js"
Cohesion: 0.60
Nodes (3): resolveAppNav(), shouldParkTournamentSession(), TOURNAMENT_PARKABLE_STATES

### Community 73 - "lazyScreen"
Cohesion: 0.67
Nodes (3): lazyScreen(), LazyWrapped(), ScreenFallback()

## Knowledge Gaps
- **4 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `react` to `VenueDisplayView.jsx`, `tournamentLogic.js`, `TournamentGroupsView.jsx`, `App.jsx`, `AppMain.jsx`, `TournamentPreRegSetup.jsx`, `RegistrationAdminPanel.jsx`, `PublicTournamentDirectory.jsx`, `TournamentSetup.jsx`, `simple-dart-counter/package.json`, `GameX01.jsx`, `TabletBoardQrPanel.jsx`, `csoRanking.js`, `OnlineVideoContainer.jsx`, `OnlineHub.jsx`, `@testing-library/react`, `tabletKioskLock.js`, `doublesThrowOrder.js`, `normalizeCompetitionType`, `tournamentPreRegService.js`, `TournamentBoardAssignment.jsx`, `PaymentQrModal.jsx`, `ThemeContext.jsx`, `WaitingRoom.jsx`, `MatchStatsView.jsx`, `MyPreRegTournamentsList.jsx`, `dependencies`, `AdminVirtualKeyboardContext.jsx`, `GameCricket.jsx`, `TournamentHistory.jsx`, `PostMatchView.jsx`?**
  _High betweenness centrality (0.114) - this node is a cross-community bridge._
- **Should `VenueDisplayView.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.05444507900247478 - nodes in this community are weakly interconnected._
- **Why does `firebase-functions` connect `authz.ts` to `csoRankingScraper.ts`, `firebase-admin`, `unregisterPlayer.ts`, `createManualRegistration.ts`, `pairing.ts`, `registerPlayer.ts`, `submitTabletMatchUpdate.ts`, `functions/package.json`, `index.ts`?**
  _High betweenness centrality (0.044) - this node is a cross-community bridge._
- **Should `lanRelay.js` be split into smaller, more focused modules?**
  _Cohesion score 0.05949367088607595 - nodes in this community are weakly interconnected._
- **Why does `lucide-react` connect `react` to `VenueDisplayView.jsx`, `tournamentLogic.js`, `TournamentGroupsView.jsx`, `AppMain.jsx`, `TournamentPreRegSetup.jsx`, `RegistrationAdminPanel.jsx`, `PublicTournamentDirectory.jsx`, `TournamentSetup.jsx`, `simple-dart-counter/package.json`, `GameX01.jsx`, `TabletBoardQrPanel.jsx`, `csoRanking.js`, `OnlineVideoContainer.jsx`, `OnlineHub.jsx`, `@testing-library/react`, `tabletKioskLock.js`, `normalizeCompetitionType`, `tournamentPreRegService.js`, `TournamentBoardAssignment.jsx`, `PaymentQrModal.jsx`, `ThemeContext.jsx`, `WaitingRoom.jsx`, `MatchStatsView.jsx`, `MyPreRegTournamentsList.jsx`, `dependencies`, `GameCricket.jsx`, `TournamentHistory.jsx`?**
  _High betweenness centrality (0.038) - this node is a cross-community bridge._
- **Should `tournamentLogic.js` be split into smaller, more focused modules?**
  _Cohesion score 0.06486486486486487 - nodes in this community are weakly interconnected._
- **Should `TournamentGroupsView.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.08892921960072596 - nodes in this community are weakly interconnected._