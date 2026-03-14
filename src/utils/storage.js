import AsyncStorage from '@react-native-async-storage/async-storage';

const GOALS_KEY = '@goals_data';

export const getGoals = async () => {
  try {
    const jsonValue = await AsyncStorage.getItem(GOALS_KEY);
    return jsonValue != null ? JSON.parse(jsonValue) : [];
  } catch (e) {
    console.error('Error reading goals', e);
    return [];
  }
};

export const saveGoals = async (goals) => {
  try {
    const jsonValue = JSON.stringify(goals);
    await AsyncStorage.setItem(GOALS_KEY, jsonValue);
  } catch (e) {
    console.error('Error saving goals', e);
  }
};

export const addGoal = async (goal) => {
  const currentGoals = await getGoals();
  const newGoals = [...currentGoals, { ...goal, id: Date.now().toString(), status: 'Pending' }];
  await saveGoals(newGoals);
  return newGoals;
};

export const updateGoal = async (updatedGoal) => {
  const currentGoals = await getGoals();
  const newGoals = currentGoals.map(goal => 
    goal.id === updatedGoal.id ? { ...goal, ...updatedGoal } : goal
  );
  await saveGoals(newGoals);
  return newGoals;
};

export const deleteGoal = async (id) => {
  const currentGoals = await getGoals();
  const newGoals = currentGoals.filter(goal => goal.id !== id);
  await saveGoals(newGoals);
  return newGoals;
};

export const toggleGoalStatus = async (id) => {
  const currentGoals = await getGoals();
  const newGoals = currentGoals.map(goal => 
    goal.id === id ? { ...goal, status: goal.status === 'Completed' ? 'Pending' : 'Completed' } : goal
  );
  await saveGoals(newGoals);
  return newGoals;
};
