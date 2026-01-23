/**
 * FRONTEND IMPLEMENTATION EXAMPLE
 *
 * This file shows a complete example of how to implement Google login
 * in your Next.js frontend application.
 *
 * Copy the relevant parts to your actual frontend codebase.
 */
// ============================================
// 1. API Configuration (lib/api.ts)
// ============================================
import axios from 'axios';
const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';
// Create axios instance with default config
const api = axios.create({
    baseURL: API_URL,
    withCredentials: true, // Important for cookies
    headers: {
        'Content-Type': 'application/json',
    },
});
// Request interceptor: Add auth token to all requests
api.interceptors.request.use((config) => {
    // Get token from localStorage (or cookies if you prefer)
    const token = localStorage.getItem('auth_token');
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
}, (error) => {
    return Promise.reject(error);
});
// Response interceptor: Handle 401 errors (token expired)
api.interceptors.response.use((response) => response, (error) => {
    if (error.response?.status === 401) {
        // Token expired or invalid - clear storage and redirect
        localStorage.removeItem('auth_token');
        // Optionally redirect to login
        if (typeof window !== 'undefined') {
            window.location.href = '/login';
        }
    }
    return Promise.reject(error);
});
export default api;
// ============================================
// 2. Google Login Component (components/GoogleLogin.tsx)
// ============================================
import { GoogleLogin } from '@react-oauth/google';
import { useState } from 'react';
export default function GoogleLoginButton({ onSuccess, onError }) {
    const [isLoading, setIsLoading] = useState(false);
    const handleGoogleSuccess = async (credentialResponse) => {
        setIsLoading(true);
        try {
            // Extract the credential (JWT token) from Google's response
            const credential = credentialResponse.credential;
            if (!credential) {
                throw new Error('No credential received from Google');
            }
            console.log('Google credential received, sending to backend...');
            // Send credential to backend
            // IMPORTANT: Backend expects the key to be "token"
            const response = await api.post('/api/users/login-google', {
                token: credential, // ✅ This is the key name the backend expects
            });
            console.log('Backend response:', response.data);
            // Store the authentication token from backend response
            if (response.data.token) {
                localStorage.setItem('auth_token', response.data.token);
                console.log('Token stored successfully');
                // The token will be automatically added to future requests
                // via the Axios interceptor we set up
            }
            // Call success callback if provided
            if (onSuccess) {
                onSuccess(response.data.user);
            }
            // Optionally redirect or update app state
            // router.push('/dashboard');
        }
        catch (error) {
            console.error('Google login error:', error);
            // Log detailed error information
            if (error.response) {
                console.error('Response status:', error.response.status);
                console.error('Response data:', error.response.data);
                if (error.response.status === 400) {
                    console.error('Bad Request - Check if token is being sent correctly');
                }
            }
            // Call error callback if provided
            if (onError) {
                onError(error);
            }
        }
        finally {
            setIsLoading(false);
        }
    };
    const handleGoogleError = () => {
        console.error('Google Sign-In failed');
        if (onError) {
            onError(new Error('Google Sign-In failed'));
        }
    };
    return (<div>
      <GoogleLogin onSuccess={handleGoogleSuccess} onError={handleGoogleError} useOneTap // Optional: Enable Google One Tap
     theme="outline" // Optional: 'outline' | 'filled_blue' | 'filled_black'
     size="large" // Optional: 'large' | 'medium' | 'small'
     text="signin_with" // Optional: 'signin_with' | 'signup_with' | 'continue_with' | 'signin'
     shape="rectangular" // Optional: 'rectangular' | 'pill' | 'circle' | 'square'
     logo_alignment="left" // Optional: 'left' | 'center'
    />
      {isLoading && <p>Logging in...</p>}
    </div>);
}
// ============================================
// 3. App Setup (pages/_app.tsx or app/layout.tsx)
// ============================================
import { GoogleOAuthProvider } from '@react-oauth/google';
function MyApp({ Component, pageProps }) {
    const googleClientId = process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID;
    if (!googleClientId) {
        console.error('NEXT_PUBLIC_GOOGLE_CLIENT_ID is not set');
    }
    return (<GoogleOAuthProvider clientId={googleClientId || ''}>
      <Component {...pageProps}/>
    </GoogleOAuthProvider>);
}
export default MyApp;
// ============================================
// 4. Next.js Config (next.config.js)
// ============================================
/** @type {import('next').NextConfig} */
const nextConfig = {
    async headers() {
        return [
            {
                // Apply to all routes
                source: '/:path*',
                headers: [
                    {
                        key: 'Cross-Origin-Opener-Policy',
                        value: 'same-origin-allow-popups',
                    },
                ],
            },
        ];
    },
};
module.exports = nextConfig;
// ============================================
// 5. Usage Example (pages/login.tsx)
// ============================================
import GoogleLoginButton from '@/components/GoogleLogin';
import { useRouter } from 'next/router';
export default function LoginPage() {
    const router = useRouter();
    const handleLoginSuccess = (user) => {
        console.log('User logged in:', user);
        // Redirect to dashboard or update app state
        router.push('/dashboard');
    };
    const handleLoginError = (error) => {
        console.error('Login failed:', error);
        // Show error message to user
        alert('Login failed. Please try again.');
    };
    return (<div className="login-page">
      <h1>Login</h1>
      <GoogleLoginButton onSuccess={handleLoginSuccess} onError={handleLoginError}/>
    </div>);
}
// ============================================
// 7. Custom Hook for Auth (hooks/useAuth.ts) - Optional
// ============================================
import { useEffect } from 'react';
export function useAuth() {
    const [user, setUser] = useState(null);
    const [isLoading, setIsLoading] = useState(true);
    useEffect(() => {
        // Check if user is logged in on mount
        const token = localStorage.getItem('auth_token');
        if (token) {
            // Verify token is still valid by making a request
            api.get('/api/users/me') // Assuming you have a "me" endpoint
                .then((response) => {
                setUser(response.data.user);
            })
                .catch(() => {
                // Token invalid, clear it
                localStorage.removeItem('auth_token');
            })
                .finally(() => {
                setIsLoading(false);
            });
        }
        else {
            setIsLoading(false);
        }
    }, []);
    const logout = () => {
        localStorage.removeItem('auth_token');
        setUser(null);
        // Optionally call backend logout endpoint
        // api.post('/api/users/logout');
    };
    return { user, isLoading, logout };
}
