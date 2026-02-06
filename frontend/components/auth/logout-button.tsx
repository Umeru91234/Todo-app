'use client';

import { signOut } from '@/lib/auth-client';
import { Button } from '@/components/ui/button';
import { useRouter } from 'next/navigation';
import { toast } from '@/components/ui/toast';
import { useAuth } from '@/contexts/AuthContext';

export function LogoutButton() {
  const router = useRouter();
  const { updateAuthState } = useAuth();

  const handleLogout = async () => {
    try {
      await signOut();
      // Update auth state to reflect logout
      updateAuthState(null);
      toast.success('Successfully logged out!');
      // Use replace instead of push to prevent back navigation to dashboard
      router.replace('/');
    } catch (error) {
      console.error('Logout error:', error);
      toast.error('Error logging out. Please try again.');
    }
  };

  return (
    <Button onClick={handleLogout} variant="outline">
      Logout
    </Button>
  );
}