import React, { useEffect, useState } from 'react';
import { Edit2, Eye, Power, Trash2, UserRound } from 'lucide-react';
import { ConfirmDialog } from '../../../../core/layout/ConfirmDialog';
import { jugadoresService } from '../application/jugadoresService';
import { CreateJugadorDto, Jugador, JugadorFiltros } from '../domain/jugadorModels';
import { JugadorFormModal } from './JugadorFormModal';
import { JugadorPerfilModal } from './JugadorPerfilModal';
import { JugadorDetailPanel } from './JugadorDetailPanel';
import { toDateInput } from '../../shared/pagination';
import { toUserMessage } from '../../shared/errorMessage';
import { useCrudList, useDebouncedValue } from '../../shared/useCrudList';
import { DataTable, Column } from '../../shared/ui/DataTable';
import { ErrorBanner, SuccessBanner } from '../../shared/ui/ErrorBanner';
import { IconButton } from '../../shared/ui/IconButton';
import { ModuleHeader } from '../../shared/ui/ModuleHeader';
import { Pagination } from '../../shared/ui/Pagination';
import { ActivoBadge } from '../../shared/ui/StatusBadge';
import { inputClass } from '../../shared/ui/Field';

const COLUMNS: Column<Jugador>[] = [
  {
    header: 'Jugador',
    cell: (j) => (
      <div className="flex items-center gap-3">
        <div className="h-8 w-8 rounded-full bg-cyan-500/15 border border-cyan-500/30 flex items-center justify-center font-bold text-cyan-300 text-xs">
          {j.nombre.charAt(0).toUpperCase()}
        </div>
        <div>
          <p className="font-semibold text-white">{`${j.nombre} ${j.apellido ?? ''}`.trim()}</p>
          <p className="text-[11px] text-slate-400">ID: {j.id}</p>
        </div>
      </div>
    ),
  },
  { header: 'Documento', cell: (j) => <span className="font-mono text-slate-300">{j.documento}</span> },
  { header: 'Nacimiento', cell: (j) => toDateInput(j.fechaNacimiento) || '-' },
  { header: 'Posicion', cell: (j) => j.posicion?.nombre ?? <span className="text-slate-500 italic">Sin posicion</span> },
  { header: 'Estado', cell: (j) => <ActivoBadge activo={j.activo ?? true} /> },
];

export const JugadoresListPage: React.FC = () => {
  const [search, setSearch] = useState('');
  const [documento, setDocumento] = useState('');
  const [estado, setEstado] = useState<'' | 'true' | 'false'>('');
  const filtros: JugadorFiltros = { nombre: useDebouncedValue(search).trim(), documento: useDebouncedValue(documento).trim(), activo: estado };
  const { rows, total, page, setPage, size, loading, error, setError, reload } = useCrudList((q) => jugadoresService.listar(filtros, q), JSON.stringify(filtros));
  const [selected, setSelected] = useState<Jugador | null>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [toEdit, setToEdit] = useState<Jugador | null>(null);
  const [toView, setToView] = useState<Jugador | null>(null);
  const [toDelete, setToDelete] = useState<Jugador | null>(null);
  const [deleting, setDeleting] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);

  useEffect(() => {
    if (rows.length > 0 && (!selected || !rows.some((r) => r.id === selected.id))) setSelected(rows[0]);
  }, [rows, selected]);

  const handleSubmit = async (dto: CreateJugadorDto): Promise<void> => {
    if (toEdit) {
      await jugadoresService.actualizar(toEdit.id, dto);
      setNotice('Jugador actualizado correctamente.');
    } else {
      await jugadoresService.crear(dto);
      setNotice('Jugador registrado correctamente.');
    }
    setModalOpen(false);
    setToEdit(null);
    reload();
  };

  const handleToggle = async (j: Jugador): Promise<void> => {
    try {
      await jugadoresService.cambiarEstado(j.id, !(j.activo ?? true));
      setNotice(`Jugador ${j.activo === false ? 'activado' : 'desactivado'} correctamente.`);
      reload();
    } catch (err) {
      setError(toUserMessage(err));
    }
  };

  const confirmDelete = async (): Promise<void> => {
    if (!toDelete) return;
    setDeleting(true);
    try {
      await jugadoresService.eliminar(toDelete.id);
      setNotice('Jugador eliminado correctamente.');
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
      <ModuleHeader icon={UserRound} title="Gestion de Jugadores" subtitle="Administra los jugadores registrados en la plataforma" count={total} countSingular="jugador" countPlural="jugadores" searchQuery={search} onSearchChange={setSearch} searchPlaceholder="Buscar por nombre..." actionLabel="Nuevo Jugador" onAction={() => { setToEdit(null); setModalOpen(true); }} />
      <div className="flex flex-wrap items-center gap-2.5 text-xs">
        <input type="text" value={documento} onChange={(e) => setDocumento(e.target.value)} placeholder="Filtrar por documento..." className={`${inputClass()} max-w-[220px]`} />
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
          <DataTable
            loading={loading} rows={rows} rowKey={(j) => j.id} selectedKey={selected?.id ?? null} onRowClick={setSelected} emptyIcon={UserRound} emptyTitle="No se encontraron jugadores" columns={COLUMNS}
            actions={(j) => (
              <>
                <IconButton title="Ver perfil deportivo" icon={Eye} onClick={() => setToView(j)} />
                <IconButton title="Editar jugador" icon={Edit2} onClick={() => { setToEdit(j); setModalOpen(true); }} />
                <IconButton title={j.activo === false ? 'Activar' : 'Desactivar'} icon={Power} onClick={() => void handleToggle(j)} />
                <IconButton title="Eliminar jugador" icon={Trash2} tone="danger" onClick={() => setToDelete(j)} />
              </>
            )}
          />
          <Pagination page={page} size={size} total={total} onPageChange={setPage} />
        </div>
        <div className="lg:col-span-4">
          <JugadorDetailPanel jugador={selected} onView={setToView} onEdit={(j) => { setToEdit(j); setModalOpen(true); }} onToggle={(j) => void handleToggle(j)} />
        </div>
      </div>
      {modalOpen && <JugadorFormModal jugadorToEdit={toEdit} onClose={() => { setModalOpen(false); setToEdit(null); }} onSubmit={handleSubmit} />}
      {toView && <JugadorPerfilModal jugador={toView} onClose={() => setToView(null)} />}
      <ConfirmDialog isOpen={Boolean(toDelete)} title="Eliminar jugador" message={`Se eliminara a "${toDelete?.nombre ?? ''}". Si pertenece a equipos o tiene anotaciones asociadas, el sistema no lo permitira.`} confirmLabel="Eliminar" isLoading={deleting} onConfirm={() => void confirmDelete()} onCancel={() => setToDelete(null)} />
    </div>
  );
};
