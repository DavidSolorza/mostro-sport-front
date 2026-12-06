import React, { useState } from 'react';
import { CreatePelotaDto, Pelota } from '../domain/pelotaModels';
import { toUserMessage } from '../../shared/errorMessage';
import { Field, inputClass } from '../../shared/ui/Field';
import { FormModal } from '../../shared/ui/FormModal';

interface Props {
  pelotaToEdit: Pelota | null;
  onClose: () => void;
  onSubmit: (dto: CreatePelotaDto) => Promise<void>;
}

export const PelotaFormModal: React.FC<Props> = ({ pelotaToEdit, onClose, onSubmit }) => {
  const [referencia, setReferencia] = useState(pelotaToEdit?.referencia ?? '');
  const [marca, setMarca] = useState(pelotaToEdit?.marca ?? '');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (): Promise<void> => {
    if (!referencia.trim()) {
      setError('La referencia de la pelota es obligatoria.');
      return;
    }
    setLoading(true);
    setError(null);
    try {
      await onSubmit({ referencia: referencia.trim(), marca: marca.trim() || undefined });
    } catch (err) {
      setError(toUserMessage(err));
    } finally {
      setLoading(false);
    }
  };

  return (
    <FormModal
      title={pelotaToEdit ? 'Editar Pelota' : 'Nueva Pelota'}
      submitLabel={pelotaToEdit ? 'Guardar cambios' : 'Registrar'}
      loading={loading}
      error={error}
      onClose={onClose}
      onSubmit={handleSubmit}
    >
      <Field label="Referencia *">
        <input type="text" value={referencia} onChange={(e) => setReferencia(e.target.value)} placeholder="Ej. Al Rihla Pro" className={inputClass()} />
      </Field>
      <Field label="Marca">
        <input type="text" value={marca} onChange={(e) => setMarca(e.target.value)} placeholder="Ej. Adidas, Nike, Golty" className={inputClass()} />
      </Field>
    </FormModal>
  );
};
