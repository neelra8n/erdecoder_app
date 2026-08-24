import { View, Text, Pressable, StyleSheet } from 'react-native';
import { SvgUri } from 'react-native-svg';
import { router } from 'expo-router';
import { colors, fonts, radii, spacing } from '@/constants/tokens';
import type { Post } from '@/data/posts';

export function ArticleCard({ post }: { post: Post }) {
  return (
    <Pressable style={styles.card} onPress={() => router.push(`/post/${post.slug}`)}>
      <View style={styles.coverWrap}>
        {post.coverSrc && <SvgUri uri={post.coverSrc} width="100%" height="100%" />}
        <View style={styles.categoryPill}>
          <Text style={styles.categoryText}>{post.category}</Text>
        </View>
      </View>
      <Text style={styles.title} numberOfLines={2}>
        {post.title}
      </Text>
      <Text style={styles.tagline} numberOfLines={2}>
        {post.tagline}
      </Text>
      <Text style={styles.meta}>
        {post.date} · {post.readTime}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: { marginBottom: spacing.xl },
  coverWrap: {
    aspectRatio: 16 / 10,
    borderRadius: radii.card,
    overflow: 'hidden',
    backgroundColor: colors.surfaceTint,
    marginBottom: spacing.md,
  },
  categoryPill: {
    position: 'absolute',
    right: spacing.sm,
    bottom: spacing.sm,
    backgroundColor: 'rgba(255,255,255,0.92)',
    borderRadius: radii.badge,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  categoryText: { fontFamily: fonts.dmSans, fontSize: 10, color: colors.accent, letterSpacing: 0.4 },
  title: { fontFamily: fonts.interBold, fontSize: 19, color: colors.textPrimary, marginBottom: 6, lineHeight: 24 },
  tagline: { fontFamily: fonts.manrope, fontSize: 14, color: colors.textSecondary, lineHeight: 20, marginBottom: 8 },
  meta: { fontFamily: fonts.dmSans, fontSize: 11, color: colors.textMuted },
});
