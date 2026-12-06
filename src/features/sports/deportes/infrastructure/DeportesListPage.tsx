import React, { useEffect, useState } from 'react';
import { Dumbbell, Edit2, Power, Trash2 } from 'lucide-react';
import { ConfirmDialog } from '../../../../core/layout/ConfirmDialog';
import { deportesService } from '../application/deportesService';
import { CreateDeporteDto, Deporte, DeporteFiltros } from '../domain/deporteModels';
import { DeporteFormModal } from './DeporteFormModal';
import { DeporteDetailPanel } from './DeporteDetailPanel';
import { toUserMessage } from '../../shared/errorMessage';
import { useCrudList, useDebouncedValue } from '../../shared/useCrudList';
import { Column, DataTable } from '../../shared/ui/DataTable';
import { ErrorBanner, SuccessBanner } from '../../shared/ui/ErrorBanner';
import { IconButton } from '../../shared/ui/IconButton';
import { ModuleHeader } from '../../shared/ui/ModuleHeader';
import { Pagination } from '../../shared/ui/Pagination';
import { ActivoBadge } from '../../shared/ui/StatusBadge';
import { inputClass } from '../../shared/ui/Field';

const COLUMNS: Column<Deporte>[] = [
  {
    header: 'Deporte',
    cell: (d) => (
      <div>
        <p className="font-semibold text-white">{d.nombre}</p>
        <p className="text-[11px] text-slate-400">{d.deportePadreId ? `Subdeporte de #${d.deportePadreId}` : `Disciplina principal · ID ${d.id}`}</p>
      </div>
    ),
  },
  { header: 'Descripcion', cell: (d) => <span className="text-slate-300">{d.descripcion || '-'}</span> },
  { header: 'Estado', cell: (d) => <ActivoBadge activo={d.activo ?? true} /> },
];

export const DeportesListPage: React.FC = () => {
  const [search, setSearch] = useState('');
  const [estado, setEstado] = useState<'' | 'true' | 'false'>('');
  const filtros: DeporteFiltros = { nombre: useDebouncedValue(search).trim(), activo: estado };
  const { rows, total, page, setPage, size, loading, error, setError, reload } = useCrudList((q) => deportesService.listar(filtros, q), JSON.stringify(filtros));
  const [selected, setSelected] = useState<Deporte | null>(null);
  const [subs, setSubs] = useState<Deporte[]>([]);
  const [equiposCount, setEquiposCount] = useState(0);
  const [modalOpen, setModalOpen] = useState(false);
  const [toEdit, setToEdit] = useState<Deporte | null>(null);
  const [parentForNew, setParentForNew] = useState<Deporte | null>(null);
  const [toDelete, setToDelete] = useState<Deporte | null>(null);
  const [deleting, setDeleting] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);

  useEffect(() => {
    if (rows.length > 0 && (!selected || !rows.some((r) => r.id === selected.id))) setSelected(rows[0]);
  }, [rows, selected]);

  useEffect(() => {
    if (!selected) return;
    void Promise.all([deportesService.subdeportes(selected.id), deportesService.equiposDeDeporte(selected.id)])
      .then(([s, eq]) => { setSubs(s); setEquiposCount(eq.length); })
      .catch(() => { setSubs([]); setEquiposCount(0); });
  }, [selected]);

  const handleSubmit = async (dto: CreateDeporteDto): Promise<void> => {
    if (toEdit) {
      await deportesService.actualizar(toEdit.id, dto);
      setNotice('Deporte actualizado correctamente.');
    } else {
      await deportesService.crear(dto);
      setNotice('Deporte registrado correctamente.');
    }
    setModalOpen(false);
    setToEdit(null);
    setParentForNew(null);
    reload();
  };

  const handleToggle = async (d: Deporte): Promise<void> => {
    try {
      await deportesService.cambiarEstado(d.id, !(d.activo ?? true));
      setNotice(`Deporte ${d.activo === false ? 'activado' : 'desactivado'} correctamente.`);
      reload();
    } catch (err) {
      setError(toUserMessage(err));
    }
  };

  const confirmDelete = async (): Promise<void> => {
    if (!toDelete) return;
    setDeleting(true);
    try {
      await deportesService.eliminar(toDelete.id);
      setNotice('Deporte eliminado correctamente.');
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
      <ModuleHeader icon={Dumbbell} title="Gestion de Deportes" subtitle="Administra disciplinas y subdeportes de la plataforma" count={total} countSingular="deporte" countPlural="deportes" searchQuery={search} onSearchChange={setSearch} searchPlaceholder="Buscar deporte..." actionLabel="Nuevo Deporte" onAction={() => { setToEdit(null); setParentForNew(null); setModalOpen(true); }} />
      <div className="flex items-center gap-2.5 text-xs">
        <select value={estado} onChange={(e) => setEstado(e.target.value as '' | 'true' | 'false')} className={`${inputClass()} max-w-[180px]`}>
          <option value="">Estado: Todos</option>
          <option value="true">Activos</option>
          <option value="false">Inactivos</option>
        </select>
      </div>
      <ErrorBanner message={error} onClose={() => setError(null)} />
      <SuccessBanner message={notice} onClose={() => setNotice(null)} />
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        <div className="lg:col-span-8 space-y-4">
          <DataTable loading={loading} rows={rows} rowKey={(d) => d.id} selectedKey={selected?.id ?? null} onRowClick={setSelected} emptyIcon={Dumbbell} emptyTitle="No se encontraron deportes" columns={COLUMNS} actions={(d) => (
            <>
              <IconButton title="Editar deporte" icon={Edit2} onClick={() => { setToEdit(d); setParentForNew(null); setModalOpen(true); }} />
              <IconButton title={d.activo === false ? 'Activar' : 'Desactivar'} icon={Power} onClick={() => void handleToggle(d)} />
              <IconButton title="Eliminar deporte" icon={Trash2} tone="danger" onClick={() => setToDelete(d)} />
            </>
          )} />
          <Pagination page={page} size={size} total={total} onPageChange={setPage} />
        </div>
        <div className="lg:col-span-4">
          <DeporteDetailPanel deporte={selected} subdeportes={subs} equiposCount={equiposCount} onAddSubdeporte={(p) => { setToEdit(null); setParentForNew(p); setModalOpen(true); }} />
        </div>
      </div>
      {modalOpen && <DeporteFormModal deporteToEdit={toEdit} parentDeporte={parentForNew} deportesRaiz={rows} onClose={() => { setModalOpen(false); setToEdit(null); setParentForNew(null); }} onSubmit={handleSubmit} />}
      <ConfirmDialog isOpen={Boolean(toDelete)} title="Eliminar deporte" message={`Se eliminara "${toDelete?.nombre ?? ''}". Si tiene equipos o torneos asociados, el sistema no lo permitira.`} confirmLabel="Eliminar" isLoading={deleting} onConfirm={() => void confirmDelete()} onCancel={() => setToDelete(null)} />
    </div>
  );
};
