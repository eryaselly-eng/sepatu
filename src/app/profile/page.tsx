'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useUser, useFirestore, useDoc, useMemoFirebase } from '@/firebase';
import { doc } from 'firebase/firestore';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import type { User as UserProfile } from '@/lib/types';

function ProfilePageContent() {
  const { user, isUserLoading } = useUser();
  const firestore = useFirestore();
  const router = useRouter();

  useEffect(() => {
    // If auth is done loading and there's no user, redirect to login
    if (!isUserLoading && !user) {
      router.push('/login');
    }
  }, [user, isUserLoading, router]);

  // Memoize the document reference
  const userDocRef = useMemoFirebase(() => {
    if (!firestore || !user?.uid) return null;
    return doc(firestore, 'users', user.uid);
  }, [firestore, user?.uid]);

  const { data: userProfile, isLoading: isProfileLoading } = useDoc<UserProfile>(userDocRef);
  
  const getInitials = (firstName?: string, lastName?: string) => {
    if (!firstName || !lastName) return '..';
    return `${firstName.charAt(0)}${lastName.charAt(0)}`.toUpperCase();
  };

  // While checking auth state
  if (isUserLoading) {
    return (
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <Card className="max-w-2xl mx-auto">
          <CardHeader>
            <Skeleton className="h-8 w-48" />
            <Skeleton className="h-4 w-64" />
          </CardHeader>
          <CardContent className="space-y-4">
            <Skeleton className="h-6 w-1/2" />
            <Skeleton className="h-6 w-2/3" />
            <Skeleton className="h-6 w-1/2" />
          </CardContent>
        </Card>
      </div>
    );
  }

  // If user is logged out (or auth check finished with no user), this will be null
  // The useEffect above will handle the redirect
  if (!user) {
    return null;
  }

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <Card className="max-w-2xl mx-auto">
        <CardHeader>
          <div className="flex items-center gap-4">
            <Avatar className="h-16 w-16 text-xl">
              <AvatarFallback>
                {isProfileLoading ? '...' : getInitials(userProfile?.firstName, userProfile?.lastName)}
              </AvatarFallback>
            </Avatar>
            <div>
              <CardTitle className="font-headline text-3xl">
                {isProfileLoading ? <Skeleton className="h-8 w-40" /> : `${userProfile?.firstName} ${userProfile?.lastName}`}
              </CardTitle>
              <CardDescription>
                {isProfileLoading ? <Skeleton className="h-4 w-56 mt-1" /> : userProfile?.email}
              </CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-6 text-sm">
          <h3 className="font-semibold text-lg border-b pb-2">Profile Information</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
             <div>
                <p className="font-medium text-muted-foreground">Address</p>
                 {isProfileLoading ? <Skeleton className="h-5 w-3/4 mt-1" /> : <p>{userProfile?.address || 'Not provided'}</p>}
            </div>
            <div>
                <p className="font-medium text-muted-foreground">Phone Number</p>
                {isProfileLoading ? <Skeleton className="h-5 w-1/2 mt-1" /> : <p>{userProfile?.phone || 'Not provided'}</p>}
            </div>
          </div>
           {/* We can add order history here in the future */}
        </CardContent>
      </Card>
    </div>
  );
}

// Wrap the component to be a client component at the root level
export default function ProfilePage() {
  return <ProfilePageContent />;
}
