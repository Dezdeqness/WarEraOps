/* eslint-disable */
/* tslint:disable */
// @ts-nocheck
/*
 * ---------------------------------------------------------------
 * ## THIS FILE WAS GENERATED VIA SWAGGER-TYPESCRIPT-API        ##
 * ##                                                           ##
 * ## AUTHOR: acacode                                           ##
 * ## SOURCE: https://github.com/acacode/swagger-typescript-api ##
 * ---------------------------------------------------------------
 */

/** GET /v1/access — what this reader may do. Other people's roles and exceptions never leave the server. */
export interface AccessResponse {
  allMus: boolean;
  byDefault: boolean;
  features: Feature[];
  /** the units whose own data this reader may see; empty, with `allMus` false, means none of their own */
  mus: string[];
  /** A role's name: one of the built-in four, or one an operator added. */
  role: Role;
  /** when the config was last changed, and whether it is still the built-in one */
  updatedAt: number;
}

/** PUT /v1/admin/settings/budgets — the whole table at once; {} puts the defaults back. */
export interface AdminBudgetsRequest {
  /** Damage worth spending on a tier, by tier: the "to <tier>" cells of a battle list burn in the tier's colour when what the tier still costs is within its figure. A tier left out is never lit. */
  budgets: TierBudgets;
}

/** Who an admin push goes to: every device, one player's devices, or the subscriptions listed by id. */
export interface AdminSendRequest {
  /** which event to imitate; "test" with a title and text of your own is a plain message */
  event?: PushEventName;
  /** with to: "ids" */
  ids?: string[];
  text?: string;
  title?: string;
  to: "all" | "user" | "ids";
  /** with to: "user" */
  user?: string;
}

/** What one device made of an admin push. */
export interface AdminSendResult {
  body: string;
  error?: string;
  id: string;
  ok: boolean;
  title: string;
  transport: "webpush" | "expo";
}

/** One subscription as the admin panel lists it: the stored record, plus who it follows and where it lands. */
export interface AdminSubscription {
  /** what the browser called itself when it subscribed; older subscriptions have none */
  agent: string | null;
  /** what the device said about itself, when its browser offers that at all */
  client: ClientInfo | null;
  createdAt: number;
  /** the device it was subscribed from: "Android · Chrome", "iPhone · Safari", as far as it can be told */
  device: string;
  /** The switches a device can turn on; the numbers are "how early", 0 = off. */
  events: NotifyEvents;
  id: string;
  /** when something was last delivered to it, null while nothing has been */
  lastAt: number | null;
  /** last deliveries, newest first */
  log: DeliveryLogEntry[];
  /** the player's name, when this server could name them */
  name: string | null;
  /** where a push goes: the push service's host, or "expo" */
  target: string;
  transport: "webpush" | "expo";
  user: string;
}

export interface ApiError {
  error: ApiErrorCode;
  message?: string;
  /** seconds to wait before trying again (not_ready, rate_limited) */
  retryAfter?: number;
}

export type ApiErrorCode =
  | "not_found"
  | "rate_limited"
  | "upstream"
  | "bad_request"
  | "not_ready"
  | "forbidden"
  | "no_feature"
  | "too_many";

export interface BattleConfig {
  /** the rest of the game's battle config, as it comes */
  cfg: Record<string, number>;
  /** HP one hit costs */
  healthCost: number;
  pointsToWin: number;
  /** tick number → points it awards */
  tickPoints: Record<string, number>;
}

export interface BattleParams {
  /**
   * 24-hex battle id
   * @pattern ^[0-9a-f]{24}$
   * @example "6a8a01d98d14efa92d10f1d0"
   */
  id: string;
}

export interface BattleResponse {
  /** The rows of one pool and what each player earns from it. */
  battle: PoolRows;
  id: string;
  /** The rows of one pool and what each player earns from it. */
  round: PoolRows;
  updatedAt: number;
  users: Record<string, UserLite>;
}

export interface BattleSide {
  /** there is no bounty on this side unless this is here */
  bounty?: SideBounty;
  country: string;
  countryOrders: string[];
  muOrders: string[];
  region: string;
  wonRounds: number;
}

export interface BattleSummary {
  attacker: BattleSide;
  defender: BattleSide;
  id: string;
  pools: {
    battle: PoolSummary;
    round: PoolSummary;
  };
  round: RoundSummary;
  roundsToWin: number;
  /** war | resistance | revolution | tournament */
  type: string;
}

export interface BattlesResponse {
  battles: BattleSummary[];
  /** battles whose pools failed this cycle; they keep the data of the previous one */
  failed: string[];
  updatedAt: number;
}

/** A tier's stretch of a pool: which ranks get it and how much damage each end took. */
export interface Block {
  count: number;
  /** damage of the last rank still in it */
  floor: number;
  /** first and last rank of the block */
  from: number;
  /** Damage of the second-cheapest rank in the block — the next spot up from its floor. The price a tier column shows only passes the floor, so this says what the spot above it costs; `null` when the block holds one rank. */
  nextUp?: number | null;
  tier: Tier;
  to: number;
  /** damage of the best rank in the block */
  top: number;
}

/** What the device says about itself when it subscribes, so the admin panel can name it: the browser's own high-entropy hints where they exist (Chromium), and nothing but the user agent elsewhere (Safari, Firefox). Every field is optional — a browser gives what it chooses to. */
export interface ClientInfo {
  browser?: string;
  browserVersion?: string;
  /** the phone, when the browser tells: "Pixel 8" */
  model?: string;
  /** "Windows", "Android", "iOS", "macOS" */
  platform?: string;
  /** the system's version: "15.0.0" for Windows 11, "14" for Android, "17.4" for iOS */
  platformVersion?: string;
}

export interface CountryInfo {
  allianceId: string | null;
  allies: string[];
  code: string;
  defensivePacts: string[];
  /** core development, which sets the damage bonuses */
  dev: number;
  enemy: string | null;
  name: string;
}

/** A stretch of fighting: what it spends and what it buys. */
export interface DamageWindow {
  damage: number;
  /** hits the budget is worth on average, dodging counted in */
  hits: number;
  hours: number;
  hp: number;
  /** 'regen' = only what would be wasted, 'half' = half of it, 'now' = all in hand, 'hours' = with regen on top */
  kind: "regen" | "half" | "now" | "hours";
  /** whole meals eaten in it */
  meals: number;
  /** HP left over that cannot buy even one more hit at the full charge */
  spare: number;
  /** hits it pays for whatever happens: every one charged in full, nothing dodged */
  sure: number;
}

export interface DeliveryLogEntry {
  at: number;
  /** the battle it was about, when it was about one */
  battle?: string;
  /** the notification's own text, so the app can show what was sent without guessing */
  body?: string;
  error?: string;
  event: PushEventName;
  ok: boolean;
  title: string;
  /** where the notification pointed, as a route of this app ("./#/battles/mine/<id>") */
  url?: string;
}

export type Feature =
  | "battles.all"
  | "battles.mu"
  | "battles.mine"
  | "battle.details"
  | "ranking.full"
  | "pool.battle"
  | "summary.make"
  | "budgets.view"
  | "budgets.edit"
  | "player.pick"
  | "player.any"
  | "roster.view"
  | "damage.view"
  | "forecast.view"
  | "mu.choose"
  | "push.self"
  | "push.manage"
  | "admin.panel";

/** One damage bonus of a side, as the apps list it. */
export interface ForecastBonus {
  /** the exact value isn't public (a start date, an assumed rule): shown as ≈ */
  approx: boolean;
  key: string;
  percent: number;
}

export interface ForecastBonuses {
  approx: boolean;
  capped: boolean;
  list: ForecastBonus[];
  /** what applies after the caps, and what it was before them */
  percent: number;
  sum: number;
}

/** The forecast for one pool of one battle: the side that pays best and what it buys. */
export interface ForecastEntry {
  battleId: string;
  bonuses: ForecastBonuses;
  /** the item that rank takes with the forecast damage in */
  code: string;
  damage: number;
  damagePerHit: number;
  dealt: number;
  hits: number;
  hitsNow: number;
  hitsToNextTier: number | null;
  /** hours until the round can end (0 when the forecast is for right now) */
  hours: number;
  kind: PoolKind;
  ladder: ForecastStep[];
  /** bounty this pool has paid them so far */
  money: number;
  nextTier: Tier | null;
  rank: number;
  /** their row in the pool as it stands now (null = they haven't hit here yet) */
  row: RowTuple | null;
  side: ForecastSide;
  skills: Record<string, number>;
  tier: Tier;
  toNextTier: number | null;
  total: number;
}

/** What the forecast was asked for; echoed back so an app can tell which answer it holds. */
export interface ForecastOptions {
  food: string;
  horizon: "end" | "now";
  pill: boolean;
  /** their own battles, or every battle the server collects */
  scope?: "mine" | "all";
}

export interface ForecastParams {
  /** food eaten between hits; leave out for none */
  food?: "bread" | "steak" | "cookedFish";
  /** until the round can end, or only what they can hit right now */
  horizon?: "end" | "now";
  /**
   * 24-hex user id
   * @pattern ^[0-9a-f]{24}$
   * @example "6a8a01d98d14efa92d10f1d0"
   */
  id: string;
  /**
   * false = assume the pill keeps running
   * @default true
   */
  pill?: boolean;
  /** their own battles, or every collected one */
  scope?: "mine" | "all";
}

export interface ForecastResponse {
  /** what one hit does for them right now, before any battle's bonus */
  attack: number;
  battles: ForecastEntry[];
  hitFactor: number;
  hpPerHit: number;
  /** What the forecast was asked for; echoed back so an app can tell which answer it holds. */
  options: ForecastOptions;
  /** when the profile behind it was fetched (it is cached for a minute) */
  profileAt: number;
  updatedAt: number;
}

export type ForecastSide = "attacker" | "defender";

/** An item the player could reach in this pool, and what it costs them from where they stand. */
export interface ForecastStep {
  code: string;
  hits: number;
  need: number;
  /** within what they can still deal before the round ends */
  ok: boolean;
  /** the rank that holds it now */
  rank: number;
  skills: Record<string, number>;
  tier: Tier;
}

export type Function = object;

export interface InfoParams {
  id: string;
}

export interface ItemInfo {
  /** the stat ranges a roll can land in */
  stats: Record<string, any>;
  tier: Tier;
  /** where it is worn (weapon, helmet, …) */
  usage: string;
}

/** One MU the server collects for: what the picker shows before anything else is loaded. */
export interface MuListItem {
  /** collected and open to the apps; an inactive unit is listed but answers 403 */
  active: boolean;
  /** when it was added to the server */
  addedAt: number;
  avatar: string;
  /** the country it belongs to, as an id that /static names */
  country: string;
  id: string;
  members: number;
  name: string;
}

export interface MuMember {
  /** animated avatar (GIF) when they have one */
  animated: string | null;
  avatar: string;
  /** where they belong, as ids: the apps name them from /static and /mus */
  country: string;
  level: number;
  mu?: string;
  name: string;
  /** the same trimmed profile as /user/:id (the picker and the forecast read it) */
  profile: Profile | null;
  vitals: Vitals | null;
}

export interface MuParams {
  /**
   * 24-hex MU id
   * @pattern ^[0-9a-f]{24}$
   * @example "6a8a01d98d14efa92d10f1d0"
   */
  id: string;
}

export interface MuResponse {
  /** battles where members fight or the MU has an order */
  battles: {
    /** The rows of one pool and what each player earns from it. */
    battle: PoolRows;
    id: string;
    ordered: boolean;
    /** The rows of one pool and what each player earns from it. */
    round: PoolRows;
  }[];
  members: Record<string, MuMember>;
  mu: {
    avatar: string;
    id: string;
    members: string[];
    name: string;
    upgrades: Record<string, number>;
  };
  updatedAt: number;
}

/** GET /v1/mus — the MUs this server serves. Any other id answers 403. */
export interface MusResponse {
  mus: MuListItem[];
}

/** The switches a device can turn on; the numbers are "how early", 0 = off. */
export interface NotifyEvents {
  /** a bounty appeared in a battle the unit is ordered to */
  bounty: boolean;
  /** HP percent of the bar from which regen is about to go to waste */
  hpFull: number;
  /** a mercenary contract the unit has won: what to hit, and for how much */
  muContract: boolean;
  newMuBattle: boolean;
  /** minutes before the pill's buff runs out */
  pillEnd: number;
  /** minutes before the earliest possible round end */
  roundEnd: number;
  /** the most damage that tier may still cost the player in a battle for it to be listed (0 = no limit) */
  summaryMax: number;
  /** the tier the hourly summary is about (0 = no summary) */
  summaryTier: number;
  tierDrop: boolean;
}

/** A player below, and how far behind they are. */
export interface PlayerChaser {
  /** the tier of that item */
  actual: Tier;
  behind: number;
  /** the item this rank drops now ('' = no loot at this rank) */
  code: string;
  /** the item is better than its tier would give */
  lucky: boolean;
  name: string;
  /** 1 = most damage */
  rank: number;
  /** the item's rolled stats */
  skills: Record<string, number>;
  /** the tier this rank belongs to (`actual` is lower when the pool has run out of that tier) */
  tier: Tier;
  user: string;
  /** damage dealt (in this round, or in the whole battle) */
  value: number;
}

export interface PlayerPoolParams {
  /**
   * 24-hex battle id
   * @pattern ^[0-9a-f]{24}$
   * @example "6a8a01d98d14efa92d10f1d0"
   */
  battleId: string;
  /**
   * 24-hex user id
   * @pattern ^[0-9a-f]{24}$
   * @example "6a8a01d98d14efa92d10f1d0"
   */
  id: string;
  kind: "round" | "battle";
}

export interface PlayerPoolResponse {
  above: PlayerUpgrade[];
  animated: string | null;
  avatar: string;
  battle: string;
  below: PlayerChaser[];
  /** the same slot with a better roll, and the first drop of a higher tier */
  betterRoll: PlayerUpgrade | null;
  kind: "round" | "battle";
  level: number;
  /** the player's own row; null when they are not in this pool */
  me: PoolRow | null;
  /** what this pool has paid the player so far */
  money: number;
  name: string;
  nextTier: PlayerUpgrade | null;
  /** how many players the pool holds */
  players: number;
  updatedAt: number;
  user: string;
  /** HP, food and the damage one hit deals, as the picker and the sheet show them */
  vitals: Vitals | null;
}

/** A drop above the player: who holds it and what passing them costs. */
export interface PlayerUpgrade {
  /** the tier of that item */
  actual: Tier;
  /** the item this rank drops now ('' = no loot at this rank) */
  code: string;
  /** that damage in hits (null when the player's hit is unknown) */
  hits: number | null;
  /** the item is better than its tier would give */
  lucky: boolean;
  name: string;
  /** damage to add to pass its holder */
  need: number;
  /** how far along the way the player already is, 0..100 */
  progress: number;
  /** 1 = most damage */
  rank: number;
  /** the item's rolled stats */
  skills: Record<string, number>;
  /** the tier this rank belongs to (`actual` is lower when the pool has run out of that tier) */
  tier: Tier;
  user: string;
  /** damage dealt (in this round, or in the whole battle) */
  value: number;
}

export type PoolKind = "round" | "battle";

/** One player in a pool, as code should read it. */
export interface PoolRow {
  /** the tier of that item */
  actual: Tier;
  /** the item this rank drops now ('' = no loot at this rank) */
  code: string;
  /** the item is better than its tier would give */
  lucky: boolean;
  /** 1 = most damage */
  rank: number;
  /** the item's rolled stats */
  skills: Record<string, number>;
  /** the tier this rank belongs to (`actual` is lower when the pool has run out of that tier) */
  tier: Tier;
  user: string;
  /** damage dealt (in this round, or in the whole battle) */
  value: number;
}

/** The rows of one pool and what each player earns from it. */
export interface PoolRows {
  /** user → bounty, as the game pays it per 1k damage */
  money: Record<string, number>;
  rows: RowTuple[];
}

export interface PoolSummary {
  blocks: Block[];
  damage: number;
  players: number;
  updatedAt: number;
}

export interface PoolsResponse {
  pools: Record<
    string,
    {
      /** The rows of one pool and what each player earns from it. */
      battle: PoolRows;
      /** The rows of one pool and what each player earns from it. */
      round: PoolRows;
    }
  >;
  updatedAt: number;
}

/** user.getUserById, down to what the apps read of it. */
export interface Profile {
  _id?: string;
  animatedAvatarUrl?: string | null;
  avatarUrl?: string;
  buffs?: {
    buffEndAt?: string | null;
    debuffEndAt?: string | null;
  } | null;
  country?: string;
  /** when they were last connected (the roster's "seen") */
  dates?: {
    lastConnectionAt?: string | null;
  };
  leveling?: {
    level?: number;
  };
  mu?: string;
  skills?: Record<string, Skill>;
  username?: string;
}

export type PushEventName =
  | "tierDrop"
  | "roundEnd"
  | "newMuBattle"
  | "pillEnd"
  | "hpFull"
  | "bounty"
  | "muContract"
  | "summary"
  | "test";

export interface RegionInfo {
  country: string;
  /** the country it belongs to historically (resistance battles) */
  initial: string;
  linked: boolean;
  name: string;
  res: number;
  resMax: number;
  /** upgrade levels built there */
  up: Record<string, number>;
}

export interface RemoveParams {
  id: string;
}

/** A role's name: one of the built-in four, or one an operator added. */
export type Role = string;

export type RosterBuild = "war" | "eco" | "loot";

export interface RosterMember {
  /** too young to fight well: the old site greys them out */
  under20: boolean;
  window8: number;
  ammoPct: number;
  animated: string | null;
  avatar: string;
  bonusPct: number;
  build: RosterBuild;
  /** damage from the HP they have, from HP plus meals, over eight more hours, and in a day */
  burst: number;
  critChance: number;
  critDamage: number;
  dodge: number;
  /** the parts of that hit */
  flat: number;
  /** HP one meal of the chosen food gives back (0 = not eating) */
  foodHeal: number;
  hitFactor: number;
  hp: number;
  hpArmor: number;
  hpMax: number;
  hpPerHit: number;
  /** what each bar regains in an hour: a bar already full loses it */
  hpPerHour: number;
  hunger: number;
  hungerMax: number;
  hungerPerHour: number;
  level: number;
  maxDay: number;
  name: string;
  now: number;
  /** what one hit deals with the options asked for, and what it costs the HP bar */
  perHit: number;
  pill: RosterPill;
  pillMult: number;
  pillUntil: number;
  /** the odds behind the hit factor: precision and crit as shares, crit damage in percent */
  precision: number;
  rankPct: number;
  /** the least to put out right now so the next hour of regen is not lost into a full bar */
  regen: DamageWindow;
  /** last time they were connected */
  seen: number;
  /** everything they can put out right now: the HP they have and the meals the hunger allows */
  stock: DamageWindow;
  user: string;
  vitals: Vitals | null;
}

/** What the roster was asked for; echoed back so an app can tell which answer it holds. */
export interface RosterOptions {
  /** 'actual' = what is loaded, or the ammo to assume */
  ammo: "actual" | "none" | "lightAmmo" | "ammo" | "heavyAmmo";
  /** 'actual' = a usual fight of this unit, or a percent */
  bonus: "actual" | number;
  /** food eaten between hits ('' = none) */
  food: string;
  /** 'actual' = the pill they have now, 'on' = a fresh one, 'off' = none */
  pill: "actual" | "on" | "off";
}

export interface RosterParams {
  ammo?: "actual" | "none" | "lightAmmo" | "ammo" | "heavyAmmo";
  /**
   * "actual" (a usual fight of this unit) or a percent
   * @default "actual"
   */
  bonus?: number | "actual";
  /** food eaten between hits; leave out for none */
  food?: "bread" | "steak" | "cookedFish";
  /**
   * 24-hex MU id
   * @pattern ^[0-9a-f]{24}$
   * @example "6a8a01d98d14efa92d10f1d0"
   */
  id: string;
  /** the pill they have, a fresh one, or none */
  pill?: "actual" | "on" | "off";
}

export type RosterPill = "buffed" | "debuffed" | "none";

export interface RosterResponse {
  members: RosterMember[];
  mu: {
    avatar: string;
    id: string;
    members: number;
    name: string;
  };
  /** What the roster was asked for; echoed back so an app can tell which answer it holds. */
  options: RosterOptions;
  updatedAt: number;
}

export interface RoundSummary {
  attacker: {
    damages: number;
    points: number;
  };
  defender: {
    damages: number;
    points: number;
  };
  id: string;
  nextTickAt: number | null;
  number: number;
  tickPoints: number | null;
  ticks: number | null;
}

/**
 * The same row on the wire: [user, value, rank, code, skills, actual, tier, lucky].
 * @maxItems 8
 * @minItems 8
 */
export type RowTuple = [
  string,
  number,
  number,
  string,
  Record<string, number>,
  Tier,
  Tier,
  boolean,
];

export interface SettingsResponse {
  /** Damage worth spending on a tier, by tier: the "to <tier>" cells of a battle list burn in the tier's colour when what the tier still costs is within its figure. A tier left out is never lit. */
  budgets: TierBudgets;
  /** false once an admin has set them: the apps can say the figures are the server's own */
  byDefault: boolean;
  /** when the budgets were last changed */
  updatedAt: number;
}

/** A reward a country put on one side of a battle: it pays by damage until the pool runs out. */
export interface SideBounty {
  /** when it started paying (ms) */
  from: number;
  /** what is left of it; a hair below zero means the last payout overshot */
  left: number;
  /** what a thousand damage pays */
  perK: number;
  /** the whole reward that was put up */
  total: number;
}

/** One line of user.getUserById's `skills` (not every field is set for every skill). */
export interface Skill {
  ammoPercent?: number;
  /** attack only: where the current total comes from */
  buffsPercent?: number;
  /** bars (health, hunger) */
  currentBarValue?: number;
  debuffsPercent?: number;
  equipment?: number;
  hourlyBarRegen?: number;
  /** how far the skill itself is trained */
  level?: number;
  militaryRankPercent?: number;
  /** attack only: precision above its cap spills into flat damage */
  overflow?: number;
  total?: number;
  /** some skills cap: this is the value that counts */
  totalAfterSoftCap?: number;
  value?: number;
  weapon?: number;
}

export interface StaticData {
  alliances: Record<
    string,
    {
      dev: number;
      name: string;
    }
  >;
  battle: BattleConfig;
  countries: Record<string, CountryInfo>;
  /** food code → HP percent it heals */
  foodHeal: Record<string, number>;
  items: Record<string, ItemInfo>;
  /** the pill's flat stats (null when the game stops shipping it) */
  pill: Record<string, number> | null;
  regions: Record<string, RegionInfo>;
  upgrades: Record<string, any>;
  /** hash of everything below: the ETag of this answer */
  version: string;
  /** development of the whole world, the denominator of the bonuses */
  worldDev: number;
}

export interface SubscribeRequest {
  /** what the device says about itself, for the admin panel; the server believes it only to name the device */
  client?: ClientInfo;
  /** The switches a device can turn on; the numbers are "how early", 0 = off. */
  events: NotifyEvents;
  /** webpush: what PushManager.subscribe() returned */
  subscription?: {
    endpoint: string;
    keys: {
      p256dh: string;
      auth: string;
    };
  };
  /** expo: the device's push token */
  token?: string;
  transport: "webpush" | "expo";
  /** the player whose events the device follows */
  user: string;
}

export interface SubscriptionInfo {
  createdAt: number;
  /** The switches a device can turn on; the numbers are "how early", 0 = off. */
  events: NotifyEvents;
  id: string;
  /** last deliveries, newest first */
  log: DeliveryLogEntry[];
  transport: "webpush" | "expo";
  user: string;
}

export type Tier = 0 | 1 | 2 | 3 | 4 | 5 | 6;

/** Damage worth spending on a tier, by tier: the "to <tier>" cells of a battle list burn in the tier's colour when what the tier still costs is within its figure. A tier left out is never lit. */
export interface TierBudgets {
  "0"?: number;
  "1"?: number;
  "2"?: number;
  "3"?: number;
  "4"?: number;
  "5"?: number;
  "6"?: number;
}

export interface UpdateParams {
  id: string;
}

/** What it takes to show a player's name: the rest of their profile is one request away. */
export interface UserLite {
  /** animated avatar (GIF) when they have one */
  animated: string | null;
  avatar: string;
  /** where they belong, as ids: the apps name them from /static and /mus */
  country?: string;
  mu?: string;
  name: string;
}

export interface UserParams {
  /**
   * 24-hex user id
   * @pattern ^[0-9a-f]{24}$
   * @example "6a8a01d98d14efa92d10f1d0"
   */
  id: string;
}

export interface UserPoolEntry {
  money: number;
  row: RowTuple | null;
}

export interface UserResponse {
  battles: {
    battle: UserPoolEntry;
    id: string;
    round: UserPoolEntry;
  }[];
  mu: {
    id: string;
    name: string;
    upgrades: Record<string, number>;
  } | null;
  /** "battleId:side" → the orders of the player's own country and MU on that side */
  orders: Record<string, any[]>;
  /** user.getUserById as WarEra returns it, trimmed to the fields the forecast reads */
  profile: Profile;
  /** when the profile below was fetched (it is cached for a minute) */
  profileAt: number;
  updatedAt: number;
}

export interface UsersParams {
  /**
   * comma-separated 24-hex user ids, up to 100; anything else in the list is skipped
   * @example "6a8a01d98d14efa92d10f1d0,6a8a01d98d14efa92d10f1d1"
   */
  ids: string;
}

/** The part of a profile that changes by the minute. */
export interface Vitals {
  attack: number;
  buffEnd: number | null;
  /** the pill: its bonus and when it runs out, then the debuff that follows */
  buffPct: number;
  debuffEnd: number | null;
  debuffPct: number;
  /** damage one hit deals now */
  hit: number;
  hp: number;
  hpMax: number;
  hunger: number;
  hungerMax: number;
}

export type QueryParamsType = Record<string | number, any>;
export type ResponseFormat = keyof Omit<Body, "body" | "bodyUsed">;

export interface FullRequestParams extends Omit<RequestInit, "body"> {
  /** set parameter to `true` for call `securityWorker` for this request */
  secure?: boolean;
  /** request path */
  path: string;
  /** content type of request body */
  type?: ContentType;
  /** query params */
  query?: QueryParamsType;
  /** format of response (i.e. response.json() -> format: "json") */
  format?: ResponseFormat;
  /** request body */
  body?: unknown;
  /** base url */
  baseUrl?: string;
  /** request cancellation token */
  cancelToken?: CancelToken;
}

export type RequestParams = Omit<FullRequestParams, "body" | "method" | "query" | "path">;

export interface ApiConfig<SecurityDataType = unknown> {
  baseUrl?: string;
  baseApiParams?: Omit<RequestParams, "baseUrl" | "cancelToken" | "signal">;
  securityWorker?: (
    securityData: SecurityDataType | null,
  ) => Promise<RequestParams | void> | RequestParams | void;
  customFetch?: typeof fetch;
}

export interface HttpResponse<D extends unknown, E extends unknown = unknown> extends Response {
  data: D;
  error: E;
}

type CancelToken = Symbol | string | number;

export type ContentType =
  | "application/json"
  | "application/vnd.api+json"
  | "multipart/form-data"
  | "application/x-www-form-urlencoded"
  | "text/plain";

export class HttpClient<SecurityDataType = unknown> {
  public baseUrl: string = "";
  private securityData: SecurityDataType | null = null;
  private securityWorker?: ApiConfig<SecurityDataType>["securityWorker"];
  private abortControllers = new Map<CancelToken, AbortController>();
  private customFetch = (...fetchParams: Parameters<typeof fetch>) => fetch(...fetchParams);

  private baseApiParams: RequestParams = {
    credentials: "same-origin",
    headers: {},
    redirect: "follow",
    referrerPolicy: "no-referrer",
  };

  constructor(apiConfig: ApiConfig<SecurityDataType> = {}) {
    Object.assign(this, apiConfig);
  }

  public setSecurityData = (data: SecurityDataType | null) => {
    this.securityData = data;
  };

  protected encodeQueryParam(key: string, value: any) {
    const encodedKey = encodeURIComponent(key);
    return `${encodedKey}=${encodeURIComponent(typeof value === "number" ? value : `${value}`)}`;
  }

  protected addQueryParam(query: QueryParamsType, key: string) {
    return this.encodeQueryParam(key, query[key]);
  }

  protected addArrayQueryParam(query: QueryParamsType, key: string) {
    const value = query[key];
    return value.map((v: any) => this.encodeQueryParam(key, v)).join("&");
  }

  protected toQueryString(rawQuery?: QueryParamsType): string {
    const query = rawQuery || {};
    const keys = Object.keys(query).filter((key) => "undefined" !== typeof query[key]);
    return keys
      .map((key) =>
        Array.isArray(query[key])
          ? this.addArrayQueryParam(query, key)
          : this.addQueryParam(query, key),
      )
      .join("&");
  }

  protected addQueryParams(rawQuery?: QueryParamsType): string {
    const queryString = this.toQueryString(rawQuery);
    return queryString ? `?${queryString}` : "";
  }

  private contentFormatters: Record<ContentType, (input: any) => any> = {
    ["application/json"]: (input: any) =>
      input !== null && (typeof input === "object" || typeof input === "string")
        ? JSON.stringify(input)
        : input,
    ["application/vnd.api+json"]: (input: any) =>
      input !== null && (typeof input === "object" || typeof input === "string")
        ? JSON.stringify(input)
        : input,
    ["text/plain"]: (input: any) =>
      input !== null && typeof input !== "string" ? JSON.stringify(input) : input,
    ["multipart/form-data"]: (input: any) => {
      if (input instanceof FormData) {
        return input;
      }

      return Object.keys(input || {}).reduce((formData, key) => {
        const property = input[key];
        formData.append(
          key,
          property instanceof Blob
            ? property
            : typeof property === "object" && property !== null
              ? JSON.stringify(property)
              : `${property}`,
        );
        return formData;
      }, new FormData());
    },
    ["application/x-www-form-urlencoded"]: (input: any) => this.toQueryString(input),
  };

  protected mergeRequestParams(params1: RequestParams, params2?: RequestParams): RequestParams {
    return {
      ...this.baseApiParams,
      ...params1,
      ...(params2 || {}),
      headers: {
        ...(this.baseApiParams.headers || {}),
        ...(params1.headers || {}),
        ...((params2 && params2.headers) || {}),
      },
    };
  }

  protected createAbortSignal = (cancelToken: CancelToken): AbortSignal | undefined => {
    if (this.abortControllers.has(cancelToken)) {
      const abortController = this.abortControllers.get(cancelToken);
      if (abortController) {
        return abortController.signal;
      }
      return void 0;
    }

    const abortController = new AbortController();
    this.abortControllers.set(cancelToken, abortController);
    return abortController.signal;
  };

  public abortRequest = (cancelToken: CancelToken) => {
    const abortController = this.abortControllers.get(cancelToken);

    if (abortController) {
      abortController.abort();
      this.abortControllers.delete(cancelToken);
    }
  };

  public request = async <T = any, E = any>({
    body,
    secure,
    path,
    type,
    query,
    format,
    baseUrl,
    cancelToken,
    ...params
  }: FullRequestParams): Promise<HttpResponse<T, E>> => {
    const secureParams =
      ((typeof secure === "boolean" ? secure : this.baseApiParams.secure) &&
        this.securityWorker &&
        (await this.securityWorker(this.securityData))) ||
      {};
    const requestParams = this.mergeRequestParams(params, secureParams);
    const queryString = query && this.toQueryString(query);
    const payloadFormatter = this.contentFormatters[type || "application/json"];
    const responseFormat = format || requestParams.format;

    return this.customFetch(
      `${baseUrl || this.baseUrl || ""}${path}${queryString ? `?${queryString}` : ""}`,
      {
        ...requestParams,
        headers: {
          ...(requestParams.headers || {}),
          ...(type && type !== "multipart/form-data" ? { "Content-Type": type } : {}),
        },
        signal: (cancelToken ? this.createAbortSignal(cancelToken) : requestParams.signal) || null,
        body: typeof body === "undefined" || body === null ? null : payloadFormatter(body),
      },
    ).then(async (response) => {
      const r = response as HttpResponse<T, E>;
      r.data = null as unknown as T;
      r.error = null as unknown as E;

      const responseToParse = responseFormat ? response.clone() : response;
      const data = !responseFormat
        ? r
        : await responseToParse[responseFormat]()
            .then((data) => {
              if (r.ok) {
                r.data = data;
              } else {
                r.error = data;
              }
              return r;
            })
            .catch((e) => {
              r.error = e;
              return r;
            });

      if (cancelToken) {
        this.abortControllers.delete(cancelToken);
      }

      if (!response.ok) throw data;
      return data;
    });
  };
}

/**
 * @title MU Tracker API
 * @version 1
 * @contact
 *
 * WarEra battles, loot pools and push notifications, collected once for every app. The read endpoints answer from the last collection cycle and carry an ETag; the admin ones need ADMIN_TOKEN.
 */
export class Api<SecurityDataType extends unknown> extends HttpClient<SecurityDataType> {
  v1 = {
    /**
     * No description
     *
     * @tags read
     * @name AccessOf
     * @summary What this reader may see and do: their role, their features, their units
     * @request GET:/v1/access
     * @response `200` `AccessResponse` answered from memory and never cached: it changes the moment one signs in or out
     * @response `default` `ApiError` an error: 400, 403, 404, 502, or 503 while the first cycle runs
     */
    accessOf: (params: RequestParams = {}) =>
      this.request<AccessResponse, ApiError>({
        path: `/v1/access`,
        method: "GET",
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags read
     * @name Battle
     * @summary One battle: both pools in full, with the names of the players in them
     * @request GET:/v1/battle/{id}
     * @response `200` `BattleResponse` ETag = the snapshot time and the battle
     * @response `403` `void` needs the feature "battle.details"
     * @response `default` `ApiError` an error: 400, 403, 404, 502, or 503 while the first cycle runs
     */
    battle: ({ id }: BattleParams, params: RequestParams = {}) =>
      this.request<BattleResponse, void | ApiError>({
        path: `/v1/battle/${id}`,
        method: "GET",
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags read
     * @name Battles
     * @summary Every active battle with its sides, round and both pool summaries
     * @request GET:/v1/battles
     * @response `200` `BattlesResponse` ETag = the snapshot time
     * @response `403` `void` needs the feature "battles.all"
     * @response `default` `ApiError` an error: 400, 403, 404, 502, or 503 while the first cycle runs
     */
    battles: (params: RequestParams = {}) =>
      this.request<BattlesResponse, void | ApiError>({
        path: `/v1/battles`,
        method: "GET",
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags push
     * @name ByEndpoint
     * @summary The subscription this browser already holds, found by its push endpoint
     * @request POST:/v1/subscribe/find
     * @response `200` `SubscriptionInfo`
     * @response `403` `void` needs the feature "push.self"
     * @response `default` `ApiError` an error: 400, 404, or 429 when a player has too many devices
     */
    byEndpoint: (
      data: {
        /** the browser push endpoint */
        endpoint?: string;
      },
      params: RequestParams = {},
    ) =>
      this.request<SubscriptionInfo, void | ApiError>({
        path: `/v1/subscribe/find`,
        method: "POST",
        body: data,
        type: "application/json",
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags read
     * @name Forecast
     * @summary What a player can still take out of the battles they are in: damage, tier and the items in reach
     * @request GET:/v1/forecast/{id}
     * @response `200` `ForecastResponse`
     * @response `403` `void` needs the feature "battles.mine"
     * @response `default` `ApiError` an error: 400, 403, 404, 502, or 503 while the first cycle runs
     */
    forecast: ({ id, ...query }: ForecastParams, params: RequestParams = {}) =>
      this.request<ForecastResponse, void | ApiError>({
        path: `/v1/forecast/${id}`,
        method: "GET",
        query: query,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags push
     * @name Info
     * @summary What this device is subscribed to, and its last deliveries
     * @request GET:/v1/subscribe/{id}
     * @response `200` `SubscriptionInfo`
     * @response `403` `void` needs the feature "push.self"
     * @response `default` `ApiError` an error: 400, 404, or 429 when a player has too many devices
     */
    info: ({ id }: InfoParams, params: RequestParams = {}) =>
      this.request<SubscriptionInfo, void | ApiError>({
        path: `/v1/subscribe/${id}`,
        method: "GET",
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags read
     * @name Mu
     * @summary An MU: its members with their current state, and the battles they fight in
     * @request GET:/v1/mu/{id}
     * @response `200` `MuResponse`
     * @response `403` `void` needs the feature "battles.mu"
     * @response `default` `ApiError` an error: 400, 403, 404, 502, or 503 while the first cycle runs
     */
    mu: ({ id }: MuParams, params: RequestParams = {}) =>
      this.request<MuResponse, void | ApiError>({
        path: `/v1/mu/${id}`,
        method: "GET",
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags read
     * @name PlayerPool
     * @summary A player's place in one pool: the drops above with their cost in hits, the two upgrades worth naming, and who is catching up
     * @request GET:/v1/player/{id}/pool/{battleId}/{kind}
     * @response `200` `PlayerPoolResponse`
     * @response `403` `void` needs the feature "damage.view"
     * @response `default` `ApiError` an error: 400, 403, 404, 502, or 503 while the first cycle runs
     */
    playerPool: ({ id, battleId, kind }: PlayerPoolParams, params: RequestParams = {}) =>
      this.request<PlayerPoolResponse, void | ApiError>({
        path: `/v1/player/${id}/pool/${battleId}/${kind}`,
        method: "GET",
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags read
     * @name Pools
     * @summary Pool rows of every battle at once, for forecasting against the whole ranking
     * @request GET:/v1/pools
     * @response `200` `PoolsResponse` a few hundred KB gzipped
     * @response `403` `void` needs the feature "ranking.full"
     * @response `default` `ApiError` an error: 400, 403, 404, 502, or 503 while the first cycle runs
     */
    pools: (params: RequestParams = {}) =>
      this.request<PoolsResponse, void | ApiError>({
        path: `/v1/pools`,
        method: "GET",
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags push
     * @name Remove
     * @summary Unsubscribe this device
     * @request DELETE:/v1/subscribe/{id}
     * @response `204` `void` unsubscribed
     * @response `403` `void` needs the feature "push.self"
     * @response `default` `ApiError` an error: 400, 404, or 429 when a player has too many devices
     */
    remove: ({ id }: RemoveParams, params: RequestParams = {}) =>
      this.request<void, void | ApiError>({
        path: `/v1/subscribe/${id}`,
        method: "DELETE",
        ...params,
      }),

    /**
     * No description
     *
     * @tags read
     * @name Roster
     * @summary Every member of a unit with the damage they can put into a battle now, in 8 hours and in a day
     * @request GET:/v1/roster/{id}
     * @response `200` `RosterResponse`
     * @response `403` `void` needs the feature "roster.view"
     * @response `default` `ApiError` an error: 400, 403, 404, 502, or 503 while the first cycle runs
     */
    roster: ({ id, ...query }: RosterParams, params: RequestParams = {}) =>
      this.request<RosterResponse, void | ApiError>({
        path: `/v1/roster/${id}`,
        method: "GET",
        query: query,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags read
     * @name ServedMus
     * @summary The MUs this server serves: what the apps may ask for
     * @request GET:/v1/mus
     * @response `200` `MusResponse`
     * @response `403` `void` needs the feature "mu.choose"
     * @response `default` `ApiError` an error: 400, 403, 404, 502, or 503 while the first cycle runs
     */
    servedMus: (params: RequestParams = {}) =>
      this.request<MusResponse, void | ApiError>({
        path: `/v1/mus`,
        method: "GET",
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags read
     * @name SettingsOf
     * @summary Figures the apps read the numbers by: what each loot tier is worth spending on
     * @request GET:/v1/settings
     * @response `200` `SettingsResponse` served from memory, so it costs nothing to ask often
     * @response `default` `ApiError` an error: 400, 403, 404, 502, or 503 while the first cycle runs
     */
    settingsOf: (params: RequestParams = {}) =>
      this.request<SettingsResponse, ApiError>({
        path: `/v1/settings`,
        method: "GET",
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags read
     * @name Static
     * @summary Reference data of the game: items and their tiers, battle config, countries, regions, alliances
     * @request GET:/v1/static
     * @response `200` `StaticData` ETag = its version, so it is fetched once an hour at most
     * @response `default` `ApiError` an error: 400, 403, 404, 502, or 503 while the first cycle runs
     */
    static: (params: RequestParams = {}) =>
      this.request<StaticData, ApiError>({
        path: `/v1/static`,
        method: "GET",
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags push
     * @name Subscribe
     * @summary Subscribe a device to a player's events
     * @request POST:/v1/subscribe
     * @response `201` `SubscriptionInfo`
     * @response `403` `void` needs the feature "push.self"
     * @response `default` `ApiError` an error: 400, 404, or 429 when a player has too many devices
     */
    subscribe: (data: SubscribeRequest, params: RequestParams = {}) =>
      this.request<SubscriptionInfo, void | ApiError>({
        path: `/v1/subscribe`,
        method: "POST",
        body: data,
        type: "application/json",
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags push
     * @name Update
     * @summary Change which events are on, or which player the device follows
     * @request PATCH:/v1/subscribe/{id}
     * @response `200` `SubscriptionInfo`
     * @response `403` `void` needs the feature "push.self"
     * @response `default` `ApiError` an error: 400, 404, or 429 when a player has too many devices
     */
    update: (
      { id }: UpdateParams,
      data: {
        /** only the switches to change; the rest keep their value */
        events?: NotifyEvents;
        /** 24-hex user id to follow instead */
        user?: string;
      },
      params: RequestParams = {},
    ) =>
      this.request<SubscriptionInfo, void | ApiError>({
        path: `/v1/subscribe/${id}`,
        method: "PATCH",
        body: data,
        type: "application/json",
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags read
     * @name User
     * @summary A player: their profile, MU, the orders that pay them and where they stand in every battle
     * @request GET:/v1/user/{id}
     * @response `200` `UserResponse`
     * @response `403` `void` needs the feature "battles.mine"
     * @response `default` `ApiError` an error: 400, 403, 404, 502, or 503 while the first cycle runs
     */
    user: ({ id }: UserParams, params: RequestParams = {}) =>
      this.request<UserResponse, void | ApiError>({
        path: `/v1/user/${id}`,
        method: "GET",
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags read
     * @name Users
     * @summary Names and avatars of up to 100 players
     * @request GET:/v1/users
     * @response `200` `Record<string,UserLite>` user id → name and avatar; ids WarEra does not know are left out
     * @response `403` `void` needs the feature "player.pick"
     * @response `default` `ApiError` an error: 400, 403, 404, 502, or 503 while the first cycle runs
     */
    users: (query: UsersParams, params: RequestParams = {}) =>
      this.request<Record<string, UserLite>, void | ApiError>({
        path: `/v1/users`,
        method: "GET",
        query: query,
        format: "json",
        ...params,
      }),

    /**
 * No description
 *
 * @tags push
 * @name Vapid
 * @summary Public VAPID key for the site's PushManager.subscribe (null = Web Push is off)
 * @request GET:/v1/push/vapid
 * @response `200` `{
  /** null when Web Push is off *\/
    publicKey: string | null,

}`
 * @response `default` `ApiError` an error: 400, 404, or 429 when a player has too many devices
 */
    vapid: (params: RequestParams = {}) =>
      this.request<
        {
          /** null when Web Push is off */
          publicKey: string | null;
        },
        ApiError
      >({
        path: `/v1/push/vapid`,
        method: "GET",
        format: "json",
        ...params,
      }),
  };
}
