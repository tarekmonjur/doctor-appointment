export function handleFirebaseError(error) {
  const code =
    error?.code ||
    error?.error?.code ||
    error?.statusCode ||
    error?.error?.statusCode;

  let message = null;
  let errorMessage = null;
  if (code === 'auth/invalid-credential') {
    message = 'Invalid Credentials.';
    errorMessage = 'Please try again with valid credentials';
  } else if (code === 'auth/user-not-found') {
    message = 'User not found.';
    errorMessage = 'Please sign up with new account';
  } else if (code === 'auth/invalid-email') {
    message = 'Invalid email.';
    errorMessage = 'Please provide correct email.';
  } else if (code === 'auth/too-many-requests') {
    message = 'Too many requests.';
    errorMessage = 'Your account is suspended. Please reset your password.';
  } else if (code === 'auth/network-request-failed') {
    message = 'Network request failed.';
    errorMessage = 'Please check your internet connection.';
  } else if (code === 'auth/invalid-credential') {
    message = 'Invalid Credentials.';
    errorMessage = 'Please try again with valid credentials';
  } else if (code === 'auth/user-not-found') {
    message = 'User not found.';
    errorMessage = 'Please sign up with new account';
  } else if (code === 'auth/too-many-requests') {
    message = 'Too many requests.';
    errorMessage = 'Your account is suspended. Please reset your password.';
  } else if (code === 'auth/network-request-failed') {
    message = 'Network request failed.';
    errorMessage = 'Please check your internet connection.';
  }

  return { code, message, errorMessage };
}
