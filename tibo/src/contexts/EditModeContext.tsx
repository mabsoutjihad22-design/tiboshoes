import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';

type EditModeContextValue = {
  isEditMode: boolean;
  setEditMode: (v: boolean) => void;
};

const EditModeContext = createContext<EditModeContextValue | null>(null);

export function EditModeProvider({ children }: { children: React.ReactNode }) {
  const [isEditMode, setEditMode] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const editParam = params.get('edit');
    // Active si ?edit=1 et si une clé admin est présente (optionnel: vous pouvez la vérifier côté API).
    const hasAdminKey = !!localStorage.getItem('X-ADMIN-KEY');
    setEditMode(editParam === '1' && hasAdminKey);
  }, []);

  const value = useMemo(() => ({ isEditMode, setEditMode }), [isEditMode]);

  return <EditModeContext.Provider value={value}>{children}</EditModeContext.Provider>;
}

export function useEditMode() {
  const ctx = useContext(EditModeContext);
  if (!ctx) throw new Error('useEditMode must be used within EditModeProvider');
  return ctx;
}