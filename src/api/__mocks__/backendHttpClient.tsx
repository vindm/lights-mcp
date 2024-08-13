import axios from 'axios';

// Mock the axios instance
jest.mock('axios');

const mockedAxios = axios as jest.Mocked<typeof axios>;

// Mock implementation of createBackendHttpClient
const createMockedBackendHttpClient = () => {
  const axiosInstance = mockedAxios.create() as jest.Mocked<ReturnType<typeof axios.create>>;

  return {
    get: jest.fn((path: string, opts?: any) =>
      axiosInstance.get(`/api${path}`, opts).then((response: any) => response.data)
    ),
    post: jest.fn((path: string, data: any, opts?: any) =>
      axiosInstance.post(`/api${path}`, data, opts).then((response: any) => response.data)
    ),
    put: jest.fn((path: string, data: any, opts?: any) =>
      axiosInstance.put(`/api${path}`, data, opts).then((response: any) => response.data)
    ),
    del: jest.fn((path: string, opts?: any) =>
      axiosInstance.delete(`/api${path}`, opts).then((response: any) => response.data)
    ),
    logout: jest.fn()
  };
};

export default createMockedBackendHttpClient;
