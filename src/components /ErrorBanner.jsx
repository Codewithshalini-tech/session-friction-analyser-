import React from 'react';

function ErrorBanner({ message }) {
  return <div style={{ color: 'red', padding: '20px' }}>{message}</div>;
}

export default ErrorBanner;
