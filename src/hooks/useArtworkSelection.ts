import { useState, useCallback, useEffect } from "react";
import { Artwork } from "../types/artwork";

export const useArtworkSelection = (
  currentArtworks: Artwork[],
  currentPage: number,
  rowsPerPage: number
) => {
  const [selectedIds, setSelectedIds] = useState<Set<number>>(new Set());
  const [targetCount, setTargetCount] = useState<number>(0);

  // Automatically select rows on the current page if they fall within the target range
  useEffect(() => {
    if (targetCount <= 0) return;

    const startIdx = (currentPage - 1) * rowsPerPage;
    const newSelectedIds = new Set(selectedIds);
    let changed = false;

    currentArtworks.forEach((artwork, index) => {
      const globalIndex = startIdx + index;
      if (globalIndex < targetCount && !newSelectedIds.has(artwork.id)) {
        newSelectedIds.add(artwork.id);
        changed = true;
      }
    });

    if (changed) {
      setSelectedIds(newSelectedIds);
    }
  }, [currentArtworks, targetCount, currentPage, rowsPerPage]);

  const handleSelectionChange = useCallback((selectedItems: Artwork[]) => {
    const currentPageIds = currentArtworks.map((a) => a.id);
    const newSelectedIds = new Set(selectedIds);

    // Remove all current page IDs to sync with manual UI interaction
    currentPageIds.forEach((id) => newSelectedIds.delete(id));
    selectedItems.forEach((item) => newSelectedIds.add(item.id));

    setSelectedIds(newSelectedIds);
    
    // If user manually changes selection, we stop the "auto-select" behavior
    // to prevent the hook from overriding manual deselects on the current page.
    setTargetCount(0); 
  }, [currentArtworks, selectedIds]);

  const selectNRows = useCallback((n: number) => {
    setTargetCount(n);
    // Clear existing selection to start fresh with the new "First N" rule
    setSelectedIds(new Set());
  }, []);

  const clearSelection = useCallback(() => {
    setSelectedIds(new Set());
    setTargetCount(0);
  }, []);

  // Map selected IDs back to objects for PrimeReact DataTable UI (only for current page)
  const selectionValue = currentArtworks.filter((artwork) =>
    selectedIds.has(artwork.id)
  );

  return {
    selectedIds,
    selectionValue,
    handleSelectionChange,
    selectNRows,
    clearSelection,
  };
};