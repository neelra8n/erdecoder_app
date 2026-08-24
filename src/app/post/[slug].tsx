import { View, Text, ScrollView, Pressable, StyleSheet, Linking, useWindowDimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { SvgUri } from 'react-native-svg';
import Markdown from 'react-native-markdown-display';
import { router, useLocalSearchParams, Redirect } from 'expo-router';
import { colors, fonts, radii, spacing } from '@/constants/tokens';
import { getPost } from '@/data/posts';

export default function ArticleReader() {
  const { slug } = useLocalSearchParams<{ slug: string }>();
  const { width } = useWindowDimensions();
  const post = getPost(slug);

  if (!post) return <Redirect href="/" />;

  const coverWidth = width - spacing.lg * 2;
  const coverHeight = coverWidth * (9 / 16);

  return (
    <SafeAreaView style={styles.screen} edges={['top']}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <Pressable style={styles.back} onPress={() => router.back()} hitSlop={12}>
          <Text style={styles.backText}>← Back</Text>
        </Pressable>

        {post.coverSrc && (
          <View style={[styles.cover, { width: coverWidth, height: coverHeight }]}>
            <SvgUri uri={post.coverSrc} width="100%" height="100%" />
          </View>
        )}

        {post.videoId && (
          <Pressable
            style={styles.youtubeLink}
            onPress={() => Linking.openURL(`https://youtu.be/${post.videoId}`)}
          >
            <Text style={styles.youtubeLinkIcon}>▶</Text>
            <Text style={styles.youtubeLinkText}>Watch on YouTube</Text>
          </Pressable>
        )}

        <Text style={styles.category}>{post.category}</Text>
        <Text style={styles.title}>{post.title}</Text>
        <Text style={styles.tagline}>{post.tagline}</Text>

        <View style={styles.metaRow}>
          <Text style={styles.metaText}>{post.author}</Text>
          <Text style={styles.metaDot}>·</Text>
          <Text style={styles.metaText}>{post.date}</Text>
          <Text style={styles.metaDot}>·</Text>
          <Text style={styles.metaText}>{post.readTime}</Text>
        </View>

        {post.body.length > 0 && <Markdown style={markdownStyles}>{post.body}</Markdown>}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg },
  scroll: { paddingHorizontal: spacing.lg, paddingBottom: spacing.xxl },
  back: { paddingVertical: spacing.md },
  backText: { fontFamily: fonts.manrope, fontSize: 15, color: colors.textSecondary },
  cover: { borderRadius: radii.card, overflow: 'hidden', backgroundColor: colors.surfaceTint, marginBottom: spacing.md },
  youtubeLink: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    gap: 8,
    backgroundColor: '#FF0000',
    borderRadius: radii.button,
    paddingHorizontal: 14,
    paddingVertical: 10,
    marginBottom: spacing.lg,
  },
  youtubeLinkIcon: { color: '#fff', fontSize: 12 },
  youtubeLinkText: { fontFamily: fonts.interSemiBold, fontSize: 14, color: '#fff' },
  category: {
    fontFamily: fonts.dmSans,
    fontSize: 11,
    color: colors.accent,
    backgroundColor: colors.accentTint,
    alignSelf: 'flex-start',
    borderRadius: radii.badge,
    paddingHorizontal: 10,
    paddingVertical: 4,
    marginBottom: spacing.md,
    letterSpacing: 0.4,
  },
  title: { fontFamily: fonts.interBold, fontSize: 28, color: colors.textPrimary, lineHeight: 34, marginBottom: spacing.sm },
  tagline: { fontFamily: fonts.manrope, fontSize: 17, color: colors.textSecondary, lineHeight: 24, marginBottom: spacing.lg },
  metaRow: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: spacing.xl },
  metaText: { fontFamily: fonts.dmSans, fontSize: 12, color: colors.textMuted },
  metaDot: { color: colors.textMuted },
});

const markdownStyles = {
  body: { fontFamily: fonts.manrope, fontSize: 16, lineHeight: 26, color: colors.textPrimary },
  heading2: { fontFamily: fonts.interBold, fontSize: 21, color: colors.textPrimary, marginTop: 24, marginBottom: 10 },
  strong: { fontFamily: fonts.interSemiBold },
};
