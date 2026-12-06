import React, { useState } from 'react';
import { CreditCard, Edit2, Trash2 } from 'lucide-react';
import { ConfirmDialog } from '../../../../core/layout/ConfirmDialog';
import { metodosPagoService } from '../application/metodosPagoService';
import { CreateMetodoPagoDto, MetodoPago } from '../domain/metodoPagoModels';
import { MetodoPagoFormModal } from './MetodoPagoFormModal';
import { toUserMessage } from '../../shared/errorMessage';
import { useCrudList } from '../../shared/useCrudList';
import { Column, DataTable } from '../../shared/ui/DataTable';
import { ErrorBanner, SuccessBanner } from '../../shared/ui/ErrorBanner';
import { IconButton } from '../../shared/ui/IconButton';
import { ModuleHeader } from '../../shared/ui/ModuleHeader';
import { Pagination } from '../../shared/ui/Pagination';

const COLUMNS: Column<MetodoPago>[] = [
  {
    header: 'Metodo de Pago',
    cell: (m) => (
      <div>
        <p className="font-semibold text-white">{m.nombre}</p>
        <p className="text-[11px] text-slate-400">ID: {m.id}</p>
      </div>
    ),
  },
  { header: 'Descripcion', cell: (m) => <span className="text-slate-300">{m.descripcion || 'Sin descripcion'}</span> },
];

export const MetodosPagoListPage: React.FC = () => {
  const { rows, total, page, setPage, size, loading, error, setError, reload } = useCrudList((q) => metodosPagoService.listar(q), '');
  const [modalOpen, setModalOpen] = useState(false);
  const [toEdit, setToEdit] = useState<MetodoPago | null>(null);
  const [toDelete, setToDelete] = useState<MetodoPago | null>(null);
  const [deleting, setDeleting] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);

  const handleSubmit = async (dto: CreateMetodoPagoDto): Promise<void> => {
    if (toEdit) {
      await metodosPagoService.actualizar(toEdit.id, dto);
      setNotice('Metodo de pago actualizado correctamente.');
    } else {
      await metodosPagoService.crear(dto);
      setNotice('Metodo de pago registrado correctamente.');
    }
    setModalOpen(false);
    setToEdit(null);
    reload();
  };

  const confirmDelete = async (): Promise<void> => {
    if (!toDelete) return;
    setDeleting(true);
    try {
      await metodosPagoService.eliminar(toDelete.id);
      setNotice('Metodo de pago eliminado correctamente.');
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
      <ModuleHeader icon={CreditCard} title="Catalogo de Metodos de Pago" subtitle="Medios de pago habilitados para aficionados y apuestas" count={total} countSingular="metodo" countPlural="metodos" actionLabel="Nuevo Metodo" onAction={() => { setToEdit(null); setModalOpen(true); }} />
      <ErrorBanner message={error} onClose={() => setError(null)} />
      <SuccessBanner message={notice} onClose={() => setNotice(null)} />
      <DataTable loading={loading} rows={rows} rowKey={(m) => m.id} emptyIcon={CreditCard} emptyTitle="No hay metodos de pago registrados" columns={COLUMNS} actions={(m) => (
        <>
          <IconButton title="Editar metodo" icon={Edit2} onClick={() => { setToEdit(m); setModalOpen(true); }} />
          <IconButton title="Eliminar metodo" icon={Trash2} tone="danger" onClick={() => setToDelete(m)} />
        </>
      )} />
      <Pagination page={page} size={size} total={total} onPageChange={setPage} />
      {modalOpen && <MetodoPagoFormModal metodoToEdit={toEdit} onClose={() => { setModalOpen(false); setToEdit(null); }} onSubmit={handleSubmit} />}
      <ConfirmDialog isOpen={Boolean(toDelete)} title="Eliminar metodo de pago" message={`Se eliminara "${toDelete?.nombre ?? ''}".`} confirmLabel="Eliminar" isLoading={deleting} onConfirm={() => void confirmDelete()} onCancel={() => setToDelete(null)} />
    </div>
  );
};
