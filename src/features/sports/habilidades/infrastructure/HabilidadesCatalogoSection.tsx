import React, { useCallback, useEffect, useState } from 'react';
import { Award, Edit2, Plus, Trash2 } from 'lucide-react';
import { ConfirmDialog } from '../../../../core/layout/ConfirmDialog';
import { habilidadesService } from '../application/habilidadesService';
import { CreateHabilidadDto, HabilidadCatalogo } from '../domain/habilidadModels';
import { HabilidadFormModal } from './HabilidadFormModal';
import { toUserMessage } from '../../shared/errorMessage';
import { ErrorBanner, SuccessBanner } from '../../shared/ui/ErrorBanner';
import { IconButton } from '../../shared/ui/IconButton';

export const HabilidadesCatalogoSection: React.FC = () => {
  const [items, setItems] = useState<HabilidadCatalogo[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [toEdit, setToEdit] = useState<HabilidadCatalogo | null>(null);
  const [toDelete, setToDelete] = useState<HabilidadCatalogo | null>(null);
  const [deleting, setDeleting] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      setItems(await habilidadesService.listarCatalogo());
      setError(null);
    } catch (err) {
      setError(toUserMessage(err));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { void load(); }, [load]);

  const handleSubmit = async (dto: CreateHabilidadDto): Promise<void> => {
    if (toEdit) {
      await habilidadesService.actualizarCatalogo(toEdit.id, dto);
      setNotice('Habilidad actualizada correctamente.');
    } else {
      await habilidadesService.crearCatalogo(dto);
      setNotice('Habilidad registrada correctamente.');
    }
    setModalOpen(false);
    setToEdit(null);
    await load();
  };

  const confirmDelete = async (): Promise<void> => {
    if (!toDelete) return;
    setDeleting(true);
    try {
      await habilidadesService.eliminarCatalogo(toDelete.id);
      setNotice('Habilidad eliminada correctamente.');
      await load();
    } catch (err) {
      setError(toUserMessage(err));
    } finally {
      setDeleting(false);
      setToDelete(null);
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <p className="text-xs text-slate-400">Catalogo global de habilidades disponibles para asignar a jugadores ({items.length}).</p>
        <button type="button" onClick={() => { setToEdit(null); setModalOpen(true); }} className="flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 px-3.5 py-2 text-xs font-bold text-slate-950 shadow-lg shadow-cyan-500/20">
          <Plus className="h-4 w-4" /> Nueva Habilidad
        </button>
      </div>
      <ErrorBanner message={error} onClose={() => setError(null)} />
      <SuccessBanner message={notice} onClose={() => setNotice(null)} />
      {loading ? (
        <div className="text-center py-10 text-xs text-slate-400">Cargando catalogo...</div>
      ) : items.length === 0 ? (
        <div className="text-center py-10 rounded-2xl border border-dashed border-slate-700 text-xs text-slate-400">No hay habilidades registradas en el catalogo.</div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {items.map((h) => (
            <div key={h.id} className="bg-slate-900/75 backdrop-blur-md p-4 rounded-2xl border border-slate-800/80 flex items-start justify-between gap-3 shadow-xl">
              <div className="flex items-start gap-3 min-w-0">
                <div className="p-2 rounded-xl bg-amber-500/15 border border-amber-500/30 text-amber-300 shrink-0"><Award className="h-4 w-4" /></div>
                <div className="min-w-0">
                  <p className="font-bold text-white text-xs truncate">{h.nombre}</p>
                  <p className="text-[11px] text-slate-400 mt-0.5 line-clamp-2">{h.descripcion || 'Sin descripcion'}</p>
                </div>
              </div>
              <div className="flex items-center gap-1 shrink-0">
                <IconButton title="Editar" icon={Edit2} onClick={() => { setToEdit(h); setModalOpen(true); }} />
                <IconButton title="Eliminar" icon={Trash2} tone="danger" onClick={() => setToDelete(h)} />
              </div>
            </div>
          ))}
        </div>
      )}
      {modalOpen && <HabilidadFormModal habilidadToEdit={toEdit} onClose={() => { setModalOpen(false); setToEdit(null); }} onSubmit={handleSubmit} />}
      <ConfirmDialog isOpen={Boolean(toDelete)} title="Eliminar habilidad" message={`Se eliminara "${toDelete?.nombre ?? ''}". Si esta asignada a jugadores, el sistema no lo permitira.`} confirmLabel="Eliminar" isLoading={deleting} onConfirm={() => void confirmDelete()} onCancel={() => setToDelete(null)} />
    </div>
  );
};
