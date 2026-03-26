import { createContext, useContext, useState, useEffect } from 'react';
import { getBranches } from '../services/branchService';

const STORAGE_KEY = 'selected_branch_id';

const BranchContext = createContext(null);

export function BranchProvider({ children }) {
  const [branches, setBranches] = useState([]);
  const [selectedBranch, setSelectedBranch] = useState(null);

  useEffect(() => {
    getBranches()
      .then((res) => {
        const data = Array.isArray(res?.data) ? res.data : [];
        if (data.length === 0) return;

        setBranches(data);

        // Restore persisted selection, or default to first branch
        const storedId = localStorage.getItem(STORAGE_KEY);
        const restored = storedId ? data.find((b) => b.id === storedId) : null;
        setSelectedBranch(restored ?? data[0]);
      })
      .catch(() => {
        // Endpoint unreachable — leave branches empty, no crash
      });
  }, []);

  const selectBranch = (branch) => {
    setSelectedBranch(branch);
    localStorage.setItem(STORAGE_KEY, branch.id);
  };

  return (
    <BranchContext.Provider value={{ branches, selectedBranch, selectBranch }}>
      {children}
    </BranchContext.Provider>
  );
}

export const useBranch = () => {
  const context = useContext(BranchContext);
  if (!context) {
    throw new Error('useBranch must be used within a BranchProvider');
  }
  return context;
};
