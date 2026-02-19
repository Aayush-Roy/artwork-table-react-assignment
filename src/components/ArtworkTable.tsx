import React, { useState, useEffect, useCallback } from "react";
import { DataTable, DataTableStateEvent } from "primereact/datatable";
import { Column } from "primereact/column";
import { artworkService } from "../services/artworkService";
import { Artwork } from "../types/artwork";
import SelectionOverlay from "./SelectionOverlay";
import { useArtworkSelection } from "../hooks/useArtworkSelection";
import { showError } from "../utils/toast";

const ArtworkTable: React.FC = () => {
  const [artworks, setArtworks] = useState<Artwork[]>([]);
  const [loading, setLoading] = useState(false);
  const [totalRecords, setTotalRecords] = useState(0);
  
  const [lazyState, setLazyState] = useState({
    first: 0,
    rows: 12,
    page: 1,
  });

  const {
    selectedIds,
    selectionValue,
    handleSelectionChange,
    selectNRows,
  } = useArtworkSelection(artworks, lazyState.page, lazyState.rows);

  const loadLazyData = useCallback(async () => {
    setLoading(true);
    try {
      const response = await artworkService.getArtworks(lazyState.page, lazyState.rows);
      setArtworks(response.data);
      setTotalRecords(response.pagination.total);
    } catch (error) {
      showError("Failed to load artworks.");
    } finally {
      setLoading(false);
    }
  }, [lazyState]);

  useEffect(() => {
    loadLazyData();
  }, [loadLazyData]);

  const onPage = (event: DataTableStateEvent) => {
    setLazyState({
      ...lazyState,
      first: event.first,
      rows: event.rows,
      page: (event.page ?? 0) + 1,
    });
  };

  return (
    <div className="bg-white rounded-lg shadow border border-gray-200">
      <div className="p-4 border-b border-gray-100 flex justify-between items-center">
        <div className="flex items-center gap-4">
          <SelectionOverlay onSelectN={selectNRows} />
          <span className="text-sm text-gray-600">
            {selectedIds.size} items selected
          </span>
        </div>
      </div>

      <DataTable
        value={artworks}
        lazy
        paginator
        first={lazyState.first}
        rows={lazyState.rows}
        totalRecords={totalRecords}
        onPage={onPage}
        loading={loading}
        selection={selectionValue}
        onSelectionChange={(e) => handleSelectionChange(e.value as Artwork[])}
        dataKey="id"
        responsiveLayout="scroll"
        className="p-datatable-sm"
        paginatorTemplate="FirstPageLink PrevPageLink PageLinks NextPageLink LastPageLink CurrentPageReport RowsPerPageDropdown"
        currentPageReportTemplate="Showing {first} to {last} of {totalRecords}"
      >
        <Column selectionMode="multiple" headerStyle={{ width: '3rem' }}></Column>
        <Column field="title" header="Title"></Column>
        <Column field="place_of_origin" header="Place of Origin"></Column>
        <Column field="artist_display" header="Artist"></Column>
        <Column field="inscriptions" header="Inscriptions"></Column>
        <Column field="date_start" header="Date Start"></Column>
        <Column field="date_end" header="Date End"></Column>
      </DataTable>
    </div>
  );
};

export default ArtworkTable;