import React, { useState } from 'react';
import { CreateDeporteDto, Deporte } from '../domain/deporteModels';
import { toUserMessage } from '../../shared/errorMessage';
import { Field, inputClass } from '../../shared/ui/Field';
import { FormModal } from '../../shared/ui/FormModal';

interface Props {
  deporteToEdit: Deporte | null;
  parentDeporte?: Deporte | null;
  deportesRaiz: Deporte[];
  onClose: () => void;
  onSubmit: (dto: CreateDeporteDto) => Promise<void>;
}

export const DeporteFormModal: React.FC<Props> = ({ deporteToEdit, parentDeporte, deportesRaiz, onClose, onSubmit }) => {
  const [nombre, setNombre] = useState(deporteToEdit?.nombre ?? '');
  const [descripcion, setDescripcion] = useState(deporteToEdit?.descripcion ?? '');
  const [deportePadreId, setDeportePadreId] = useState<string>(
    deporteToEdit?.deportePadreId ? String(deporteToEdit.deportePadreId) : parentDeporte ? String(parentDeporte.id) : ''
  );
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (): Promise<void> => {
    if (!nombre.trim()) {
      setError('El nombre del deporte es obligatorio.');
      return;
    }
    setLoading(true);
    setError(null);
    try {
      await onSubmit({
        nombre: nombre.trim(),
        descripcion: descripcion.trim() || undefined,
        deportePadreId: deportePadreId ? Number(deportePadreId) : undefined,
      });
    } catch (err) {
      setError(toUserMessage(err));
    } finally {
      setLoading(false);
    }
  };

  return (
    <FormModal
      title={deporteToEdit ? 'Editar Deporte' : parentDeporte ? `Nuevo Subdeporte de ${parentDeporte.nombre}` : 'Nuevo Deporte'}
      submitLabel={deporteToEdit ? 'Guardar cambios' : 'Registrar'}
      loading={loading}
      error={error}
      onClose={onClose}
      onSubmit={handleSubmit}
    >
      <Field label="Nombre del deporte *">
        <input type="text" value={nombre} onChange={(e) => setNombre(e.target.value)} maxLength={100} placeholder="Ej. Futbol de Salon" className={inputClass()} />
      </Field>
      <Field label="Descripcion">
        <textarea value={descripcion} onChange={(e) => setDescripcion(e.target.value)} rows={3} placeholder="Descripcion de la disciplina..." className={inputClass()} />
      </Field>
      {!deporteToEdit && (
        <Field label="Deporte padre (opcional, para subdeportes)">
          <select value={deportePadreId} onChange={(e) => setDeportePadreId(e.target.value)} className={inputClass()}>
            <option value="">Ninguno (disciplina principal)</option>
            {deportesRaiz.filter((d) => !d.deportePadreId).map((d) => (
              <option key={d.id} value={d.id}>{d.nombre}</option>
            ))}
          </select>
        </Field>
      )}
    </FormModal>
  );
};
