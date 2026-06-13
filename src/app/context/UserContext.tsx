import { createContext, useContext, useState, ReactNode } from 'react';

interface User {
  name: string;
  email: string;
  phone: string;
  community: string;
  isBusiness: boolean;
  businessName?: string;
}

interface UserContextType {
  user: User;
  setUser: (user: Partial<User>) => void;
}

const defaultUser: User = {
  name: '',
  email: '',
  phone: '',
  community: 'Midstream Estate',
  isBusiness: false,
  businessName: undefined
};

const UserContext = createContext<UserContextType>({
  user: defaultUser,
  setUser: () => {}
});

export function UserProvider({ children }: { children: ReactNode }) {
  const [user, setUserState] = useState<User>(defaultUser);

  const setUser = (updates: Partial<User>) => {
    setUserState(prev => ({ ...prev, ...updates }));
  };

  return (
    <UserContext.Provider value={{ user, setUser }}>
      {children}
    </UserContext.Provider>
  );
}

export function useUser() {
  return useContext(UserContext);
}
