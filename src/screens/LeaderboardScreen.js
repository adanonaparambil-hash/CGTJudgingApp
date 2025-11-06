import React from 'react';
import { View, Text, StyleSheet, ScrollView, ImageBackground } from 'react-native';
import { BlurView } from 'expo-blur';
import { useApp } from '../context/AppContext';
import colors from '../theme/colors';

export default function LeaderboardScreen() {
  const { leaderboard } = useApp();

  const getRankEmoji = (index) => {
    const emojis = ['🥇', '🥈', '🥉'];
    return emojis[index] || `${index + 1}.`;
  };

  return (
    <ImageBackground 
      source={{ uri: 'https://images.unsplash.com/photo-1557683316-973673baf926' }} 
      style={styles.background}
      blurRadius={15}
    >
      <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
        <View style={styles.header}>
          <Text style={styles.title}>Leaderboard</Text>
          <Text style={styles.subtitle}>Live Rankings</Text>
        </View>

        {leaderboard.length > 0 ? (
          leaderboard.map((team, index) => (
            <View 
              key={team.id} 
              style={[styles.rankCard, index < 3 && styles.topRankCard, { borderColor: team.color }]}
            >
              <BlurView intensity={50} tint="dark" style={styles.cardBlur}>
                <View style={styles.rankHeader}>
                  <View style={styles.rankLeft}>
                    <Text style={styles.rankEmoji}>{getRankEmoji(index)}</Text>
                    <Text style={styles.rankNumber}>#{index + 1}</Text>
                  </View>
                  <View style={styles.teamInfo}>
                    <View style={[styles.logoCircle, { borderColor: team.color, backgroundColor: team.color + '26' }]}> 
                      <Text style={styles.teamLogo}>{team.logo}</Text>
                    </View>
                    <Text style={styles.teamName}>{team.name}</Text>
                  </View>
                </View>
                
                <View style={styles.scoreRow}>
                  <View style={styles.scoreItem}>
                    <Text style={styles.scoreLabel}>Average Score</Text>
                    <Text style={[styles.scoreValue, { color: team.color }]}>
                      {team.averageScore}
                    </Text>
                  </View>
                  <View style={styles.scoreItem}>
                    <Text style={styles.scoreLabel}>Total Points</Text>
                    <Text style={[styles.scoreValue, { color: team.color }]}>
                      {team.totalPoints || 0}
                    </Text>
                  </View>
                </View>

                {index < 3 && (
                  <View style={[styles.topRankBadge, { backgroundColor: team.color + '40' }]}>
                    <Text style={styles.topRankText}>Top {index + 1}</Text>
                  </View>
                )}
              </BlurView>
            </View>
          ))
        ) : (
          <View style={styles.emptyState}>
            <Text style={styles.emptyText}>No scores yet</Text>
            <Text style={styles.emptySubtext}>Scores will appear here once judges start scoring</Text>
          </View>
        )}
      </ScrollView>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
    resizeMode: 'cover',
  },
  container: {
    flex: 1,
  },
  contentContainer: {
    padding: 20,
    paddingTop: 60,
    paddingBottom: 100,
  },
  header: {
    alignItems: 'center',
    marginBottom: 30,
  },
  title: {
    fontSize: 32,
    color: colors.textPrimary,
    fontFamily: 'PoppinsBold',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: colors.textSecondary,
    fontFamily: 'PoppinsRegular',
  },
  rankCard: {
    borderRadius: 20,
    marginBottom: 15,
    borderWidth: 2,
    overflow: 'hidden',
  },
  topRankCard: {
    borderWidth: 3,
    shadowColor: colors.textPrimary,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 10,
  },
  cardBlur: {
    padding: 20,
    backgroundColor: colors.glass50,
  },
  rankHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  rankLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  rankEmoji: {
    fontSize: 32,
  },
  rankNumber: {
    fontSize: 24,
    color: colors.textPrimary,
    fontFamily: 'PoppinsBold',
  },
  teamInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  logoCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    borderWidth: 2,
    justifyContent: 'center',
    alignItems: 'center',
  },
  teamLogo: {
    fontSize: 22,
  },
  teamName: {
    fontSize: 20,
    color: colors.textPrimary,
    fontFamily: 'PoppinsBold',
  },
  scoreRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: 10,
  },
  scoreItem: {
    alignItems: 'center',
    minWidth: 120,
  },
  scoreLabel: {
    fontSize: 12,
    color: colors.textSecondary,
    fontFamily: 'PoppinsRegular',
    marginBottom: 5,
  },
  scoreValue: {
    fontSize: 24,
    fontFamily: 'PoppinsBold',
  },
  topRankBadge: {
    position: 'absolute',
    top: 10,
    right: 10,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 15,
    borderWidth: 1,
    borderColor: colors.borderBadge,
  },
  topRankText: {
    color: colors.textPrimary,
    fontFamily: 'PoppinsBold',
    fontSize: 12,
  },
  emptyState: {
    alignItems: 'center',
    marginTop: 50,
  },
  emptyText: {
    fontSize: 20,
    color: colors.textPrimary,
    fontFamily: 'PoppinsBold',
    marginBottom: 10,
  },
  emptySubtext: {
    fontSize: 14,
    color: colors.textSecondary,
    fontFamily: 'PoppinsRegular',
    textAlign: 'center',
  },
});
