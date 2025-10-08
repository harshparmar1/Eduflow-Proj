import { useLoadUserQuery } from '@/redux/features/api/apiSlice';
// import { useRouter } from 'next/navigation';
import Link from  "next/link";
// import { useEffect } from 'react';

export const useAuth = () => {
  const { data: userData, isLoading, isError } = useLoadUserQuery();
  // const router = useRouter();

  // useEffect(() => {
  //   if (isError) {
  //     router.push('/login');
  //   }
  // }, [isError, router]);

  if (isError) {
    return (
      <div>
        <p>Authentication failed. Please log in.</p>
        <Link href="/login" prefetch={true}>Go to Login</Link>
      </div>
    );
  }

  return {
    user: userData?.user,
    isLoading,
  };
}; 