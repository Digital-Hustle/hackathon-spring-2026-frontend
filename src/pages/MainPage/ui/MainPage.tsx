import { LayoutGrid, List, Plus, Search } from "lucide-react";
import { memo, useCallback, useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";

import {
  WorkSpaceList,
  WorkSpaceView,
  useInfiniteWorkspacesQuery,
} from "@/entities/WorkSpace";
import { useCreateWorkspaceMutation } from "@/features/create-workspace";
import { useToggleFavoriteMutation } from "@/features/toggle-workspace-favorite";
import { getRouteWorkspace } from "@/shared/const/router";
import { useIntersectionObserver } from "@/shared/hooks/useIntersectionObserver";
import { Button } from "@/shared/ui/Button/Button";
import { ContentContainer } from "@/shared/ui/ContentContainer/ContentContainer";
import { Input } from "@/shared/ui/Input/Input";
import { Spinner } from "@/shared/ui/Spinner/Spinner";
import { Tabs } from "@/shared/ui/Tabs/Tabs";
import type { TabsItem } from "@/shared/ui/Tabs/Tabs";

type DashboardTab = "all" | "favorites";

const MainPage = () => {
  const { t } = useTranslation("main");
  const navigate = useNavigate();

  const dashboardTabs: TabsItem<DashboardTab>[] = [
    { value: "all", label: t("all") },
    { value: "favorites", label: t("favorites") },
  ];

  const [tab, setTab] = useState<DashboardTab>("all");
  const [view, setView] = useState<WorkSpaceView>(WorkSpaceView.BLOCK);
  const [searchQuery, setSearchQuery] = useState("");

  const { data, isLoading, hasNextPage, isFetchingNextPage, fetchNextPage } =
    useInfiniteWorkspacesQuery();

  const createWorkspace = useCreateWorkspaceMutation();
  const toggleFavorite = useToggleFavoriteMutation();

  const workspaces = useMemo(() => {
    const all = data?.pages.flatMap((p) => p.items ?? []) ?? [];
    const seen = new Set<string>();
    return all.filter((w) => {
      if (seen.has(w.id)) return false;
      seen.add(w.id);
      return true;
    });
  }, [data]);

  const handleToggleFavorite = useCallback(
    (id: string) => {
      const ws = workspaces.find((w) => w.id === id);
      if (!ws) return;
      toggleFavorite.mutate({ id, isFavourite: !ws.isFavourite });
    },
    [workspaces, toggleFavorite],
  );

  const handleCreate = () => {
    createWorkspace.mutate(undefined, {
      onSuccess: (workspace) => {
        navigate(getRouteWorkspace(workspace.id));
      },
    });
  };

  const filtered = useMemo(() => {
    let result = workspaces;

    if (tab === "favorites") {
      result = result.filter((w) => w.isFavourite);
    }

    if (searchQuery.trim()) {
      const q = searchQuery.trim().toLowerCase();
      result = result.filter(
        (w) =>
          w.title.toLowerCase().includes(q) ||
          (w.tag?.toLowerCase().includes(q) ?? false),
      );
    }

    return result;
  }, [tab, workspaces, searchQuery]);

  const loadMoreRef = useIntersectionObserver(() => fetchNextPage(), {
    enabled: !!hasNextPage && !isFetchingNextPage,
    rootMargin: "200px",
  });

  return (
    <ContentContainer
      size="xl"
      className="py-6 sm:py-8 lg:py-10"
    >
      <div className="mb-8 flex items-start justify-between gap-4">
        <div>
          <h1 className="text-foreground text-2xl font-bold tracking-tight sm:text-3xl">
            {t("workspaces")}
          </h1>
          <p className="text-muted-foreground mt-1 text-sm">
            {t("workspacesDescription")}
          </p>
        </div>

        <Button
          size="lg"
          onClick={handleCreate}
          loading={createWorkspace.isPending}
          leftIcon={<Plus className="h-5 w-5" />}
        >
          {t("create")}
        </Button>
      </div>

      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <Tabs
            items={dashboardTabs}
            value={tab}
            onChange={setTab}
            className="w-full sm:w-auto"
          />

          <Input
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={t("searchPlaceholder")}
            leftIcon={<Search className="h-4 w-4" />}
            className="w-72 sm:w-96"
          />
        </div>

        <div className="flex gap-1">
          <Button
            variant={view === WorkSpaceView.BLOCK ? "secondary" : "ghost"}
            size="icon-sm"
            onClick={() => setView(WorkSpaceView.BLOCK)}
            aria-label={t("gridView")}
          >
            <LayoutGrid className="h-4 w-4" />
          </Button>
          <Button
            variant={view === WorkSpaceView.ROW ? "secondary" : "ghost"}
            size="icon-sm"
            onClick={() => setView(WorkSpaceView.ROW)}
            aria-label={t("listView")}
          >
            <List className="h-4 w-4" />
          </Button>
        </div>
      </div>

      <WorkSpaceList
        workspaces={filtered}
        view={view}
        isLoading={isLoading}
        onToggleFavorite={handleToggleFavorite}
      />

      <div
        ref={loadMoreRef}
        className="h-1"
      />

      {isFetchingNextPage && (
        <div className="flex justify-center py-6">
          <Spinner />
        </div>
      )}
    </ContentContainer>
  );
};

export default memo(MainPage);
