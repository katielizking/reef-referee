import { Link, useNavigate, useSearch } from "@tanstack/react-router";
import { lazy, Suspense, useEffect, useMemo, useState } from "react";
import {
  ChevronDown,
  Download,
  ImageDown,
  Loader2,
  MessageSquareText,
  Plus,
  Printer,
  Redo2,
  RotateCcw,
  Save,
  Share2,
  Undo2,
} from "lucide-react";
import { toast } from "sonner";

import { TankSetupPanel, SpeciesAdder, type SectionId } from "@/components/TankSetupPanel";
import { NextActionCard } from "@/components/NextActionCard";
import { nextAction } from "@/lib/next-action";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { isExample } from "@/lib/example-values";
import { useTankHistory } from "@/components/tank3d/useTankHistory";
import { useEditorStore } from "@/components/tank3d/editorStore";
import { ScorecardPanel } from "@/components/Scorecard";
import { TankReport } from "@/components/TankReport";
import { CompatibleSuggestions } from "@/components/CompatibleSuggestions";
import { InvertebrateAdder, InvertebrateChecks } from "@/components/InvertebratePanel";
import { PreStockChecklist, useSaveGate } from "@/components/PreStockChecklist";
import { scoreTank } from "@/lib/scoring";
import { scoringState } from "@/lib/tank-shape";
import { SetupChecks } from "@/components/SetupChecks";

import { DEFAULT_STATE } from "@/lib/tank-draft";
import { TANK_IDEAS, buildIdeaTank } from "@/lib/tank-ideas";
import { parseSizeParam } from "@/lib/tank-links";
import type { TankState } from "@/lib/types";
import { absoluteUrl } from "@/lib/site";
import { shareScoreCard } from "@/lib/share-card";
import { copyWhenReady } from "@/lib/clipboard";
import { forumSummary } from "@/lib/forum-summary";
import { useUnitSystem } from "@/lib/units";
import { recordScoreEvent } from "@/lib/commercial";
import {
  loadTankBySlug,
  saveTank,
  useFilters,
  useHardscape,
  usePlants,
  useSpecies,
  useInvertebrates,
} from "@/lib/data";
import { isListed } from "@/lib/species-url";
import { isVisualiserAvailable } from "@/lib/visualiser-availability";

import { useAccount } from "@/lib/account";
import { useCreateTank, useTrackedTanks } from "@/lib/tracker";
import { waterLitres } from "@/lib/tank-shape";
import { useTankDraft } from "./TankDraftProvider";
import { WorkInProgressBanner } from "./WorkInProgressBanner";
const VisualiserCanvas = lazy(() => import("./VisualiserCanvas"));
export function TankWorkspace({ visualiser = false }: { visualiser?: boolean }) {
  const {
    tank: tankSlug,
    remix: remixSlug,
    idea: ideaSlug,
    size: sizeParam,
  } = useSearch({ strict: false });
  const sourceSlug = tankSlug ?? remixSlug;
  const { state, setState, savedId, setSavedId, source, setSource, hydrated, storageStatus } =
    useTankDraft();
  const requestedSource = sourceSlug ? `${remixSlug ? "remix" : "tank"}:${sourceSlug}` : undefined;
  const [saving, setSaving] = useState(false);
  const [loadError, setLoadError] = useState(false);
  const [loadingTank, setLoadingTank] = useState(Boolean(sourceSlug));
  const [openSteps, setOpenSteps] = useState<SectionId[]>(["tank"]);
  const [showInverts, setShowInverts] = useState(false);
  const [confirmingReset, setConfirmingReset] = useState(false);

  const species = useSpecies();
  // Hidden species stay in the catalogue so saved plans load, but aren't offered.
  const listedSpecies = useMemo(() => (species.data ?? []).filter(isListed), [species.data]);
  const invertebrates = useInvertebrates();
  const plants = usePlants();
  const hardscape = useHardscape();
  const filters = useFilters();

  // Refresh saved species snapshots when the catalogue receives a care correction.
  useEffect(() => {
    if (!hydrated || !species.data) return;
    setState((previous) => {
      let changed = false;
      const rows = previous.species.map((row) => {
        const current = species.data!.find((s) => s.id === row.species.id);
        if (!current || JSON.stringify(current) === JSON.stringify(row.species)) return row;
        changed = true;
        return { ...row, species: current };
      });
      return changed ? { ...previous, species: rows } : previous;
    });
  }, [hydrated, species.data, state.species, setState]);

  const scorecard = useMemo(() => scoreTank(scoringState(state)), [state]);
  const gate = useSaveGate(scorecard, state);
  const hasFish = state.species.length > 0;
  const next = useMemo(() => nextAction(scorecard, state), [scorecard, state]);
  // Size and fish come first. Water, equipment and filter settings appear once
  // there is a fish to check them against, or when the plan already uses them.
  const showAdvanced = hasFish || !isExample(state, "water") || state.filter !== null;

  function openSection(section: SectionId) {
    setOpenSteps((prev) => (prev.includes(section) ? prev : [...prev, section]));
    requestAnimationFrame(() =>
      document
        .getElementById(`step-${section}`)
        ?.scrollIntoView({ behavior: "smooth", block: "start" }),
    );
  }

  function shareCard() {
    void shareScoreCard(scorecard, state)
      .then((result) =>
        toast.success(result === "shared" ? "Score card shared" : "Score card image downloaded"),
      )
      .catch((error) =>
        toast.error("Couldn't create score card", {
          description: error instanceof Error ? error.message : "Try again.",
        }),
      );
  }
  const history = useTankHistory(state, setState);
  const selected = useEditorStore((s) => s.selected);

  const ready =
    hydrated && species.data && filters.data && (!visualiser || (plants.data && hardscape.data));
  const catalogError =
    species.isError || filters.isError || (visualiser && (plants.isError || hardscape.isError));

  useEffect(() => {
    if (!hydrated) return;
    if (!sourceSlug || source === requestedSource) {
      setLoadingTank(false);
      return;
    }

    let cancelled = false;
    setLoadingTank(true);
    setLoadError(false);

    void loadTankBySlug(sourceSlug)
      .then((data) => {
        if (cancelled) return;
        if (!data) throw new Error("Tank not found");

        setState({
          name: remixSlug ? `${data.tank.name} remix` : data.tank.name,
          length_cm: data.tank.length_cm,
          width_cm: data.tank.width_cm,
          height_cm: data.tank.height_cm,
          filter: data.filter,
          extra_filters: data.filters,
          maintenance_frequency: data.tank.maintenance_frequency,
          biological_media_level:
            data.tank.biological_media_level ?? data.filter?.biological_media_level ?? "standard",
          filter_maturity: data.tank.filter_maturity ?? "unknown",
          cycle_status: data.tank.cycle_status ?? "unknown",
          cycle_method: data.tank.cycle_method ?? "unknown",
          tank_age_weeks: data.tank.tank_age_weeks ?? null,
          ammonia_mg_l: data.tank.ammonia_mg_l ?? null,
          nitrite_mg_l: data.tank.nitrite_mg_l ?? null,
          nitrate_mg_l: data.tank.nitrate_mg_l ?? null,
          water_tested_on: data.tank.water_tested_on ?? null,
          seeded_media: data.tank.seeded_media ?? false,
          target_ph: data.tank.target_ph,
          target_temp_c: data.tank.target_temp_c,
          plant_density: data.tank.plant_density,
          tank_shape: data.tank.tank_shape ?? "rectangle",
          substrate: data.tank.substrate ?? "gravel",
          has_heater: data.tank.has_heater ?? true,
          has_light: data.tank.has_light ?? true,
          has_co2: data.tank.has_co2 ?? false,
          species: data.species,
          invertebrates: data.invertebrates,
          plants: data.plants,
          hardscape: data.hardscape,
        });
        setSavedId(remixSlug ? undefined : data.tank.id);
        setSource(requestedSource);
        toast.success(remixSlug ? `Ready to remix ${data.tank.name}` : `Loaded ${data.tank.name}`);
      })
      .catch((error) => {
        if (cancelled) return;
        setLoadError(true);
        console.error(error);
        toast.error("Couldn't open this tank", {
          description: error instanceof Error ? error.message : "Try again in a moment.",
        });
      })
      .finally(() => {
        if (!cancelled) setLoadingTank(false);
      });

    return () => {
      cancelled = true;
    };
  }, [sourceSlug, remixSlug, hydrated, source, requestedSource]);

  // ?idea=<slug> opens a tank idea and ?size=LxWxH starts a plan at that size. Each link
  // applies once (tracked in `source`), and Undo brings back the plan it replaced.
  useEffect(() => {
    if (!hydrated || !species.data || sourceSlug) return;
    if (ideaSlug) {
      const key = `idea:${ideaSlug}`;
      if (source === key) return;
      const idea = TANK_IDEAS.find((i) => i.slug === ideaSlug);
      setSource(key);
      if (!idea) {
        toast.error("That tank idea no longer exists.");
        return;
      }
      try {
        setState(buildIdeaTank(idea, species.data));
        setSavedId(undefined);
        toast.success(`Loaded ${idea.title}`, {
          description: "Use Undo to get your previous plan back.",
        });
      } catch (error) {
        toast.error(error instanceof Error ? error.message : "Could not load this idea.");
      }
      return;
    }
    if (sizeParam) {
      const key = `size:${sizeParam}`;
      if (source === key) return;
      setSource(key);
      const dims = parseSizeParam(sizeParam);
      if (!dims) return;
      setState((prev) => ({
        ...prev,
        length_cm: dims[0],
        width_cm: dims[1],
        height_cm: dims[2],
        exampleValues: { ...prev.exampleValues, size: false },
      }));
      toast.success(`Tank set to ${dims.join(" × ")} cm`);
    }
  }, [
    hydrated,
    species.data,
    sourceSlug,
    ideaSlug,
    sizeParam,
    source,
    setState,
    setSavedId,
    setSource,
  ]);

  useEffect(() => {
    if (!hydrated || !species.data || sourceSlug) return;
    const raw = sessionStorage.getItem("fishtankr:pending-add");
    if (!raw) return;
    sessionStorage.removeItem("fishtankr:pending-add");
    let ids: string[] = [];
    try {
      const parsed = JSON.parse(raw);
      ids = Array.isArray(parsed) ? parsed : [raw];
    } catch {
      ids = [raw];
    }
    setState((prev) => {
      const toAdd = ids
        .map((id) => species.data!.find((s) => s.id === id))
        .filter((s): s is NonNullable<typeof s> => !!s)
        .filter((s) => !prev.species.some((row) => row.species.id === s.id));
      if (toAdd.length === 0) {
        toast.info("Those fish are already in your tank");
        return prev;
      }
      toast.success(
        toAdd.length === 1
          ? `Added ${toAdd[0].common_name} to your tank`
          : `Added ${toAdd.length} species to your tank`,
      );
      return {
        ...prev,

        species: [
          ...prev.species,
          ...toAdd.map((s) => ({
            species: s,
            quantity: s.is_schooling ? s.min_group_size : 1,
          })),
        ],
      };
    });
  }, [species.data, sourceSlug, hydrated]);

  // Capture a history snapshot when the state has settled after any edit
  // (drag commits itself synchronously on pointer-up).
  useEffect(() => {
    const t = setTimeout(() => history.commit(), 500);
    return () => clearTimeout(t);
  }, [state, history]);

  const account = useAccount();
  const navigate = useNavigate();
  const trackedTanks = useTrackedTanks();
  const createTracked = useCreateTank();
  const [units] = useUnitSystem();

  async function doSave(share: boolean) {
    try {
      setSaving(true);
      const row = await saveTank(state, savedId);
      if (!visualiser) recordScoreEvent(scorecard);
      setSavedId(row.id);
      if (share) {
        const url = `${window.location.origin}/t/${row.share_slug}`;
        await navigator.clipboard.writeText(url).catch(() => {});
        toast.success("Share link copied", { description: url });
      } else if (account.ready && !account.isSignedIn) {
        toast.success("Tank saved", {
          description: "Keep this plan on any device with a free account.",
          action: { label: "Create account", onClick: () => void navigate({ to: "/auth" }) },
        });
      } else {
        toast.success("Tank saved");
      }
    } catch (err) {
      console.error(err);
      toast.error("Couldn't save this tank", {
        description: err instanceof Error ? err.message : "Try again in a moment.",
      });
    } finally {
      setSaving(false);
    }
  }

  /**
   * Copy a short verdict for an "is my stocking ok?" forum post. The plan is saved
   * first so the post can link to it; if saving fails the post still copies, with a
   * link to the calculator instead.
   */
  function copyForForum() {
    const withLink = saveTank(state, savedId)
      .then((row) => {
        setSavedId(row.id);
        recordScoreEvent(scorecard);
        return `${window.location.origin}/t/${row.share_slug}`;
      })
      .catch(() => undefined)
      .then((url) => forumSummary(scorecard, state, { url, units }));
    void copyWhenReady(withLink)
      .then(() =>
        toast.success("Forum post copied", {
          description: "Paste it into your post. It includes your score, top issues and a link.",
        }),
      )
      .catch((error) =>
        toast.error("Couldn't copy the forum post", {
          description: error instanceof Error ? error.message : "Try again.",
        }),
      );
  }

  function startCyclingLog() {
    const name = (state.name.trim() || "My tank").slice(0, 120);
    const existing = trackedTanks.data?.find(
      (t) => t.name.trim().toLowerCase() === name.toLowerCase(),
    );
    if (existing) {
      void navigate({ to: "/tracker/$id", params: { id: existing.id } });
      return;
    }
    const litres = Math.round(waterLitres(state));
    createTracked.mutate(
      {
        name,
        litres: litres > 0 ? litres : null,
        tank_age_weeks: null,
        cycle_status: "not_started",
        cycle_method: "unknown",
        filter_maturity: "new",
        biological_media_level: "standard",
        seeded_media: false,
      },
      {
        onSuccess: (tank) => {
          toast.success(`${name} added to your tank tracker`);
          void navigate({ to: "/tracker/$id", params: { id: tank.id } });
        },
        onError: (error) =>
          toast.error("Couldn't start a cycling log", {
            description: error instanceof Error ? error.message : "Try again in a moment.",
          }),
      },
    );
  }

  function handleSave(share = false) {
    if (visualiser) {
      void doSave(share);
      return;
    }
    gate.requestSave(share, doSave);
  }

  function handleReset() {
    if (!confirmingReset) {
      setConfirmingReset(true);
      return;
    }
    setConfirmingReset(false);
    setState({ ...DEFAULT_STATE });
    setSavedId(undefined);
    // Mark any ?tank=/?remix= parameter as consumed so the load effect does
    // not immediately re-fetch the tank and undo the reset.
    setSource(requestedSource);
    toast.success("Plan reset to a blank tank", {
      description: "Use undo if you want your previous plan back.",
    });
  }

  const linkSearch = { tank: tankSlug, remix: remixSlug };
  const showVisualiserLink = isVisualiserAvailable();
  return (
    <>
      <main id="calculator" tabIndex={-1} className="planner-surface">
        <div className="planner-container">
          <div id="builder" className="planner-heading">
            <div>
              {visualiser && (
                <Link to="/calculator" search={linkSearch} className="planner-back">
                  ← Back to calculator
                </Link>
              )}
              <p className="planner-eyebrow">
                {visualiser ? "YOUR AQUARIUM" : "THE STOCKING CALCULATOR"}
              </p>
              <h1>{visualiser ? "See your tank take shape." : "Your stocking plan"}</h1>
              <Link to="/tank-ideas" className="text-sm text-primary underline">
                Need a starting point? Explore Tank Ideas
              </Link>
              <p className="text-sm text-muted-foreground" role="status">
                {storageStatus}
              </p>
            </div>
            <div className="grid grid-cols-3 gap-2 sm:flex sm:flex-wrap">
              <button
                onClick={() => history.undo()}
                disabled={!history.canUndo}
                title="Undo your last change"
                aria-label="Undo last change"
                className="inline-flex min-h-11 items-center justify-center gap-1.5 rounded-xl border bg-card px-3 py-2 text-sm font-semibold text-foreground transition-colors hover:bg-muted disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Undo2 className="h-4 w-4" />
                Undo
              </button>
              <button
                onClick={() => history.redo()}
                disabled={!history.canRedo}
                title="Redo a change you undid"
                aria-label="Redo change"
                className="inline-flex min-h-11 items-center justify-center gap-1.5 rounded-xl border bg-card px-3 py-2 text-sm font-semibold text-foreground transition-colors hover:bg-muted disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Redo2 className="h-4 w-4" />
                Redo
              </button>
              <button
                onClick={handleReset}
                onBlur={() => setConfirmingReset(false)}
                title={
                  confirmingReset
                    ? "Click again to clear the whole plan"
                    : "Start again with a blank tank"
                }
                className={`inline-flex min-h-11 items-center justify-center gap-1.5 rounded-xl border px-3 py-2 text-sm font-semibold transition-colors disabled:opacity-50 disabled:cursor-not-allowed ${confirmingReset ? "border-destructive bg-destructive text-destructive-foreground hover:brightness-95" : "bg-card text-foreground hover:bg-muted"}`}
              >
                <RotateCcw className="h-4 w-4" />
                {confirmingReset ? "Sure?" : "Reset"}
              </button>
              <button
                onClick={() => handleSave(false)}
                disabled={saving || state.species.length === 0}
                title={state.species.length === 0 ? "Add fish to save" : undefined}
                className="inline-flex min-h-11 items-center justify-center gap-1.5 rounded-xl border bg-card px-3 py-2 text-sm font-semibold text-foreground transition-colors hover:bg-muted disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {saving ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <Save className="h-4 w-4" />
                )}
                Save
              </button>
              <button
                onClick={() => handleSave(true)}
                disabled={saving || state.species.length === 0}
                title={state.species.length === 0 ? "Add fish to share" : undefined}
                className="inline-flex min-h-11 items-center justify-center gap-1.5 rounded-xl bg-primary px-3 py-2 text-sm font-semibold text-primary-foreground transition-colors hover:brightness-95 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Share2 className="h-4 w-4" />
                Share
              </button>
              {!visualiser && (
                <DropdownMenu>
                  <DropdownMenuTrigger
                    disabled={!hasFish}
                    title={hasFish ? "Download or print this plan" : "Add fish to export a plan"}
                    className="inline-flex min-h-11 items-center justify-center gap-1.5 rounded-xl border bg-card px-3 py-2 text-sm font-semibold text-foreground transition-colors hover:bg-muted disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    <Download className="h-4 w-4" />
                    Export
                    <ChevronDown className="h-3.5 w-3.5" aria-hidden />
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-64">
                    <DropdownMenuItem
                      disabled={scorecard.overall === null}
                      onSelect={shareCard}
                      className="items-start gap-2 py-2"
                    >
                      <ImageDown className="mt-0.5 h-4 w-4 shrink-0" />
                      <span>
                        <span className="block font-medium">Score card image (PNG)</span>
                        <span className="block text-xs text-muted-foreground">
                          Your score and top issues, sized to share
                        </span>
                      </span>
                    </DropdownMenuItem>
                    <DropdownMenuItem
                      disabled={scorecard.overall === null}
                      onSelect={copyForForum}
                      className="items-start gap-2 py-2"
                    >
                      <MessageSquareText className="mt-0.5 h-4 w-4 shrink-0" />
                      <span>
                        <span className="block font-medium">Copy for a forum post</span>
                        <span className="block text-xs text-muted-foreground">
                          Score, top issues and a link, as plain text
                        </span>
                      </span>
                    </DropdownMenuItem>
                    <DropdownMenuItem
                      onSelect={() => window.print()}
                      className="items-start gap-2 py-2"
                    >
                      <Printer className="mt-0.5 h-4 w-4 shrink-0" />
                      <span>
                        <span className="block font-medium">Print one-page plan</span>
                        <span className="block text-xs text-muted-foreground">
                          Fish list and checks to take to the shop
                        </span>
                      </span>
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              )}
            </div>
          </div>
          {loadError || catalogError ? (
            <div role="alert" className="planner-error">
              <h3>Couldn't load {loadError ? "this tank" : "the fish and equipment lists"}.</h3>
              <p>Your existing draft is still on this device. Reload to try again.</p>
              <button onClick={() => window.location.reload()}>Try again</button>
            </div>
          ) : !ready || loadingTank ? (
            <div className="min-h-64 flex items-center justify-center gap-3" role="status">
              <Loader2 className="size-5 animate-spin" /> Loading your tank tools…
            </div>
          ) : (
            <>
              <div className={visualiser ? "visualiser-workspace" : "calculator-workspace"}>
                {visualiser && (
                  <Suspense fallback={<p role="status">Loading visualiser…</p>}>
                    <VisualiserCanvas state={state} setState={setState} history={history} />
                  </Suspense>
                )}
                <section className="planner-column" aria-labelledby="tank-heading">
                  <h2 id="tank-heading">{visualiser ? "Plan details" : "1 · Your tank"}</h2>
                  <p className="planner-help">
                    {visualiser
                      ? "Shape the tank and arrange what goes inside it."
                      : "Start with its size."}
                  </p>
                  <TankSetupPanel
                    state={state}
                    setState={setState}
                    species={listedSpecies}
                    plants={plants.data ?? []}
                    hardscape={hardscape.data ?? []}
                    filters={filters.data!}
                    openSteps={openSteps}
                    setOpenSteps={setOpenSteps}
                    sections={
                      visualiser
                        ? ["tank", "filter", "livestock", "aquascape"]
                        : showAdvanced
                          ? ["tank", "water", "filter"]
                          : ["tank"]
                    }
                    visualOnly={visualiser}
                  />
                  {!visualiser && !showAdvanced && (
                    <p className="mt-3 rounded-xl border border-dashed px-3 py-2 text-xs text-muted-foreground">
                      Water, equipment and filter settings appear here after you add your first
                      fish.
                    </p>
                  )}
                  {visualiser && (
                    <div className="mt-4 border-t border-rule pt-4">
                      <p className="science-label text-muted-foreground">
                        Shrimp, snails and crabs
                      </p>
                      <p className="mt-1 text-sm text-muted-foreground">
                        Add invertebrates to the scene.
                      </p>
                      <div className="mt-3">
                        <InvertebrateAdder
                          state={state}
                          setState={setState}
                          invertebrates={invertebrates.data ?? []}
                        />
                      </div>
                    </div>
                  )}
                </section>
                {!visualiser && (
                  <section id="your-fish" className="planner-column" aria-labelledby="fish-heading">
                    <h2 id="fish-heading">2 · Your fish</h2>
                    <p className="planner-help">Search a species, then adjust its group.</p>
                    <SpeciesAdder state={state} setState={setState} species={listedSpecies} />
                    <p className="mt-5 text-sm text-muted-foreground">
                      {state.species.length} species ·{" "}
                      {state.species.reduce((n, row) => n + row.quantity, 0)} fish
                    </p>
                    <p className="mt-6 text-xs leading-relaxed text-muted-foreground">
                      Water results compare your planned pH and temperature. They do not verify your
                      actual water.
                    </p>
                    <Link to="/species" className="planner-text-link">
                      Explore the fish library →
                    </Link>
                    {showInverts || (state.invertebrates ?? []).length > 0 ? (
                      <div className="mt-6 border-t border-rule pt-5">
                        <p className="science-label text-muted-foreground">
                          Shrimp, snails and crabs
                        </p>
                        <p className="mt-1 text-sm text-muted-foreground">
                          Optional. Checked separately from your score.
                        </p>
                        <div className="mt-3">
                          <InvertebrateAdder
                            state={state}
                            setState={setState}
                            invertebrates={invertebrates.data ?? []}
                          />
                        </div>
                        <InvertebrateChecks state={state} />
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setShowInverts(true)}
                        className="mt-6 inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
                      >
                        <Plus className="h-4 w-4" aria-hidden /> Add shrimp, snails or crabs
                        (optional)
                      </button>
                    )}
                  </section>
                )}
                {!visualiser && (
                  <section
                    id="your-results"
                    tabIndex={-1}
                    className="planner-column planner-results"
                    aria-labelledby="results-heading"
                  >
                    <h2 id="results-heading">Your results</h2>
                    <p className="planner-help">What fits, and what needs attention.</p>
                    {!hasFish ? (
                      <div className="fishtankr-panel p-5">
                        <p className="science-label text-muted-foreground">How to start</p>
                        <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm text-foreground">
                          <li>Enter your tank size, or keep the example to explore.</li>
                          <li>Search for a fish and add the group you want.</li>
                          <li>Then set your water, equipment and filter.</li>
                        </ol>
                        <p className="mt-3 text-sm text-muted-foreground">
                          Results appear here once you add a fish.
                        </p>
                      </div>
                    ) : (
                      <>
                        {next && <NextActionCard action={next} onOpenSection={openSection} />}
                        <PreStockChecklist
                          scorecard={scorecard}
                          state={state}
                          pendingSave={gate.pendingSave}
                          onCancelSave={gate.cancel}
                          onConfirmSave={() => gate.confirm(doSave)}
                        />
                        <ScorecardPanel
                          scorecard={scorecard}
                          state={state}
                          showPriorityAction={false}
                        />
                        <SetupChecks state={state} />
                        <CompatibleSuggestions
                          state={state}
                          setState={setState}
                          species={listedSpecies}
                        />
                      </>
                    )}
                    {showVisualiserLink && (
                      <Link to="/visualiser" search={linkSearch} className="planner-primary">
                        Plan this tank in 3D <span aria-hidden>→</span>
                      </Link>
                    )}
                    {state.species.length > 0 && (
                      <div className="mt-3 rounded-xl border border-rule bg-card p-4">
                        <p className="text-sm text-muted-foreground">
                          This score assumes the tank is cycled. Log your water tests to find out
                          when it is safe to add these fish.
                        </p>
                        <button
                          type="button"
                          onClick={startCyclingLog}
                          disabled={createTracked.isPending}
                          className="mt-3 inline-flex min-h-11 items-center justify-center rounded-xl border border-rule bg-background px-4 text-sm font-semibold text-foreground transition-colors hover:bg-muted disabled:opacity-60"
                        >
                          {createTracked.isPending
                            ? "Starting…"
                            : "Start a cycling log for this tank"}
                        </button>
                      </div>
                    )}
                    <p className="data-mono text-xs text-muted-foreground">{"\n"}</p>
                  </section>
                )}
              </div>
              {!visualiser && (
                <a className="planner-mobile-results" href="#your-results">
                  View your results <span aria-hidden>↑</span>
                </a>
              )}
              <div className="planner-explore">
                <div>
                  <h3>Find your next freshwater setup.</h3>
                  <p>Start with an example and make it yours.</p>
                </div>
                <Link to="/tank-ideas">Explore Tank Ideas →</Link>
              </div>
            </>
          )}
        </div>
      </main>
      {!visualiser && <TankReport scorecard={scorecard} state={state} />}
      <WorkInProgressBanner />
    </>
  );
}
