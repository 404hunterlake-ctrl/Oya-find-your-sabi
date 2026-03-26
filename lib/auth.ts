// Mock authentication API
export const mockUsers: Record<string, any> = {};

export const signupClient = async (data: { email: string; password: string; name: string }) => {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 1000));
  
  if (mockUsers[data.email]) {
    throw new Error('User already exists');
  }
  
  // Create user
  const userId = `client_${Math.random().toString(36).substr(2, 9)}`;
  mockUsers[data.email] = {
    id: userId,
    email: data.email,
    name: data.name,
    type: 'client',
  };
  
  // Return mock JWT token
  return `mock_jwt_token_client_${userId}`;
};

export const loginClient = async (data: { email: string; password: string }) => {
  await new Promise(resolve => setTimeout(resolve, 1000));
  
  const user = mockUsers[data.email];
  if (!user || user.type !== 'client') {
    throw new Error('Invalid credentials');
  }
  
  // In real app, we'd check password hash
  return `mock_jwt_token_client_${user.id}`;
};

export const signupSabi = async (data: { email: string; password: string; name: string; phone: string }) => {
  await new Promise(resolve => setTimeout(resolve, 1000));
  
  if (mockUsers[data.email]) {
    throw new Error('User already exists');
  }
  
  const userId = `sabi_${Math.random().toString(36).substr(2, 9)}`;
  mockUsers[data.email] = {
    id: userId,
    email: data.email,
    name: data.name,
    phone: data.phone,
    type: 'sabi',
  };
  
  return `mock_jwt_token_sabi_${userId}`;
};

export const loginSabi = async (data: { email: string; password: string }) => {
  await new Promise(resolve => setTimeout(resolve, 1000));
  
  const user = mockUsers[data.email];
  if (!user || user.type !== 'sabi') {
    throw new Error('Invalid credentials');
  }
  
  return `mock_jwt_token_sabi_${user.id}`;
};

// Mock auth helper
export const getCurrentUser = (token: string) => {
  if (!token) return null;
  
  // In real app, we'd verify token
  if (token.startsWith('mock_jwt_token_client_')) {
    const userId = token.replace('mock_jwt_token_client_', '');
    return Object.values(mockUsers).find(user => user.id === userId && user.type === 'client');
  }
  
  if (token.startsWith('mock_jwt_token_sabi_')) {
    const userId = token.replace('mock_jwt_token_sabi_', '');
    return Object.values(mockUsers).find(user => user.id === userId && user.type === 'sabi');
  }
  
  return null;
};

export const isAuthenticated = (token: string) => {
  return !!getCurrentUser(token);
};