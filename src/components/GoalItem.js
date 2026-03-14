import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { COLORS, SPACING, SIZES } from '../constants/theme';
import { CheckCircle2, Circle, Edit3, Trash2 } from 'lucide-react-native';

const GoalItem = ({ goal, onToggle, onEdit, onDelete }) => {
  const isCompleted = goal.status === 'Completed';

  return (
    <View style={[styles.container, isCompleted && styles.completedContainer]}>
      <TouchableOpacity 
        style={styles.content} 
        onPress={() => onToggle(goal.id)}
        activeOpacity={0.7}
      >
        <View style={styles.statusIcon}>
          {isCompleted ? (
            <CheckCircle2 size={24} color={COLORS.success} />
          ) : (
            <Circle size={24} color={COLORS.textSecondary} />
          )}
        </View>
        <View style={styles.textContainer}>
          <Text style={[styles.title, isCompleted && styles.completedText]}>
            {goal.title}
          </Text>
          <Text style={styles.description} numberOfLines={2}>
            {goal.description}
          </Text>
        </View>
      </TouchableOpacity>
      
      <View style={styles.actions}>
        <TouchableOpacity onPress={() => onEdit(goal)} style={styles.actionButton}>
          <Edit3 size={20} color={COLORS.primary} />
        </TouchableOpacity>
        <TouchableOpacity onPress={() => onDelete(goal.id)} style={[styles.actionButton, styles.deleteButton]}>
          <Trash2 size={20} color={COLORS.danger} />
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: COLORS.surface,
    borderRadius: SIZES.radius,
    padding: SPACING.md,
    marginBottom: SPACING.md,
    flexDirection: 'row',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 3,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  completedContainer: {
    opacity: 0.8,
    backgroundColor: '#f1f5f9',
  },
  content: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },
  statusIcon: {
    marginRight: SPACING.md,
  },
  textContainer: {
    flex: 1,
  },
  title: {
    fontSize: SIZES.fontMd,
    fontWeight: '700',
    color: COLORS.text,
    marginBottom: 4,
  },
  completedText: {
    textDecorationLine: 'line-through',
    color: COLORS.textSecondary,
  },
  description: {
    fontSize: SIZES.fontSm,
    color: COLORS.textSecondary,
  },
  actions: {
    flexDirection: 'row',
    marginLeft: SPACING.sm,
  },
  actionButton: {
    padding: SPACING.sm,
    marginLeft: SPACING.xs,
  },
});

export default GoalItem;
