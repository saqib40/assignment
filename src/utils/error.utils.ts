export const getReadableErrorMessage = (error: any): string => {
  if (!error) return 'An unknown error occurred.';
  
  const code = error.code || error.message || '';
  
  switch (code) {
    case 'auth/user-not-found':
    case 'auth/wrong-password':
    case 'auth/invalid-credential':
      return 'Invalid email or password. Please try again.';
    case 'auth/email-already-in-use':
      return 'An account with this email already exists.';
    case 'auth/invalid-email':
      return 'Please enter a valid email address.';
    case 'auth/weak-password':
      return 'Password should be at least 6 characters long.';
    case 'auth/user-disabled':
      return 'This user account has been disabled.';
    case 'auth/too-many-requests':
      return 'Too many unsuccessful attempts. Please try again later.';
    case 'auth/network-request-failed':
      return 'Network connection error. Check your internet connection.';
    case 'permission-denied':
      return 'You do not have permission to access or modify this task.';
    case 'unavailable':
      return 'Firestore service is currently unavailable. Using offline mode.';
    default:
      if (typeof error === 'string') return error;
      if (error.message) return error.message;
      return 'An unexpected error occurred. Please try again.';
  }
};
