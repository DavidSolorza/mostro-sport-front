import React, { useState } from 'react';
import { CreateMetodoPagoDto, MetodoPago } from '../domain/metodoPagoModels';
import { toUserMessage } from '../../shared/errorMessage';
import { Field, inputClass } from '../../shared/ui/Field';
import { FormModal } from '../../shared/ui/FormModal';

interface Props {
  metodoToEdit: MetodoPago | null;
  onClose: () => void;
  onSubmit: (dto: CreateMetodoPagoDto) => Promise<void>;
}

export const MetodoPagoFormModal: React.FC<Props> = ({ metodoToEdit, onClose, onSubmit }) => {
  const [nombre, setNombre] = useState(metodoToEdit?.nombre ?? '');
  const [descripcion, setDescripcion] = useState(metodoToEdit?.descripcion ?? '');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (): Promise<void> => {
    if (!nombre.trim()) {
      setError('El nombre del metodo de pago es obligatorio.');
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
      title={metodoToEdit ? 'Editar Metodo de Pago' : 'Nuevo Metodo de Pago'}
      submitLabel={metodoToEdit ? 'Guardar cambios' : 'Registrar'}
      loading={loading}
      error={error}
      onClose={onClose}
      onSubmit={handleSubmit}
    >
      <Field label="Nombre *">
        <input type="text" value={nombre} onChange={(e) => setNombre(e.target.value)} maxLength={100} placeholder="Ej. Tarjeta Credito, PSE, Nequi" className={inputClass()} />
      </Field>
      <Field label="Descripcion">
        <textarea value={descripcion} onChange={(e) => setDescripcion(e.target.value)} rows={3} placeholder="Detalles del medio de pago..." className={inputClass()} />
      </Field>
    </FormModal>
  );
};
