import { KindeSDK } from '@kinde-oss/react-native-sdk-0-7x';

// ✅ Create and export the client instance directly — not a Promise
const client = new KindeSDK(
  'https://debtmanagement.kinde.com', 
  'exp://192.168.1.15:8081', 
  'f616ff13b3e04c4c80fc289015e01d02', 
  'exp://192.168.1.15:8081'  
);

export default client;
