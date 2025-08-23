import { useAuth } from "@/hooks/auth-context";
import { supabase } from "@/lib/supabase";
import { Habit } from "@/types/database.type";
import { useEffect, useRef, useState } from "react";
import { Animated, FlatList, StyleSheet, View } from "react-native";
import { Card, Text } from "react-native-paper";
import { theme } from "@/utils/theme";
import { Swipeable } from "react-native-gesture-handler";
import { MaterialCommunityIcons } from "@expo/vector-icons";

export default function Index() {
  const [habits, setHabits] = useState<Habit[]>([]);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();

  const swipeableRef = useRef<{ [key: string]: Swipeable | null }>({});

  const fetchHabits = async (options?: { silent?: boolean }) => {
    if (!options?.silent) setLoading(true);
    try {
      const { data, error } = await supabase
        .from("habits")
        .select("*")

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

  const handleDeleteHabit = async (habitId: number) => {
    try {
      const { error } = await supabase.from("habits").delete().eq("id", habitId);
      if (error) {
        console.error("Error deleting habit:", error);
      }
    } catch (error) {
      console.error("Error deleting habit:", error);
    }
  };

  const completeHabit = async (habitId: number, streak_count: number) => {
    if (!user) return;
    try {
      const currentDate = new Date().toISOString();
      const { error } = await supabase
        .from("habit_completion")
        .insert({ habit_id: habitId, user_id: user?.id, last_completed: currentDate });
      if (error) {
        console.error("Error completing habit:", error);
      } else {
        const { error } = await supabase
          .from("habits")
          .update({
            last_completed: currentDate,
            streak_count: streak_count
          })
          .eq("id", habitId)
          .eq("user_id", user.id)
        console.log("Error updating habit streak:", error);
      }
    } catch (error) {
      console.error("Error completing habit:", error);
    }
  };

  // Check if habit was completed today
  const isCompletedToday = (lastCompleted: string | null) => {
    if (!lastCompleted) return false;
    const today = new Date();
    const completedDate = new Date(lastCompleted);

    return (
      today.getFullYear() === completedDate.getFullYear() &&
      today.getMonth() === completedDate.getMonth() &&
      today.getDate() === completedDate.getDate()
    );
  };

  useEffect(() => {
    if (user) {
      fetchHabits();
    }
  }, [user]);

  useEffect(() => {
    const channel = supabase
      .channel("habits-changes")
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "habits" },
        () => {
          console.log("New habit added");
          fetchHabits({ silent: true });
        }
      )
      .subscribe((status) => {
        console.log("Realtime status:", status); // ✅ works here
      });

    return () => {
      const removed = supabase.removeChannel(channel);
      console.log("Channel removed:", removed);
    };
  }, []);

  const renderLeftActions = (isCompleted: boolean) => (
    <View style={styles.leftActionStyle}>
      <MaterialCommunityIcons
        name="trash-can-outline"
        size={32}
        color={"#fff"}
      />
    </View>
  )

  const renderRightActions = (isCompleted: boolean) => {
    if (isCompleted) {
      return (
        <View style={[styles.rightActionStyle, { backgroundColor: '#6B7280' }]}>
          <MaterialCommunityIcons
            name="check-circle"
            size={32}
            color={"#fff"}
          />
        </View>
      );
    }

    return (
      <View style={styles.rightActionStyle}>
        <MaterialCommunityIcons
          name="check-circle-outline"
          size={32}
          color={"#fff"}
        />
      </View>
    );
  }

  const capitalize = (str: string) =>
    str.charAt(0).toUpperCase() + str.slice(1);

  const renderHabit = ({ item }: { item: Habit }) => {
    const completed = isCompletedToday(item.last_completed);

    return (
      <Swipeable
        ref={(ref) => { swipeableRef.current[item.id] = ref; }}
        key={item.id}
        overshootLeft={false}
        overshootRight={false}
        // enabled={!completed}
        renderLeftActions={() => renderLeftActions(completed)}
        renderRightActions={() => completed ? null : renderRightActions(completed)}
        onSwipeableOpen={(direction) => {
          if (direction === "left") {
            setHabits((prev) => prev.filter((habit) => habit.id !== item.id));
            handleDeleteHabit(item.id);
          } else if (direction === "right") {
            completeHabit(item.id, item.streak_count + 1);
          }
          swipeableRef.current[item.id]?.close();
        }}
      >
        <Card style={[
          styles.card,
          completed && styles.completedCard
        ]}>
          <View style={styles.content}>
            <View style={styles.titleRow}>
              <Text style={[
                styles.title,
                completed && styles.completedText
              ]}>
                {item.title}
              </Text>
              {completed && (
                <MaterialCommunityIcons
                  name="check-circle"
                  size={24}
                  color={theme.colors.success}
                />
              )}
            </View>

            <Text style={[
              styles.subtitle,
              completed && styles.completedText
            ]}>
              {item.description}
            </Text>

            <View style={styles.tagsRow}>
              <View style={[
                styles.tag,
                { backgroundColor: completed ? "rgba(255, 255, 255, 0.50)" : "#DCFCE7" }
              ]}>
                <Text style={[
                  styles.tagText,
                  {
                    color: completed ? "#6B7280" : theme.colors.success
                  }
                ]}>
                  🔥 {item.streak_count} days streak
                </Text>
              </View>
              <View style={[
                styles.tag,
                { backgroundColor: completed ? "#F3F4F6" : "#E0F2FE" }
              ]}>
                <Text style={[
                  styles.tagText,
                  {
                    color: completed ? "#6B7280" : theme.colors.secondary
                  }
                ]}>
                  📅 {capitalize(item.frequency)}
                </Text>
              </View>
            </View>
          </View>
        </Card>
      </Swipeable>
    );
  };

  const Skeleton = ({ width, height, style }: { width: number | string, height: number, style?: any }) => (
    <Animated.View
      style={[
        {
          width,
          height,
          backgroundColor: "#E5E7EB", // Tailwind gray-200 like
          borderRadius: 6,
          overflow: "hidden",
        },
        style,
      ]}
    />
  );

  const renderHabitSkeleton = () => (
    <Card style={styles.card}>
      <View style={styles.content}>
        <Skeleton width="60%" height={20} style={{ marginBottom: 8 }} />
        <Skeleton width="80%" height={14} style={{ marginBottom: 12 }} />
        <View style={styles.tagsRow}>
          <Skeleton width={100} height={22} style={{ marginRight: 8, borderRadius: 20 }} />
          <Skeleton width={80} height={22} style={{ borderRadius: 20 }} />
        </View>
      </View>
    </Card>
  );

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
          <FlatList
            data={Array.from({ length: 4 }, (_, i) => i)}
            keyExtractor={(item) => item.toString()}
            renderItem={renderHabitSkeleton}
            contentContainerStyle={{ padding: theme.spacing.md, paddingBottom: 80 }}
            showsVerticalScrollIndicator={false}
          />
        )
        : (
          <FlatList
            data={habits}
            keyExtractor={(item) => item.id.toString()}
            renderItem={renderHabit}
            contentContainerStyle={{ padding: theme.spacing.md, paddingBottom: 80 }}
            showsVerticalScrollIndicator={false}
          />
        )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  card: {
    backgroundColor: theme.colors.card,
    marginBottom: theme.spacing.md,
    borderRadius: theme.radius.lg,
    padding: theme.spacing.md,
    borderWidth: 1,
    borderColor: theme.colors.border,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.02,
    shadowRadius: 6,
    elevation: 2,
  },
  content: {
    flex: 1,
  },
  title: {
    fontSize: theme.fontSize.lg,
    color: theme.colors.text,
    fontWeight: "700",
    marginBottom: 4,
  },
  subtitle: {
    fontSize: theme.fontSize.sm,
    color: theme.colors.textMuted,
    marginBottom: theme.spacing.sm,
  },
  tagsRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: theme.spacing.sm,
    marginTop: theme.spacing.xs,
  },
  tag: {
    borderRadius: theme.radius.full,
    paddingVertical: 4,
    paddingHorizontal: 12,
  },
  tagText: {
    fontSize: theme.fontSize.sm,
    fontWeight: "600",
  },
  emptyState: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: theme.spacing.lg,
    paddingBottom: 80
  },
  emptyEmoji: {
    fontSize: 50,
    marginBottom: theme.spacing.sm,
  },
  emptyTitle: {
    fontSize: theme.fontSize.lg,
    fontWeight: "700",
    color: theme.colors.text,
    marginBottom: 4,
  },
  emptySubtitle: {
    fontSize: theme.fontSize.sm,
    color: theme.colors.textMuted,
    textAlign: "center",
  },
  leftActionStyle: {
    justifyContent: "center",
    alignItems: "flex-start",
    flex: 1,
    backgroundColor: theme.colors.error,
    borderRadius: theme.radius.lg,
    paddingHorizontal: theme.spacing.md,
    marginBottom: theme.spacing.md,
  },
  rightActionStyle: {
    justifyContent: "center",
    alignItems: "flex-end",
    flex: 1,
    backgroundColor: theme.colors.success,
    borderRadius: theme.radius.lg,
    paddingHorizontal: theme.spacing.md,
    marginBottom: theme.spacing.md,
  },
  completedCard: {
    backgroundColor: '#F9FAFB',
    opacity: 0.8,
  },
  titleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  completedText: {
    color: '#6B7280',
    textDecorationLine: 'line-through',
  },
});
