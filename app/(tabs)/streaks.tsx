import { View, Text, FlatList, StyleSheet } from 'react-native'
import React, { useEffect, useState } from 'react'
import { Habit, HabitCompletion } from '@/types/database.type';
import { useAuth } from '@/hooks/auth-context';
import { supabase } from '@/lib/supabase';
import { theme } from '@/utils/theme';
import { ActivityIndicator, Card } from 'react-native-paper';
import { ScrollView } from 'react-native-gesture-handler';

const StreaksScreen = () => {
  const [habits, setHabits] = useState<Habit[]>([]);
  const [completedHabits, setCompletedHabits] = useState<HabitCompletion[]>([]);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();

  const fetchHabits = async () => {
    setLoading(true);
    try {
      const { data, error } = await supabase
        .from("habits")
        .select("*")
        .eq("user_id", user?.id);

      if (error) {
        console.error("Error fetching habits:", error.message);
        return;
      }

      setHabits(data || []);
    } catch (error) {
      console.error("Unexpected error fetching habits:", error);
    } finally {
      setLoading(false);
    }
  };

  const fetchHabitCompletion = async () => {
    setLoading(true);
    try {
      const { data, error } = await supabase
        .from("habit_completion")
        .select("*")
        .eq("user_id", user?.id)

      if (error) {
        console.error("Error fetching completed habits:", error.message);
        return;
      }
      setCompletedHabits(data);
    } catch (error) {
      console.error("Unexpected error fetching completed habits:", error);
    } finally {
      setLoading(false);
    }
  };

  const getStreakData = (
    habitId: number
  ): { streak: number; bestStreak: number; total: number } => {
    const normalizeDate = (d: Date) =>
      new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime();

    const completions = completedHabits
      .filter((c) => c.habit_id === habitId)
      .map((c) => normalizeDate(new Date(c.last_completed)))
      .sort((a, b) => a - b);

    const uniqueDates = [...new Set(completions)];

    if (uniqueDates.length === 0) {
      return { streak: 0, bestStreak: 0, total: 0 };
    }

    let currentStreak = 1;
    let bestStreak = 1;
    let total = uniqueDates.length;

    for (let i = 1; i < uniqueDates.length; i++) {
      const diffDays = (uniqueDates[i] - uniqueDates[i - 1]) / (1000 * 60 * 60 * 24);

      if (diffDays === 1) {
        currentStreak++;
      } else {
        bestStreak = Math.max(bestStreak, currentStreak);
        currentStreak = 1;
      }
    }

    bestStreak = Math.max(bestStreak, currentStreak);

    return { streak: currentStreak, bestStreak, total };
  };

  const habitStreaks = habits.map(habit => {
    const { streak, bestStreak, total } = getStreakData(habit.id);
    return {
      habit,
      streak,
      bestStreak,
      total
    };
  });

  const rankedHabits = habitStreaks.sort((a, b) => b.bestStreak - a.bestStreak);
  console.log("Ranked Habits with Streaks:", rankedHabits);

  React.useEffect(() => {
    if (user) {
      fetchHabits();
      fetchHabitCompletion();
    }
  }, [user]);

  useEffect(() => {
    const channel = supabase
      .channel("habits-changes")
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "habits" },
        () => {
          fetchHabits();
          fetchHabitCompletion();
        }
      )
      .subscribe((status) => {
        console.log("Realtime streaks status:", status); // ✅ works here
      });

    return () => {
      const removed = supabase.removeChannel(channel);
      console.log("Channel removed:", removed);
    };
  }, []);

  const badgeStyle = [styles.badge1, styles.badge2, styles.badge3];

  return (
    <View style={styles.container}>
      {habits.length === 0 && !loading ? (
        <View style={styles.emptyState}>
          <Text style={styles.emptyEmoji}>🌱</Text>
          <Text style={styles.emptyTitle}>No habits yet</Text>
          <Text style={styles.emptySubtitle}>
            Start by adding your first habit to track progress.
          </Text>
        </View>
      ) : loading ?
        (
          <View style={styles.loaderWrapper}>
            <ActivityIndicator size="large" color={theme.colors.primary} />
            <Text style={styles.loaderText}>Loading habits...</Text>
          </View>
        )
        : (
          <ScrollView showsVerticalScrollIndicator={false}>
            {rankedHabits.length > 0 && (
              <View style={styles.rankingContainer}>
                <Text style={styles.rankingTitle}>🏅 Top Streaks</Text>
                <View>
                  {rankedHabits.slice(0, 3).map((item, index) => (
                    <View key={index} style={styles.rankingRow}>
                      <View style={[styles.rankingBadge, badgeStyle[index]]}>
                        <Text style={styles.rankingBadgeText}>{index + 1}</Text>
                      </View>
                      <Text style={styles.rankingHabitTitle}>{item.habit.title}</Text>
                      <Text style={styles.rankingStreak}>{item.bestStreak}</Text>
                    </View>
                  ))}
                </View>
              </View>
            )}
            <View style={{ padding: theme.spacing.md, paddingBottom: 80 }}>
              {rankedHabits.map(({ habit, bestStreak, streak, total }, index) => (
                <Card key={habit.id} style={[styles.card, index === 0 && styles.firstCard]}>
                  <Card.Content>
                    <Text style={styles.title}>{habit.title}</Text>
                    <Text style={styles.description}>{habit.description}</Text>

                    <View style={styles.statsRow}>
                      <View style={[styles.stat, { backgroundColor: "#F0FDF4" }]}>
                        <Text style={[styles.statValue, { color: theme.colors.success }]}>
                          🔥 {streak}
                        </Text>
                        <Text style={styles.statLabel}>Current</Text>
                      </View>

                      <View style={[styles.stat, { backgroundColor: "#EFF6FF" }]}>
                        <Text style={[styles.statValue, { color: theme.colors.secondary }]}>
                          🏆 {bestStreak}
                        </Text>
                        <Text style={styles.statLabel}>Best</Text>
                      </View>

                      <View style={[styles.stat, { backgroundColor: "rgba(251,191,36,0.1)" }]}>
                        <Text style={[styles.statValue, { color: theme.colors.accent }]}>
                          ✅ {total}
                        </Text>
                        <Text style={styles.statLabel}>Completed</Text>
                      </View>
                    </View>
                  </Card.Content>
                </Card>
              ))}
            </View>
          </ScrollView>
        )}
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: theme.spacing.md,
  },
  emptyEmoji: {
    fontSize: 64,
    marginBottom: theme.spacing.md,
  },
  emptyTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: theme.spacing.sm,
    color: theme.colors.text,
  },
  emptySubtitle: {
    fontSize: 16,
    textAlign: 'center',
    color: theme.colors.secondary,
  },
  loaderWrapper: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingBottom: 60,
  },
  loaderText: {
    marginTop: theme.spacing.sm,
    fontSize: 16,
    color: theme.colors.secondary,
  },
  card: {
    backgroundColor: theme.colors.card,
    borderRadius: theme.radius.lg,
    // padding: theme.spacing.sm,
    marginBottom: theme.spacing.md,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 6,
    elevation: 3,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  firstCard: {
    borderWidth: 2,
    borderColor: theme.colors.secondary,
  },
  title: {
    fontSize: theme.fontSize.lg,
    fontWeight: "600",
    color: theme.colors.text,
    marginBottom: theme.spacing.xs,
  },
  description: {
    fontSize: theme.fontSize.sm,
    color: theme.colors.textMuted,
    marginBottom: theme.spacing.sm,
  },
  statsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: theme.spacing.sm,
    gap: theme.spacing.md,
  },
  stat: {
    alignItems: "center",
    flex: 1,
    padding: theme.spacing.xs,
    borderRadius: theme.radius.md,
  },
  statValue: {
    fontSize: theme.fontSize.md,
    color: theme.colors.text,
    fontWeight: "600",
  },
  statLabel: {
    color: theme.colors.textMuted,
    fontSize: theme.fontSize.xs,
  },
  rankingContainer: {
    backgroundColor: theme.colors.card,
    borderRadius: theme.radius.lg,
    padding: theme.spacing.md,
    margin: theme.spacing.md,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 6,
    elevation: 2,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  rankingTitle: {
    fontSize: theme.fontSize.lg,
    fontWeight: "700",
    color: theme.colors.secondary,
    marginBottom: theme.spacing.md,
  },
  rankingRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: theme.spacing.sm,
    borderBottomWidth: 1,
    borderColor: theme.colors.border,
    paddingBottom: theme.spacing.sm,
  },
  rankingBadge: {
    fontSize: theme.fontSize.md,
    fontWeight: "600",
    width: 28,
    height: 28,
    borderRadius: 14,
    justifyContent: "center",
    alignItems: "center",
    textAlign: "center",
    marginRight: theme.spacing.sm,
  },
  rankingBadgeText: {
    color: "#fff",
    fontWeight: "600",
  },
  badge1: { backgroundColor: "#FFD700" },
  badge2: { backgroundColor: "#C0C0C0" },
  badge3: { backgroundColor: "#CD7F32" },
  rankingHabitTitle: {
    flex: 1,
    fontSize: theme.fontSize.md,
    color: theme.colors.text,
  },
  rankingStreak: {
    fontSize: theme.fontSize.md,
    fontWeight: "600",
    color: theme.colors.secondary,
  },
});

export default StreaksScreen;