import { useCallback, useEffect, useState } from 'react';
import { View, Text, FlatList, StyleSheet, RefreshControl } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router, useFocusEffect } from 'expo-router';
import { colors, fonts, spacing } from '@/constants/tokens';
import { posts } from '@/data/posts';
import { hasOnboarded } from '@/lib/onboarding';
import { ArticleCard } from '@/components/ArticleCard';

export default function Home() {
  const [checkedOnboarding, setCheckedOnboarding] = useState(false);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    hasOnboarded().then((seen) => {
      if (!seen) {
        router.replace('/onboarding');
        return;
      }
      setCheckedOnboarding(true);
    });
  }, []);

  // Re-check in case onboarding just completed and sent us back here.
  useFocusEffect(
    useCallback(() => {
      hasOnboarded().then((seen) => setCheckedOnboarding(seen));
    }, []),
  );

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    // V1 content is bundled, not fetched — this just gives a familiar
    // pull-to-refresh affordance rather than doing real work yet.
    setTimeout(() => setRefreshing(false), 400);
  }, []);

  if (!checkedOnboarding) return null;

  return (
    <SafeAreaView style={styles.screen} edges={['top']}>
      <FlatList
        data={posts}
        keyExtractor={(post) => post.slug}
        renderItem={({ item }) => <ArticleCard post={item} />}
        contentContainerStyle={styles.list}
        ListHeaderComponent={
          <View style={styles.header}>
            <Text style={styles.kicker}>DECODER LABS</Text>
            <Text style={styles.heading}>Articles</Text>
          </View>
        }
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={colors.accent} />}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg },
  list: { paddingHorizontal: spacing.lg, paddingBottom: spacing.xl },
  header: { paddingTop: spacing.md, paddingBottom: spacing.xl },
  kicker: { fontFamily: fonts.plexMono, fontSize: 11, color: colors.accent, letterSpacing: 2, marginBottom: 6 },
  heading: { fontFamily: fonts.interBold, fontSize: 30, color: colors.textPrimary },
});
