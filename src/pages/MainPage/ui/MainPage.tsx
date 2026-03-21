import { LayoutGrid, List, Plus, Search } from "lucide-react";
import { memo, useCallback, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  WorkSpaceList,
  WorkSpaceView,
  useInfiniteWorkspacesQuery,
  useCreateWorkspaceMutation,
} from "@/entities/WorkSpace";
import { getRouteWorkspace } from "@/shared/const/router";
import { useIntersectionObserver } from "@/shared/hooks/useIntersectionObserver";
import { Button } from "@/shared/ui/Button/Button";
import { ContentContainer } from "@/shared/ui/ContentContainer/ContentContainer";
import { Input } from "@/shared/ui/Input/Input";
import { Spinner } from "@/shared/ui/Spinner/Spinner";
import { Tabs } from "@/shared/ui/Tabs/Tabs";
import type { TabsItem } from "@/shared/ui/Tabs/Tabs";

type DashboardTab = "all" | "favorites";

const dashboardTabs: TabsItem<DashboardTab>[] = [
  { value: "all", label: "Все" },
  { value: "favorites", label: "Избранное" },
];

const MainPage = () => {
  const navigate = useNavigate();

  const [tab, setTab] = useState<DashboardTab>("all");
  const [view, setView] = useState<WorkSpaceView>(WorkSpaceView.BLOCK);
  const [searchQuery, setSearchQuery] = useState("");

  const { data, isLoading, hasNextPage, isFetchingNextPage, fetchNextPage } =
    useInfiniteWorkspacesQuery();

  const createWorkspace = useCreateWorkspaceMutation();

  const workspaces = useMemo(() => data?.pages.flatMap((p) => p.items) ?? [], [data]);

  const handleToggleFavorite = useCallback((_id: string) => {
    // TODO: mutation для toggle favorite
  }, []);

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
      result = result.filter((w) => w.favorite);
    }

    if (searchQuery.trim()) {
      const q = searchQuery.trim().toLowerCase();
      result = result.filter(
        (w) =>
          w.title.toLowerCase().includes(q) ||
          w.tags.some((t) => t.toLowerCase().includes(q)),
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
            Рабочие пространства
          </h1>
          <p className="text-muted-foreground mt-1 text-sm">Ваши проекты и заметки</p>
        </div>

        <Button
          size="lg"
          onClick={handleCreate}
          loading={createWorkspace.isPending}
          leftIcon={<Plus className="h-5 w-5" />}
        >
          Создать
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
            placeholder="Поиск пространств..."
            leftIcon={<Search className="h-4 w-4" />}
            className="w-72 sm:w-96"
          />
        </div>

        <div className="flex gap-1">
          <Button
            variant={view === WorkSpaceView.BLOCK ? "secondary" : "ghost"}
            size="icon-sm"
            onClick={() => setView(WorkSpaceView.BLOCK)}
            aria-label="Сетка"
          >
            <LayoutGrid className="h-4 w-4" />
          </Button>
          <Button
            variant={view === WorkSpaceView.ROW ? "secondary" : "ghost"}
            size="icon-sm"
            onClick={() => setView(WorkSpaceView.ROW)}
            aria-label="Список"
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
