import {
  doc,
  getDoc,
  setDoc,
  deleteDoc,
  deleteField,
  onSnapshot,
  collection,
  addDoc,
  Timestamp,
  serverTimestamp,
  runTransaction,
} from 'firebase/firestore';
import { getFunctions, httpsCallable } from 'firebase/functions';
import { app, auth, db } from '../firebase';
import { deepEqual } from '../utils/deepEqual';
import { isMatchTerminal } from '../utils/matchTerminal';
import { buildTournamentFieldPatch } from '../utils/tournamentCloudPatch';

const COLLECTION = 'active_tournaments';
const PAST_COLLECTION = 'past_tournaments';
const PUBLIC_COLLECTION = 'public_tournaments';
const SECRETS_COLLECTION = 'tournament_secrets';
const PINS_COLLECTION = 'tournament_pins';
const FUNCTIONS_REGION = 'europe-west1';

function resolveFunctionsProjectId() {
  const fromApp = String(app?.options?.projectId ?? '').trim();
  if (fromApp) return fromApp;
  return 'simple-dart-counter-12ff2';
}

function buildRegisterTabletBoardOnlineUrl() {
  const projectId = resolveFunctionsProjectId();
  return `https://${FUNCTIONS_REGION}-${projectId}.cloudfunctions.net/registerTabletBoardOnline`;
}

/**
 * Odvození stavu turnaje pro cloud: příprava (jen draft), běží, nebo dokončen.
 */
function deriveTournamentStatus({ tournamentData, groupMatches, tournamentBracket }) {
  if (!tournamentData) return 'preparing';
  const gm = Array.isArray(groupMatches) ? groupMatches : [];
  const bracketMatches = Array.isArray(tournamentBracket)
    ? tournamentBracket.flatMap((r) => (Array.isArray(r?.matches) ? r.matches : []))
    : [];
  const allMatches = [...gm, ...bracketMatches];
  if (allMatches.length === 0) return 'running';
  const allDone = allMatches.every(isMatchTerminal);
  return allDone ? 'finished' : 'running';
}

/** Hluboká kopie přes JSON – vyhodí undefined v objektech (Firestore je nepodporuje). */
function cloneJsonSafe(value, fallback) {
  try {
    return JSON.parse(JSON.stringify(value ?? fallback));
  } catch (e) {
    console.warn('cloneJsonSafe:', e);
    return fallback;
  }
}

/** Odstraní undefined z vnořených objektech (Firestore). */
function stripUndefinedDeep(val) {
  if (val === undefined) return undefined;
  if (val === null || typeof val !== 'object') return val;
  if (Array.isArray(val)) {
    return val.map((x) => stripUndefinedDeep(x));
  }
  const out = {};
  for (const [k, v] of Object.entries(val)) {
    if (v === undefined) continue;
    const nv = stripUndefinedDeep(v);
    if (nv !== undefined) out[k] = nv;
  }
  return out;
}

function requireGoogleUid() {
  const uid = auth?.currentUser?.uid;
  if (!uid || auth.currentUser?.isAnonymous) return null;
  return uid;
}

/** Oddělí heslo tabletů a QR tokeny od veřejného stavu turnaje. */
export function splitTournamentSecrets(tournamentData) {
  if (!tournamentData || typeof tournamentData !== 'object') {
    return { publicData: tournamentData, secrets: null };
  }
  const { tabletPassword, boardAuthTokens, kioskPin, ...rest } = tournamentData;
  const secrets = {};
  const password = tabletPassword != null ? String(tabletPassword).trim().slice(0, 5) : '';
  if (password) secrets.tabletPassword = password;
  const kp = String(kioskPin ?? '').trim();
  const tournamentPin = String(tournamentData.pin ?? tournamentData.tournamentId ?? '').trim();
  if (/^\d{4}$/.test(kp) && kp !== tournamentPin) secrets.kioskPin = kp;
  if (boardAuthTokens && typeof boardAuthTokens === 'object' && Object.keys(boardAuthTokens).length) {
    secrets.boardAuthTokens = boardAuthTokens;
  }
  return {
    publicData: rest,
    secrets: Object.keys(secrets).length ? secrets : null,
  };
}

function stripSecretsFromListenerData(raw) {
  if (!raw || typeof raw !== 'object') return raw;
  const td = raw.tournamentData;
  if (!td || typeof td !== 'object') return raw;
  if (!('tabletPassword' in td) && !('boardAuthTokens' in td) && !('kioskPin' in td)) return raw;
  const { publicData } = splitTournamentSecrets(td);
  return { ...raw, tournamentData: publicData };
}

function publicResultIdFromPin(pin) {
  const p = String(pin ?? '').trim();
  if (!/^\d{4}$/.test(p)) return '';
  return `live-${p}`;
}

function inferEventStartAt(tournamentData) {
  const fromStartedAt = tournamentData?.startedAt ?? tournamentData?.meta?.startedAt;
  if (fromStartedAt) return fromStartedAt;
  const fromMeta = tournamentData?.meta?.startsAt;
  if (fromMeta) return fromMeta;
  const fromDate = tournamentData?.date;
  return fromDate || null;
}

function sanitizePublicTournamentData(tournamentData, pin) {
  const td = tournamentData && typeof tournamentData === 'object' ? tournamentData : {};
  const startScore = Number(td.startScore ?? 501) || 501;
  const outMode = String(td.outMode ?? 'double');
  const format = String(td.tournamentFormat ?? td.format ?? 'groups_bracket');
  const groupsLegs = Number(td.groupsLegs ?? td.groupLegs ?? td.legsGroup ?? 2) || 2;
  const bracketLegs = Number(td.bracketKoLegs ?? td.bracketLegs ?? td.legsKo ?? 3) || 3;
  const prelimLegs = td.prelimLegs == null ? null : Number(td.prelimLegs) || 0;
  const numBoards =
    Number(td.boardsCount ?? td.totalBoards ?? td.numBoards ?? 1) || 1;

  return {
    name: String(td.name ?? td.tournamentName ?? '').trim() || '(bez názvu)',
    pin: String(pin ?? td.pin ?? '').trim(),
    startScore,
    outMode,
    tournamentFormat: format,
    groupsLegs,
    bracketLegs,
    bracketKoLegs: bracketLegs,
    prelimLegs,
    numBoards,
    promotersCount: td.promotersCount ?? td.promotersPerGroup ?? td.advancePerGroup ?? 2,
    venueName: td.venueName ?? '',
    meta: {
      startsAt: inferEventStartAt(td),
      competitionType: td?.meta?.competitionType ?? td.competitionType ?? 'singles',
    },
  };
}

function computePublicCounts(groups, groupMatches, tournamentBracket) {
  const playersCount = Array.isArray(groups)
    ? groups.reduce((sum, g) => sum + (Array.isArray(g?.players) ? g.players.length : 0), 0)
    : 0;
  const groupMatchesCount = Array.isArray(groupMatches) ? groupMatches.length : 0;
  const bracketMatchesCount = Array.isArray(tournamentBracket)
    ? tournamentBracket.reduce(
        (sum, r) => sum + (Array.isArray(r?.matches) ? r.matches.length : 0),
        0
      )
    : 0;
  return {
    playersCount,
    matchesCount: groupMatchesCount + bracketMatchesCount,
  };
}

function buildPublicTournamentPayload({
  pin,
  status,
  source = 'active',
  tournamentData,
  groups,
  groupMatches,
  tournamentBracket,
  ownerUid = null,
}) {
  const safeTd = sanitizePublicTournamentData(tournamentData, pin);
  const safeGroups = cloneJsonSafe(groups, []);
  const safeGroupMatches = cloneJsonSafe(groupMatches, []);
  const safeBracket = cloneJsonSafe(tournamentBracket, []);
  const counts = computePublicCounts(safeGroups, safeGroupMatches, safeBracket);

  return stripUndefinedDeep({
    pin: String(pin ?? '').trim(),
    source,
    status: status === 'finished' ? 'finished' : 'live',
    name: safeTd.name,
    location: safeTd.venueName || '',
    eventStartAt: safeTd?.meta?.startsAt ?? null,
    updatedAt: Timestamp.now(),
    ownerUid: ownerUid || null,
    playersCount: counts.playersCount,
    matchesCount: counts.matchesCount,
    tournamentData: safeTd,
    groups: safeGroups,
    groupMatches: safeGroupMatches,
    tournamentBracket: safeBracket,
  });
}

async function upsertPublicTournamentByPin(pin, payload, merge = true) {
  if (!db) return;
  const id = publicResultIdFromPin(pin);
  if (!id || !payload) return;
  await setDoc(doc(db, PUBLIC_COLLECTION, id), payload, { merge });
}

async function deletePublicLiveTournamentByPin(pin) {
  if (!db) return;
  const id = publicResultIdFromPin(pin);
  if (!id) return;
  await deleteDoc(doc(db, PUBLIC_COLLECTION, id));
}

/** Všechny možné klíče zápasu — kvůli matchId vs id mezi adminem a tabletem. */
function groupMatchKeys(m) {
  if (!m) return [];
  const keys = [];
  if (m.matchId != null && String(m.matchId) !== '') keys.push(`mid:${String(m.matchId)}`);
  if (m.id != null && String(m.id) !== '') keys.push(`mid:${String(m.id)}`);
  keys.push(`g:${m.groupId ?? m.group}-${m.player1Id}-${m.player2Id}-${m.round ?? 'x'}`);
  // bez round (někdy chybí na jedné straně)
  keys.push(`g:${m.groupId ?? m.group}-${m.player1Id}-${m.player2Id}`);
  return [...new Set(keys.filter(Boolean))];
}

function bracketMatchKey(m) {
  if (!m) return '';
  const id = m.id ?? m.matchId;
  if (id != null && String(id) !== '') return `bid:${id}`;
  return '';
}

function findCloudGroupMatch(cloudByKey, local) {
  for (const k of groupMatchKeys(local)) {
    const hit = cloudByKey.get(k);
    if (hit) return hit;
  }
  return null;
}

function existingFieldsForPatch(cloud) {
  return cloneJsonSafe(
    {
      tournamentData: cloud?.tournamentData ?? null,
      groups: Array.isArray(cloud?.groups) ? cloud.groups : [],
      groupMatches: Array.isArray(cloud?.groupMatches) ? cloud.groupMatches : [],
      tournamentBracket: Array.isArray(cloud?.tournamentBracket) ? cloud.tournamentBracket : [],
      status: cloud?.status ?? null,
      ownerUid: cloud?.ownerUid ?? null,
    },
    {}
  );
}

/**
 * @param {string} pin – ID dokumentu (4místný PIN)
 * @param {{ tournamentData?: object|null, groups?: array, groupMatches?: array, tournamentBracket?: array }} tournamentState
 */
export async function syncTournamentToCloud(pin, tournamentState) {
  if (!db || !pin) return;
  const id = String(pin).trim();
  if (!/^\d{4}$/.test(id)) return;

  const ownerUid = requireGoogleUid();
  if (!ownerUid) return;

  const safeState = cloneJsonSafe(tournamentState, {});
  if (!safeState || typeof safeState !== 'object') return;

  const groups = Array.isArray(safeState.groups) ? safeState.groups : [];
  const localGroupMatches = Array.isArray(safeState.groupMatches) ? safeState.groupMatches : [];
  const localBracket = Array.isArray(safeState.tournamentBracket)
    ? safeState.tournamentBracket
    : [];
  const tournamentData = safeState.tournamentData ?? null;

  const ref = doc(db, COLLECTION, id);
  let writeMode = 'skip';
  let wroteTournamentData = false;
  let mirror = {
    publicSynced: null,
    groups,
    groupMatches: localGroupMatches,
    tournamentBracket: localBracket,
    status: 'running',
  };

  try {
    await runTransaction(db, async (transaction) => {
      const snap = await transaction.get(ref);
      const exists = typeof snap.exists === 'function' ? snap.exists() : snap.exists;
      const cloud = exists ? snap.data() || {} : {};

      let groupMatches = localGroupMatches;
      let tournamentBracket = localBracket;
      if (exists) {
        groupMatches = mergeAdminGroupMatchesFromTabletCloud(
          groupMatches,
          Array.isArray(cloud.groupMatches) ? cloud.groupMatches : []
        );
        tournamentBracket = mergeAdminBracketFromTabletCloud(
          tournamentBracket,
          Array.isArray(cloud.tournamentBracket) ? cloud.tournamentBracket : []
        );
      }

      const tournamentDataSynced =
        tournamentData && groups.length > 0 ? { ...tournamentData, groups } : tournamentData;
      const { publicData } = splitTournamentSecrets(tournamentDataSynced);
      const publicSynced =
        publicData && groups.length > 0 && !publicData.groups
          ? { ...publicData, groups }
          : publicData;
      const status = deriveTournamentStatus({
        tournamentData: publicSynced,
        groupMatches,
        tournamentBracket,
      });
      const payload = cloneJsonSafe(
        {
          tournamentData: publicSynced,
          groups,
          groupMatches,
          tournamentBracket,
          status,
          lastUpdated: new Date().toISOString(),
          ownerUid,
        },
        null
      );
      if (payload == null) return;

      mirror = { publicSynced, groups, groupMatches, tournamentBracket, status };

      const plan = buildTournamentFieldPatch(
        exists ? existingFieldsForPatch(cloud) : null,
        payload
      );
      writeMode = plan.mode;
      if (plan.mode === 'skip') return;
      if (plan.mode === 'create') {
        wroteTournamentData = true;
        transaction.set(ref, plan.payload);
        return;
      }
      wroteTournamentData = Object.prototype.hasOwnProperty.call(plan.patch, 'tournamentData');
      const update = { ...plan.patch };
      if (!wroteTournamentData) {
        update['tournamentData.tabletPassword'] = deleteField();
        update['tournamentData.boardAuthTokens'] = deleteField();
        update['tournamentData.kioskPin'] = deleteField();
      }
      transaction.update(ref, update);
    });
  } catch (err) {
    console.warn('syncTournamentToCloud: transaction failed', err);
    return;
  }

  if (writeMode === 'skip') return;

  if (writeMode === 'create') {
    try {
      await setDoc(
        doc(db, PINS_COLLECTION, id),
        { ownerUid, updatedAt: serverTimestamp() },
        { merge: true }
      );
    } catch (err) {
      console.warn('syncTournamentToCloud: tournament_pins write failed', err);
    }
  }

  const { secrets } = splitTournamentSecrets(
    tournamentData && groups.length > 0 ? { ...tournamentData, groups } : tournamentData
  );
  if (secrets && (writeMode === 'create' || wroteTournamentData)) {
    try {
      await setDoc(
        doc(db, SECRETS_COLLECTION, id),
        {
          ownerUid,
          ...secrets,
          updatedAt: serverTimestamp(),
        },
        { merge: true }
      );
    } catch (err) {
      console.warn('syncTournamentToCloud: tournament_secrets write failed', err);
    }
  }

  try {
    const publicPayload = buildPublicTournamentPayload({
      pin: id,
      status: mirror.status,
      source: 'active',
      tournamentData: mirror.publicSynced,
      groups: mirror.groups,
      groupMatches: mirror.groupMatches,
      tournamentBracket: mirror.tournamentBracket,
      ownerUid,
    });
    await upsertPublicTournamentByPin(id, publicPayload, true);
  } catch (err) {
    console.warn('syncTournamentToCloud public mirror failed:', err);
  }
}

/**
 * Smaže aktivní turnaj v cloudu (např. při ukončení administrátorem).
 */
export async function deleteCloudTournament(pin) {
  if (!db || !pin) return;
  const id = String(pin).trim();
  if (!/^\d{4}$/.test(id)) return;
  const ref = doc(db, COLLECTION, id);
  await deleteDoc(ref);
  try {
    await deleteDoc(doc(db, SECRETS_COLLECTION, id));
  } catch (err) {
    console.warn('deleteCloudTournament secrets delete failed:', err);
  }
  try {
    await deletePublicLiveTournamentByPin(id);
  } catch (err) {
    console.warn('deleteCloudTournament public mirror delete failed:', err);
  }
}

/**
 * Uloží dokončený turnaj do `past_tournaments` a teprve poté smaže `active_tournaments/{pin}`.
 * @param {string} userId
 * @param {string} pin
 * @param {string} name
 * @param {{ tournamentData?: object|null, groups?: array, groupMatches?: array, tournamentBracket?: array }} fullData
 */
export async function archivePastTournamentAndDeleteActive(userId, pin, name, fullData) {
  if (!db || !userId) throw new Error('archivePastTournament: missing db or userId');
  const id = String(pin).trim();
  if (!/^\d{4}$/.test(id)) throw new Error('archivePastTournament: invalid PIN');

  const safeData = cloneJsonSafe(fullData, null);
  if (safeData == null || typeof safeData !== 'object') {
    throw new Error('archivePastTournament: invalid data');
  }

  const ownerUid = userId;
  const { publicData } = splitTournamentSecrets(safeData.tournamentData ?? null);
  const archivedData = {
    ...safeData,
    tournamentData: publicData,
  };

  const payload = stripUndefinedDeep({
    // Backward compatibility: keep `userId`, but new field is `ownerId`.
    ownerId: userId,
    userId,
    date: Timestamp.now(),
    name: String(name || '').trim() || '(bez názvu)',
    data: archivedData,
  });
  if (!payload) throw new Error('archivePastTournament: empty payload');

  await addDoc(collection(db, PAST_COLLECTION), payload);
  await deleteDoc(doc(db, COLLECTION, id));
  try {
    await deleteDoc(doc(db, SECRETS_COLLECTION, id));
  } catch (err) {
    console.warn('archivePastTournament secrets delete failed:', err);
  }
  try {
    const publicPayload = buildPublicTournamentPayload({
      pin: id,
      status: 'finished',
      source: 'archive',
      tournamentData: publicData,
      groups: archivedData.groups ?? [],
      groupMatches: archivedData.groupMatches ?? [],
      tournamentBracket: archivedData.tournamentBracket ?? [],
      ownerUid,
    });
    await addDoc(collection(db, PUBLIC_COLLECTION), publicPayload);
    await deletePublicLiveTournamentByPin(id);
  } catch (err) {
    console.warn('archivePastTournamentAndDeleteActive public mirror failed:', err);
  }
}

/**
 * Tablet: aktualizace zápasu přes Cloud Function (bez Google loginu).
 * Ověření PIN + volitelné heslo terče probíhá na serveru.
 * @param {string} pin
 * @param {'group'|'bracket'} matchType
 * @param {string} matchId
 * @param {Record<string, unknown>} matchUpdates
 * @param {{ tabletPassword?: string }} [opts]
 */
/**
 * Tablet: označí terč jako online po naskenování QR (Cloud Function, bez Google loginu).
 * @param {string} pin
 * @param {string|number} board
 * @param {string} token
 * @param {{ status?: 'online'|'offline', tabletPassword?: string }} [opts]
 */
export async function registerTabletBoardOnline(pin, board, token, opts = {}) {
  if (!app) throw new Error('Firebase app není dostupná.');
  const id = String(pin ?? '').trim();
  if (!/^\d{4}$/.test(id)) throw new Error('Neplatný PIN turnaje.');
  const boardStr = String(board ?? '').replace(/\D/g, '').slice(0, 2);
  const boardNum = parseInt(boardStr, 10);
  if (!Number.isFinite(boardNum) || boardNum < 1) throw new Error('Neplatné číslo terče.');
  const authToken = String(token ?? '').trim();
  const tabletPassword = String(opts.tabletPassword ?? '').trim().slice(0, 5);
  if (!authToken && !tabletPassword) throw new Error('Chybí autorizační token.');

  const functions = getFunctions(app, FUNCTIONS_REGION);
  const fn = httpsCallable(functions, 'registerTabletBoardOnline');
  try {
    await fn({
      pin: id,
      board: boardStr,
      token: authToken || undefined,
      tabletPassword: tabletPassword || undefined,
      status: opts.status === 'offline' ? 'offline' : 'online',
    });
  } catch (err) {
    const message =
      err && typeof err === 'object' && 'message' in err ? String(err.message) : '';
    const clean = message
      .replace(/^Firebase:\s*/i, '')
      .replace(/^functions\/[a-z-]+:\s*/i, '')
      .trim();
    throw new Error(clean || 'Nepodařilo se potvrdit připojení tabletu.');
  }
}

/**
 * Herní tablet: heartbeat stavu terče (online + lastSeen).
 * @param {{ pin: string, board: string|number, boardToken?: string, tabletPassword?: string }} presence
 */
export async function heartbeatTabletBoardPresence(presence) {
  const pin = String(presence?.pin ?? '').trim();
  const board = String(presence?.board ?? '').trim();
  const boardToken = String(presence?.boardToken ?? '').trim();
  const tabletPassword = String(presence?.tabletPassword ?? '').trim().slice(0, 5);
  if (!/^\d{4}$/.test(pin) || !board) return;
  await registerTabletBoardOnline(pin, board, boardToken, {
    tabletPassword,
    status: 'online',
  });
}

/**
 * Herní tablet: explicitní odpojení terče (offline + lastSeen).
 * @param {{ pin: string, board: string|number, boardToken?: string, tabletPassword?: string }} presence
 */
export async function releaseTabletBoardPresence(presence) {
  const pin = String(presence?.pin ?? '').trim();
  const board = String(presence?.board ?? '').trim();
  const boardToken = String(presence?.boardToken ?? '').trim();
  const tabletPassword = String(presence?.tabletPassword ?? '').trim().slice(0, 5);
  if (!/^\d{4}$/.test(pin) || !board) return;
  await registerTabletBoardOnline(pin, board, boardToken, {
    tabletPassword,
    status: 'offline',
  });
}

/**
 * Herní tablet: best-effort release v beforeunload (fetch keepalive).
 * @param {{ pin: string, board: string|number, boardToken?: string, tabletPassword?: string }} presence
 */
export function releaseTabletBoardPresenceOnUnload(presence) {
  const pin = String(presence?.pin ?? '').trim();
  const board = String(presence?.board ?? '').replace(/\D/g, '').slice(0, 2);
  const boardToken = String(presence?.boardToken ?? '').trim();
  const tabletPassword = String(presence?.tabletPassword ?? '').trim().slice(0, 5);
  if (!/^\d{4}$/.test(pin) || !board || (!boardToken && !tabletPassword)) return;
  const url = buildRegisterTabletBoardOnlineUrl();
  const body = JSON.stringify({
    data: {
      pin,
      board,
      token: boardToken || undefined,
      tabletPassword: tabletPassword || undefined,
      status: 'offline',
    },
  });
  try {
    fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body,
      keepalive: true,
      credentials: 'omit',
    }).catch(() => {});
  } catch {
    /* ignore unload errors */
  }
}

export async function updateCloudMatchFromTablet(pin, matchType, matchId, matchUpdates, opts = {}) {
  if (!app) throw new Error('Firebase app není dostupná.');
  const id = String(pin ?? '').trim();
  if (!/^\d{4}$/.test(id)) throw new Error('Neplatný PIN turnaje.');
  const mt = matchType === 'bracket' ? 'bracket' : matchType === 'group' ? 'group' : null;
  if (!mt) throw new Error('Neplatný typ zápasu.');
  const mid = String(matchId ?? '').trim();
  if (!mid) throw new Error('Chybí ID zápasu.');
  const rawPatches = matchUpdates && typeof matchUpdates === 'object' ? matchUpdates : {};
  const patches = stripUndefinedDeep(rawPatches);
  if (!patches || typeof patches !== 'object' || Object.keys(patches).length === 0) {
    throw new Error('Chybí data zápasu.');
  }

  const functions = getFunctions(app, FUNCTIONS_REGION);
  const fn = httpsCallable(functions, 'submitTabletMatchUpdate');
  try {
    await fn({
      pin: id,
      matchType: mt,
      matchId: mid,
      matchUpdates: patches,
      tabletPassword: String(opts.tabletPassword ?? '').trim().slice(0, 5) || undefined,
      board: opts.board != null ? String(opts.board).replace(/\D/g, '').slice(0, 2) : undefined,
      boardToken: String(opts.boardToken ?? '').trim() || undefined,
    });
  } catch (err) {
    const code = err && typeof err === 'object' && 'code' in err ? String(err.code) : '';
    const message =
      err && typeof err === 'object' && 'message' in err ? String(err.message) : '';
    const clean = message
      .replace(/^Firebase:\s*/i, '')
      .replace(/^functions\/[a-z-]+:\s*/i, '')
      .trim();
    const error = new Error(clean || 'Uložení zápasu do cloudu selhalo.');
    error.code = code.replace(/^functions\//, '') || 'tablet_match_update_failed';
    throw error;
  }
}

/** Porovnání polí, která tablet posílá u dokončeného zápasu (bez zbytečného přerenderu). */
function groupCompletedMergeUnchanged(local, merged) {
  const keys = [
    'status',
    'winnerId',
    'p1Sets',
    'p2Sets',
    'score1',
    'score2',
    'legsP1',
    'legsP2',
    'p1Avg',
    'p2Avg',
    'p1DartsTotal',
    'p2DartsTotal',
    'p1High',
    'p2High',
    'p1HighCheckout',
    'p2HighCheckout',
    'completedAt',
    'tabletStatus',
    'whoStarts',
    'isWalkover',
    'withdrawnPlayerId',
  ];
  for (const k of keys) {
    if ((local?.[k] ?? null) !== (merged?.[k] ?? null)) return false;
  }
  if (!deepEqual(local?.result ?? null, merged?.result ?? null)) return false;
  if (!deepEqual(local?.score ?? null, merged?.score ?? null)) return false;
  if (!deepEqual(local?.legDetails ?? null, merged?.legDetails ?? null)) return false;
  if (!deepEqual(local?.tabletCheckInPresent ?? null, merged?.tabletCheckInPresent ?? null)) {
    return false;
  }
  if (
    !deepEqual(
      local?.tabletTimeoutRoleWarningCounts ?? null,
      merged?.tabletTimeoutRoleWarningCounts ?? null
    )
  ) {
    return false;
  }
  if ((local?.tabletTimeoutWarningCount ?? null) !== (merged?.tabletTimeoutWarningCount ?? null)) {
    return false;
  }
  if (
    (local?.tabletTimeoutAdminAckedCount ?? null) !== (merged?.tabletTimeoutAdminAckedCount ?? null)
  ) {
    return false;
  }
  if (!deepEqual(local?.tabletCheckInResume ?? null, merged?.tabletCheckInResume ?? null)) {
    return false;
  }
  return true;
}

/**
 * Sloučení tablet check-in / timeout polí z cloudu do lokálního zápasu (admin).
 * Ignoruje zastaralé timeout_warning, pokud admin už dané varování potvrdil.
 */
function applyTabletCheckInCloudPatch(local, cloud, patch) {
  const localAcked = Number(local.tabletTimeoutAdminAckedCount) || 0;
  const cloudAcked = Number(cloud.tabletTimeoutAdminAckedCount) || 0;
  const cloudWarn = Number(cloud.tabletTimeoutWarningCount) || 0;
  const localWarn = Number(local.tabletTimeoutWarningCount) || 0;

  if (cloudAcked > localAcked) {
    patch.tabletTimeoutAdminAckedCount = cloudAcked;
  }

  if (cloudWarn > localWarn) {
    patch.tabletTimeoutWarningCount = cloudWarn;
  }

  if (cloud.tabletTimeoutRoleWarningCounts && typeof cloud.tabletTimeoutRoleWarningCounts === 'object') {
    const lr = local.tabletTimeoutRoleWarningCounts || {};
    const cr = cloud.tabletTimeoutRoleWarningCounts;
    const mergedRoles = {
      p1: Math.max(Number(lr.p1) || 0, Number(cr.p1) || 0),
      p2: Math.max(Number(lr.p2) || 0, Number(cr.p2) || 0),
      referee: Math.max(Number(lr.referee) || 0, Number(cr.referee) || 0),
    };
    if (
      !deepEqual(mergedRoles, {
        p1: Number(lr.p1) || 0,
        p2: Number(lr.p2) || 0,
        referee: Number(lr.referee) || 0,
      })
    ) {
      patch.tabletTimeoutRoleWarningCounts = mergedRoles;
    }
  }

  const effectiveAcked = Math.max(localAcked, cloudAcked, Number(patch.tabletTimeoutAdminAckedCount) || 0);
  const effectiveWarn = Math.max(localWarn, cloudWarn, Number(patch.tabletTimeoutWarningCount) || 0);

  if (cloud.tabletStatus === 'timeout_warning') {
    const warnLevel = effectiveWarn || 1;
    if (warnLevel > effectiveAcked) {
      patch.tabletStatus = 'timeout_warning';
      if (effectiveWarn > localWarn) patch.tabletTimeoutWarningCount = effectiveWarn;
      if (
        cloud.tabletCheckInPresent != null &&
        !deepEqual(cloud.tabletCheckInPresent, local.tabletCheckInPresent ?? null)
      ) {
        patch.tabletCheckInPresent = cloud.tabletCheckInPresent;
      }
      if (cloud.tabletCheckInResume == null && local.tabletCheckInResume != null) {
        patch.tabletCheckInResume = null;
      }
    }
  } else if (cloud.tabletStatus != null && cloud.tabletStatus !== local.tabletStatus) {
    patch.tabletStatus = cloud.tabletStatus;
  }

  if (cloud.whoStarts != null && cloud.whoStarts !== local.whoStarts) {
    patch.whoStarts = cloud.whoStarts;
  }

  const localResumeToken = Number(local.tabletCheckInResume?.token) || 0;
  const cloudResumeToken = Number(cloud.tabletCheckInResume?.token) || 0;
  if (cloudResumeToken > localResumeToken) {
    patch.tabletCheckInResume = cloud.tabletCheckInResume;
  }

  if (
    cloud.tabletCheckInPresent != null &&
    cloud.tabletStatus !== 'timeout_warning' &&
    !deepEqual(cloud.tabletCheckInPresent, local.tabletCheckInPresent ?? null)
  ) {
    patch.tabletCheckInPresent = cloud.tabletCheckInPresent;
  }
}

/**
 * Admin listener: sloučí do lokálních groupMatches dokončení a tablet pole z cloudu (bez přepisu celého turnaje).
 */
export function mergeAdminGroupMatchesFromTabletCloud(prevLocal, cloudList) {
  if (!Array.isArray(prevLocal) || !Array.isArray(cloudList)) return prevLocal;
  const cloudByKey = new Map();
  for (const m of cloudList) {
    for (const k of groupMatchKeys(m)) {
      if (k) cloudByKey.set(k, m);
    }
  }
  let changed = false;
  const next = prevLocal.map((local) => {
    const cloud = findCloudGroupMatch(cloudByKey, local);
    if (!cloud) return local;

    if (isMatchTerminal(cloud)) {
      // Preferuj novější dokončení, pokud jsou obě strany hotové
      if (isMatchTerminal(local)) {
        const lc = Number(local.completedAt) || 0;
        const cc = Number(cloud.completedAt) || 0;
        if (lc > cc) return local;
      }
      const merged = { ...local, ...cloud };
      if (groupCompletedMergeUnchanged(local, merged)) return local;
      changed = true;
      return merged;
    }

    // Cloud není hotový — lokální dokončený výsledek nesahej
    if (isMatchTerminal(local)) return local;

    const patch = {};
    applyTabletCheckInCloudPatch(local, cloud, patch);
    if (Object.keys(patch).length === 0) return local;
    changed = true;
    return { ...local, ...patch };
  });
  return changed ? next : prevLocal;
}

/**
 * Admin listener: stejné pro zápasy v pavouku (klíč podle id / matchId).
 */
export function mergeAdminBracketFromTabletCloud(prevLocal, cloudBracket) {
  if (!Array.isArray(prevLocal) || !Array.isArray(cloudBracket)) return prevLocal;
  const cloudByKey = new Map();
  for (const round of cloudBracket) {
    for (const m of round?.matches || []) {
      const k = bracketMatchKey(m);
      if (k) cloudByKey.set(k, m);
      const alt = m?.matchId != null && m?.id != null && String(m.matchId) !== String(m.id)
        ? `bid:${m.matchId}`
        : '';
      if (alt) cloudByKey.set(alt, m);
    }
  }
  let anyChanged = false;
  const next = prevLocal.map((round, ri) => {
    const cloudRound = cloudBracket[ri];
    if (!round?.matches || !cloudRound?.matches) return round;
    let roundChanged = false;
    const newMatches = round.matches.map((local) => {
      const k = bracketMatchKey(local);
      const cloud = k
        ? cloudByKey.get(k) ||
          (local.matchId != null ? cloudByKey.get(`bid:${local.matchId}`) : null) ||
          (local.id != null ? cloudByKey.get(`bid:${local.id}`) : null)
        : null;
      if (!cloud) return local;

      if (isMatchTerminal(cloud)) {
        if (isMatchTerminal(local)) {
          const lc = Number(local.completedAt) || 0;
          const cc = Number(cloud.completedAt) || 0;
          if (lc > cc) return local;
        }
        const merged = { ...local, ...cloud };
        if (groupCompletedMergeUnchanged(local, merged)) return local;
        roundChanged = true;
        return merged;
      }

      if (isMatchTerminal(local)) return local;

      const patch = {};
      applyTabletCheckInCloudPatch(local, cloud, patch);
      // Admin / synchronizace: doplnění chybějícího soupeře v čekajícím zápase (např. ruční oprava v cloudu).
      const mergeMissingSlot = (idKey, nameKey, altIdKey, altNameKey) => {
        const lid = local[idKey] ?? local[altIdKey];
        const cid = cloud[idKey] ?? cloud[altIdKey];
        if ((lid != null && lid !== '') || cid == null || cid === '') return;
        patch[idKey] = cid;
        const cn = cloud[nameKey] ?? cloud[altNameKey];
        if (cn != null && cn !== '') patch[nameKey] = cn;
      };
      mergeMissingSlot('player1Id', 'player1Name', 'p1Id', 'p1Name');
      mergeMissingSlot('player2Id', 'player2Name', 'p2Id', 'p2Name');

      if (Object.keys(patch).length === 0) return local;
      roundChanged = true;
      return { ...local, ...patch };
    });
    if (!roundChanged) return round;
    anyChanged = true;
    return { ...round, matches: newMatches };
  });
  return anyChanged ? next : prevLocal;
}


/**
 * Ověří, zda v cloudu existuje aktivní turnaj s daným PINem.
 * @param {string} pin
 * @returns {Promise<boolean>}
 */
export async function verifyTournamentPin(pin) {
  if (!db || !pin) return false;
  const id = String(pin).trim();
  if (!/^\d{4}$/.test(id)) return false;
  try {
    const ref = doc(db, COLLECTION, id);
    const docSnap = await getDoc(ref);
    const exists = typeof docSnap.exists === 'function' ? docSnap.exists() : docSnap.exists;
    return !!exists;
  } catch (err) {
    console.warn('verifyTournamentPin:', err);
    return false;
  }
}

/**
 * Herní tablet: ověří PIN + board token / heslo přes Cloud Function (tajemství nejsou ve veřejném dokumentu).
 * @param {string} pin
 * @param {string} [tabletPassword]
 * @returns {Promise<{ ok: boolean, reason?: 'not_found'|'bad_password'|'error', kioskPin?: string }>}
 */
export async function verifyTabletBoardAccess(pin, tabletPassword, opts = {}) {
  if (!app || !pin) return { ok: false, reason: 'error' };
  const id = String(pin).trim();
  if (!/^\d{4}$/.test(id)) return { ok: false, reason: 'not_found' };
  try {
    const functions = getFunctions(app, FUNCTIONS_REGION);
    const fn = httpsCallable(functions, 'verifyTabletBoardAccess');
    const result = await fn({
      pin: id,
      tabletPassword: String(tabletPassword ?? '').trim().slice(0, 5) || undefined,
      board: opts.board != null ? String(opts.board).replace(/\D/g, '').slice(0, 2) : undefined,
      boardToken: String(opts.boardToken ?? '').trim() || undefined,
    });
    const data = result?.data && typeof result.data === 'object' ? result.data : {};
    if (data.ok === true) {
      const kioskPin = String(data.kioskPin ?? '').trim();
      return /^\d{4}$/.test(kioskPin) ? { ok: true, kioskPin } : { ok: true };
    }
    const reason = data.reason === 'bad_password' ? 'bad_password' : 'not_found';
    return { ok: false, reason };
  } catch (err) {
    console.warn('verifyTabletBoardAccess:', err);
    return { ok: false, reason: 'error' };
  }
}

/**
 * Vlastník: načte heslo tabletů a QR tokeny z privátní kolekce.
 * @param {string} pin
 * @returns {Promise<{ tabletPassword?: string, kioskPin?: string, boardAuthTokens?: Record<string, string> }|null>}
 */
export async function loadTournamentSecrets(pin) {
  if (!db || !pin) return null;
  const id = String(pin).trim();
  if (!/^\d{4}$/.test(id)) return null;
  try {
    const snap = await getDoc(doc(db, SECRETS_COLLECTION, id));
    const exists = typeof snap.exists === 'function' ? snap.exists() : snap.exists;
    if (!exists) return null;
    const data = snap.data() || {};
    return {
      tabletPassword: data.tabletPassword != null ? String(data.tabletPassword) : '',
      kioskPin: /^\d{4}$/.test(String(data.kioskPin ?? '').trim()) ? String(data.kioskPin).trim() : '',
      boardAuthTokens:
        data.boardAuthTokens && typeof data.boardAuthTokens === 'object'
          ? data.boardAuthTokens
          : null,
    };
  } catch (err) {
    console.warn('loadTournamentSecrets:', err);
    return null;
  }
}

/**
 * Živý poslech dokumentu turnaje. Při smazání nebo neexistenci dokumentu volá callback(null).
 * @param {string} pin
 * @param {(data: object|null) => void} callback
 * @returns {() => void} unsubscribe
 */
export function listenToCloudTournament(pin, callback) {
  const notifyMissing = () => {
    try {
      callback(null);
    } catch {
      /* ignore */
    }
  };
  if (!db || !pin) {
    queueMicrotask(notifyMissing);
    return () => {};
  }
  const id = String(pin).trim();
  if (!/^\d{4}$/.test(id)) {
    queueMicrotask(notifyMissing);
    return () => {};
  }
  const ref = doc(db, COLLECTION, id);
  return onSnapshot(
    ref,
    (docSnap) => {
      const exists = typeof docSnap.exists === 'function' ? docSnap.exists() : docSnap.exists;
      if (!exists) {
        callback(null);
        return;
      }
      callback(stripSecretsFromListenerData(docSnap.data()));
    },
    (err) => {
      console.warn('listenToCloudTournament snapshot error:', err);
      notifyMissing();
    }
  );
}
