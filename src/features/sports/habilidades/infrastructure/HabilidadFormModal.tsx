import React, { useState } from 'react';
import { CreateHabilidadDto, HabilidadCatalogo } from '../domain/habilidadModels';
import { toUserMessage } from '../../shared/errorMessage';
import { Field, inputClass } from '../../shared/ui/Field';
import { FormModal } from '../../shared/ui/FormModal';

interface Props {
  habilidadToEdit: HabilidadCatalogo | null;
  onClose: () => void;
  onSubmit: (dto: CreateHabilidadDto) => Promise<void>;
}

export const HabilidadFormModal: React.FC<Props> = ({ habilidadToEdit, onClose, onSubmit }) => {
  const [nombre, setNombre] = useState(habilidadToEdit?.nombre ?? '');
  const [descripcion, setDescripcion] = useState(habilidadToEdit?.descripcion ?? '');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (): Promise<void> => {
    if (!nombre.trim()) {
      setError('El nombre de la habilidad es obligatorio.');
      return;
    }
    setLoading(true);
    setError(null);
    try {
      await onSubmit({ nombre: nombre.trim(), descripcion: descripcion.trim() || undefined });
    } catch (err) {
      setError(toUserMessage(err));
    } finally {
      setLoading(false);
    }
  };

  return (
    <FormModal
      title={habilidadToEdit ? 'Editar Habilidad' : 'Nueva Habilidad'}
      submitLabel={habilidadToEdit ? 'Guardar cambios' : 'Registrar'}
      loading={loading}
      error={error}
      onClose={onClose}
      onSubmit={handleSubmit}
    >
      <Field label="Nombre *">
        <input type="text" value={nombre} onChange={(e) => setNombre(e.target.value)} maxLength={100} placeholder="Ej. Velocidad, Definicion" className={inputClass()} />
      </Field>
      <Field label="Descripcion">
        <textarea value={descripcion} onChange={(e) => setDescripcion(e.target.value)} rows={3} placeholder="Describe esta capacidad deportiva..." className={inputClass()} />
      </Field>
    </FormModal>
  );
};
