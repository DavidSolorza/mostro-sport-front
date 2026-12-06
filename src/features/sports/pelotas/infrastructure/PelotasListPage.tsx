import React, { useState } from 'react';
import { CircleDot, Edit2, Trash2 } from 'lucide-react';
import { ConfirmDialog } from '../../../../core/layout/ConfirmDialog';
import { pelotasService } from '../application/pelotasService';
import { CreatePelotaDto, Pelota } from '../domain/pelotaModels';
import { PelotaFormModal } from './PelotaFormModal';
import { toUserMessage } from '../../shared/errorMessage';
import { useCrudList } from '../../shared/useCrudList';
import { Column, DataTable } from '../../shared/ui/DataTable';
import { ErrorBanner, SuccessBanner } from '../../shared/ui/ErrorBanner';
import { IconButton } from '../../shared/ui/IconButton';
import { ModuleHeader } from '../../shared/ui/ModuleHeader';
import { Pagination } from '../../shared/ui/Pagination';

const COLUMNS: Column<Pelota>[] = [
  {
    header: 'Pelota',
    cell: (p) => (
      <div>
        <p className="font-semibold text-white">{p.referencia}</p>
        <p className="text-[11px] text-slate-400">ID: {p.id}</p>
      </div>
    ),
  },
  { header: 'Marca', cell: (p) => <span className="text-slate-300">{p.marca || 'Sin especificar'}</span> },
];

export const PelotasListPage: React.FC = () => {
  const { rows, total, page, setPage, size, loading, error, setError, reload } = useCrudList((q) => pelotasService.listar(q), '');
  const [modalOpen, setModalOpen] = useState(false);
  const [toEdit, setToEdit] = useState<Pelota | null>(null);
  const [toDelete, setToDelete] = useState<Pelota | null>(null);
  const [deleting, setDeleting] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);

  const handleSubmit = async (dto: CreatePelotaDto): Promise<void> => {
    if (toEdit) {
      await pelotasService.actualizar(toEdit.id, dto);
      setNotice('Pelota actualizada correctamente.');
    } else {
      await pelotasService.crear(dto);
      setNotice('Pelota registrada correctamente.');
    }
    setModalOpen(false);
    setToEdit(null);
    reload();
  };

  const confirmDelete = async (): Promise<void> => {
    if (!toDelete) return;
    setDeleting(true);
    try {
      await pelotasService.eliminar(toDelete.id);
      setNotice('Pelota eliminada correctamente.');
      reload();
    } catch (err) {
      setError(toUserMessage(err));
    } finally {
      setDeleting(false);
      setToDelete(null);
    }
  };

  return (
    <div className="space-y-4">
      <ModuleHeader icon={CircleDot} title="Catalogo de Pelotas" subtitle="Balones oficiales disponibles para partidos y seguimiento" count={total} countSingular="pelota" countPlural="pelotas" actionLabel="Nueva Pelota" onAction={() => { setToEdit(null); setModalOpen(true); }} />
      <ErrorBanner message={error} onClose={() => setError(null)} />
      <SuccessBanner message={notice} onClose={() => setNotice(null)} />
      <DataTable loading={loading} rows={rows} rowKey={(p) => p.id} emptyIcon={CircleDot} emptyTitle="No hay pelotas registradas" columns={COLUMNS} actions={(p) => (
        <>
          <IconButton title="Editar pelota" icon={Edit2} onClick={() => { setToEdit(p); setModalOpen(true); }} />
          <IconButton title="Eliminar pelota" icon={Trash2} tone="danger" onClick={() => setToDelete(p)} />
        </>
      )} />
      <Pagination page={page} size={size} total={total} onPageChange={setPage} />
      {modalOpen && <PelotaFormModal pelotaToEdit={toEdit} onClose={() => { setModalOpen(false); setToEdit(null); }} onSubmit={handleSubmit} />}
      <ConfirmDialog isOpen={Boolean(toDelete)} title="Eliminar pelota" message={`Se eliminara la pelota "${toDelete?.referencia ?? ''}".`} confirmLabel="Eliminar" isLoading={deleting} onConfirm={() => void confirmDelete()} onCancel={() => setToDelete(null)} />
    </div>
  );
};
