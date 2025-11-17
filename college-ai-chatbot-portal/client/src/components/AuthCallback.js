import React, { useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';

const AuthCallback = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { loginWithToken } = useAuth();

  useEffect(() => {
    const handleAuthCallback = async () => {
      const token = searchParams.get('token');
      const error = searchParams.get('error');

      if (error) {
        console.error('Auth error:', error);
        navigate('/login?error=auth_failed');
        return;
      }

      if (token) {
        try {
          // Get user info with the token
          const response = await api.get('/auth/me', {
            headers: {
              Authorization: `Bearer ${token}`
            }
          });

          loginWithToken(token, response.data.user);
          navigate('/chat');
        } catch (error) {
          console.error('Error fetching user:', error);
          navigate('/login?error=token_invalid');
        }
      } else {
        navigate('/login');
      }
    };

    handleAuthCallback();
  }, [searchParams, navigate, loginWithToken]);

  return (
    <div className="d-flex justify-content-center align-items-center vh-100">
      <div className="text-center">
        <div className="spinner-border text-primary mb-3" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
        <p>Completing authentication...</p>
      </div>
    </div>
  );
};

export default AuthCallback;