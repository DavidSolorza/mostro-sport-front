import React, { useState, useEffect } from 'react';
import { Award, Plus, Trash2 } from 'lucide-react';
import { habilidadesService } from '../application/habilidadesService';
import { HabilidadJugador, AsignarHabilidadDto } from '../domain/habilidadModels';
import { stubsService } from '../../stubs/application/stubsService';
import { JugadorOption } from '../../stubs/domain/stubModels';
import { AsignarHabilidadModal } from './AsignarHabilidadModal';
import { HabilidadesCatalogoSection } from './HabilidadesCatalogoSection';
import { toUserMessage } from '../../shared/errorMessage';
import { ErrorBanner } from '../../shared/ui/ErrorBanner';
import { inputClass } from '../../shared/ui/Field';

export const HabilidadesJugadorPage: React.FC = () => {
  const [tab, setTab] = useState<'asignar' | 'catalogo'>('asignar');
  const [jugadores, setJugadores] = useState<JugadorOption[]>([]);
  const [selectedJugadorId, setSelectedJugadorId] = useState<number>(0);
  const [habilidades, setHabilidades] = useState<HabilidadJugador[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [showModal, setShowModal] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    stubsService.getJugadores().then((res) => {
      setJugadores(res);
      if (res.length > 0) setSelectedJugadorId(res[0].id_jugador);
    }).catch((err) => setError(toUserMessage(err)));
  }, []);

  const fetchHabilidades = async (jugadorId: number) => {
    if (!jugadorId) return;
    setLoading(true);
    setError(null);
    try {
      setHabilidades(await habilidadesService.getHabilidadesPorJugador(jugadorId));
    } catch (err) {
      setHabilidades([]);
      setError(toUserMessage(err));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { if (selectedJugadorId) void fetchHabilidades(selectedJugadorId); }, [selectedJugadorId]);

  const handleAsignar = async (dto: AsignarHabilidadDto) => {
    await habilidadesService.asignarHabilidad(dto);
    if (selectedJugadorId) await fetchHabilidades(selectedJugadorId);
  };

  const handleEliminar = async (habilidadId: number) => {
    if (!selectedJugadorId || !Number.isFinite(habilidadId) || habilidadId <= 0) return;
    try {
      await habilidadesService.eliminarHabilidad(selectedJugadorId, habilidadId);
      await fetchHabilidades(selectedJugadorId);
    } catch (err) {
      setError(toUserMessage(err));
    }
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 bg-slate-900/75 backdrop-blur-md p-5 rounded-2xl border border-slate-800/80 shadow-xl">
        <div className="flex items-center gap-3.5">
          <div className="p-2.5 rounded-xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-400"><Award className="w-6 h-6" /></div>
          <div>
            <h1 className="text-lg font-bold text-white">Gestion de Habilidades</h1>
            <p className="text-xs text-slate-400 mt-0.5">Catalogo de capacidades deportivas y asignacion por jugador</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button type="button" onClick={() => setTab('asignar')} className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition-colors ${tab === 'asignar' ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40' : 'text-slate-400 hover:text-white border border-slate-800'}`}>
            Asignar a Jugador
          </button>
          <button type="button" onClick={() => setTab('catalogo')} className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition-colors ${tab === 'catalogo' ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40' : 'text-slate-400 hover:text-white border border-slate-800'}`}>
            Catalogo de Habilidades
          </button>
        </div>
      </div>

      {tab === 'catalogo' ? <HabilidadesCatalogoSection /> : (
        <>
          <ErrorBanner message={error} onClose={() => setError(null)} />
          <div className="flex flex-wrap items-center justify-between gap-3 bg-slate-900/75 p-4 rounded-2xl border border-slate-800/80">
            <div className="flex items-center gap-3 flex-1 min-w-[240px]">
              <label className="text-xs font-semibold text-slate-300 shrink-0">Jugador:</label>
              <select value={selectedJugadorId} onChange={(e) => setSelectedJugadorId(Number(e.target.value))} className={`${inputClass()} max-w-md`}>
                {jugadores.map((j) => <option key={j.id_jugador} value={j.id_jugador}>{j.nombre} {j.apellido || ''} (ID: {j.id_jugador})</option>)}
              </select>
            </div>
            <button type="button" onClick={() => setShowModal(true)} className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-slate-950 text-xs font-bold shadow-lg shadow-cyan-500/20">
              <Plus className="w-4 h-4" /> Asignar Habilidad
            </button>
          </div>
          {loading ? (
            <div className="text-center py-12 text-slate-400 text-xs">Cargando habilidades...</div>
          ) : habilidades.length === 0 ? (
            <div className="text-center py-12 bg-slate-900/75 rounded-2xl border border-dashed border-slate-700 text-slate-400 text-xs">Este jugador no tiene habilidades asignadas actualmente.</div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
              {habilidades.map((hj) => (
                <div key={hj.id_habilidad} className="bg-slate-900/75 p-4 rounded-2xl border border-slate-800/80 flex items-center justify-between shadow-xl">
                  <div>
                    <span className="font-bold text-white text-xs block">{hj.habilidad?.nombre || `Habilidad #${hj.id_habilidad}`}</span>
                    <span className="text-[11px] text-slate-400">{hj.habilidad?.descripcion || 'Sin descripcion'}</span>
                  </div>
                  <button type="button" onClick={() => void handleEliminar(hj.id_habilidad)} className="text-rose-400 hover:text-rose-300 p-1.5"><Trash2 className="w-4 h-4" /></button>
                </div>
              ))}
            </div>
          )}
          <AsignarHabilidadModal isOpen={showModal} onClose={() => setShowModal(false)} onSubmit={handleAsignar} jugadorId={selectedJugadorId} asignadasIds={habilidades.map((h) => h.id_habilidad)} />
        </>
      )}
    </div>
  );
};
