import { createContext, type ReactNode, useContext, useState } from 'react';

const demoProfile = {
  name: 'Toufali Younes',
  email: 'younes.toufali@gmail.com',
};

type Profile = typeof demoProfile;
const ProfileContext = createContext<{
  profile: Profile;
  updateProfile: (changes: Partial<Profile>) => void;
  resetProfile: () => void;
} | null>(null);

export function ProfileProvider({ children }: { children: ReactNode }) {
  const [profile, setProfile] = useState(demoProfile);

  return (
    <ProfileContext.Provider value={{
      profile,
      updateProfile: (changes) => setProfile((current) => ({ ...current, ...changes })),
      resetProfile: () => setProfile(demoProfile),
    }}>
      {children}
    </ProfileContext.Provider>
  );
}

export function useProfile() {
  const context = useContext(ProfileContext);
  if (!context) throw new Error('ProfileProvider is missing.');
  return context;
}
