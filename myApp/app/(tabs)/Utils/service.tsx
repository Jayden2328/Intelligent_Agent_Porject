import AsyncStorage from '@react-native-async-storage/async-storage';

// Define the functions with types
const storeData = async (key: string, value: string): Promise<void> => {
  try {
    await AsyncStorage.setItem(key, value);
  } catch (e) {
    console.error('Error saving data:', e);
  }
};

const getData = async (key: string): Promise<string | null> => {
  try {
    const value = await AsyncStorage.getItem(key);
    if (value !== null) {
      return value; // return stored value
    }
    return null;
  } catch (e) {
    console.error('Error reading value:', e);
    return null;
  }
};

// Export as an object
export default {
  storeData,
  getData,
};
