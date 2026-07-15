import React, { useState } from 'react';
import { useEditMode } from '../../contexts/EditModeContext';
import { updateProduct } from '../../lib/adminApi';

type EditableBoxProps = {
  label: string;
  productSlug: string;
  path: string; // ex: "title", "price"
  type?: 'text' | 'number';
  value: string | number;
  onSaved?: (newValue: string | number) => void;
  children: React.ReactNode;
};

export function EditableBox({
  label,
  productSlug,
  path,
  type = 'text',
  value,
  onSaved,
  children,
}: EditableBoxProps) {
  const { isEditMode } = useEditMode();
  const [open, setOpen] = useState(false);
  const [draftValue, setDraftValue] = useState<string>(String(value));
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSave = async () => {
    setSaving(true);
    setError(null);
    try {
      const payload: Record<string, unknown> = { slug: productSlug };
      payload[path] = type === 'number' ? Number(draftValue) : draftValue;
      await updateProduct(payload as any);
      onSaved?.(payload[path] as any);
      setOpen(false);
    } catch (e: any) {
      setError(e.message || 'Erreur de sauvegarde');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div
      style={{
        position: 'relative',
        outline: isEditMode ? '2px dashed red' : 'none',
        borderRadius: 6,
        padding: isEditMode ? 4 : 0,
      }}
    >
      {isEditMode && (
        <button
          type="button"
          onClick={() => setOpen(true)}
          title={`Modifier: ${label}`}
          style={{
            position: 'absolute',
            top: 6,
            right: 6,
            background: '#fff',
            border: '1px solid #d33',
            color: '#d33',
            borderRadius: 20,
            fontSize: 12,
            padding: '4px 8px',
            display: 'flex',
            gap: 6,
            alignItems: 'center',
            cursor: 'pointer',
            boxShadow: '0 1px 4px rgba(0,0,0,0.08)',
          }}
        >
          ✎ Modifier
        </button>
      )}
      {children}

      {open && isEditMode && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(0,0,0,0.35)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 9999,
          }}
        >
          <div
            style={{
              width: 'min(520px, 90vw)',
              background: '#fff',
              borderRadius: 10,
              padding: 16,
              boxShadow: '0 6px 24px rgba(0,0,0,0.2)',
            }}
          >
            <h3 style={{ marginBottom: 12 }}>{label}</h3>

            <input
              type={type === 'number' ? 'number' : 'text'}
              value={draftValue}
              onChange={(e) => setDraftValue(e.target.value)}
              style={{
                width: '100%',
                border: '1px solid #ddd',
                borderRadius: 6,
                padding: '8px 10px',
                marginBottom: 10,
              }}
            />

            {error && (
              <div style={{ color: '#b00020', marginBottom: 10 }}>
                {error}
              </div>
            )}

            <div style={{ display: 'flex', gap: 8, justifyContent: 'flex-end' }}>
              <button
                type="button"
                onClick={() => setOpen(false)}
                style={{
                  background: '#f5f5f5',
                  border: '1px solid #ddd',
                  borderRadius: 6,
                  padding: '8px 12px',
                  cursor: 'pointer',
                }}
              >
                Annuler
              </button>
              <button
                type="button"
                onClick={handleSave}
                disabled={saving}
                style={{
                  background: '#0f9d58',
                  border: '1px solid #0f9d58',
                  color: '#fff',
                  borderRadius: 6,
                  padding: '8px 12px',
                  cursor: 'pointer',
                  opacity: saving ? 0.7 : 1,
                }}
              >
                {saving ? 'Enregistrement...' : 'Enregistrer'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}