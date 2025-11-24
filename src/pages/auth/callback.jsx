import { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import { supabase } from '../../lib/supabase';

export default function AuthCallback() {
  const router = useRouter();
  const [error, setError] = useState(null);
  const [message, setMessage] = useState('Setting up your account...');

  useEffect(() => {
    const handleAuth = async () => {
      const { data, error } = await supabase.auth.getSession();
      
      if (error) {
        setError(error.message);
        return;
      }

      if (data.session) {
        // User is already logged in
        router.push('/');
        return;
      }

      // Check for password recovery or email confirmation
      const { search } = window.location;
      const params = new URLSearchParams(search);
      const type = params.get('type');
      const token = params.get('token');

      if (type === 'recovery' && token) {
        // Show password reset form
        setMessage('Please set a new password');
        return;
      }

      // If no specific auth action, redirect to home
      router.push('/');
    };

    handleAuth();
  }, [router]);

  const handlePasswordReset = async (e) => {
    e.preventDefault();
    const password = e.target.password.value;
    const { error } = await supabase.auth.updateUser({ password });
    
    if (error) {
      setError(error.message);
    } else {
      setMessage('Password updated successfully! Redirecting...');
      setTimeout(() => router.push('/'), 2000);
    }
  };

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <div className="bg-white p-8 rounded-lg shadow-md max-w-md w-full">
          <h1 className="text-2xl font-bold mb-4">Error</h1>
          <p className="text-red-500">{error}</p>
          <button
            onClick={() => router.push('/')}
            className="mt-4 px-4 py-2 bg-picto-primary text-white rounded hover:bg-picto-primary-dark transition"
          >
            Return Home
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="bg-white p-8 rounded-lg shadow-md max-w-md w-full">
        <h1 className="text-2xl font-bold mb-4">Account Setup</h1>
        <p className="mb-6">{message}</p>
        
        {message === 'Please set a new password' && (
          <form onSubmit={handlePasswordReset} className="space-y-4">
            <div>
              <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1">
                New Password
              </label>
              <input
                id="password"
                name="password"
                type="password"
                required
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-picto-primary focus:border-transparent"
                placeholder="Enter your new password"
              />
            </div>
            <button
              type="submit"
              className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-picto-primary hover:bg-picto-primary-dark focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-picto-primary"
            >
              Set New Password
            </button>
          </form>
        )}
      </div>
    </div>
  );
}