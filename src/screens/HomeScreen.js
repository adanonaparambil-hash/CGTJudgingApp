import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView, ImageBackground } from 'react-native';
import { BlurView } from 'expo-blur';
import { useApp } from '../context/AppContext';
import colors from '../theme/colors';

export default function HomeScreen({ navigation }) {
  const { judge, teams, leaderboard } = useApp();

  const getTeamData = (teamId) => {
    return leaderboard.find(t => t.id === teamId) || teams.find(t => t.id === teamId);
  };

  return (
    <ImageBackground 
      source={{ uri: 'https://images.unsplash.com/photo-1557683316-973673baf926' }} 
      style={styles.background}
      blurRadius={15}
    >
      <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
        <View style={styles.header}>
          <Text style={styles.eventTitle}>CGT Event</Text>
          <Text style={styles.judgeName}>Welcome, {judge?.name || 'Judge'}</Text>
        </View>

        <View style={styles.teamsContainer}>
          {teams.map((team) => {
            const teamData = getTeamData(team.id);
            return (
              <TouchableOpacity
                key={team.id}
                style={[styles.teamCard, { borderColor: team.color }]}
                onPress={() => navigation.navigate('Scoring', { teamId: team.id })}
              >
                <BlurView intensity={50} tint="dark" style={styles.cardBlur}>
                  <View style={styles.teamHeader}>
                    <Text style={styles.teamLogo}>{team.logo}</Text>
                    <Text style={styles.teamName}>{team.name}</Text>
                  </View>
                  <View style={styles.scoreContainer}>
                    <Text style={styles.scoreLabel}>Average Score</Text>
                    <Text style={[styles.scoreValue, { color: team.color }]}>
                      {teamData?.averageScore || '0.0'}
                    </Text>
                  </View>
                  <TouchableOpacity 
                    style={[styles.scoreButton, { backgroundColor: team.color + '40', borderWidth: 1, borderColor: team.color + '80' }]}
                    onPress={() => navigation.navigate('Scoring', { teamId: team.id })}
                  >
                    <Text style={styles.scoreButtonText}>Score Now</Text>
                  </TouchableOpacity>
                </BlurView>
              </TouchableOpacity>
            );
          })}
        </View>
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
  },
  header: {
    alignItems: 'center',
    marginBottom: 30,
  },
  eventTitle: {
    fontSize: 32,
    color: colors.textPrimary,
    fontFamily: 'PoppinsBold',
    marginBottom: 8,
  },
  judgeName: {
    fontSize: 16,
    color: colors.textSecondary,
    fontFamily: 'PoppinsRegular',
  },
  teamsContainer: {
    gap: 20,
  },
  teamCard: {
    borderRadius: 20,
    borderWidth: 2,
    overflow: 'hidden',
    marginBottom: 10,
  },
  cardBlur: {
    padding: 20,
    backgroundColor: colors.glass50,
  },
  teamHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
  },
  teamLogo: {
    fontSize: 40,
    marginRight: 15,
  },
  teamName: {
    fontSize: 24,
    color: colors.textPrimary,
    fontFamily: 'PoppinsBold',
  },
  scoreContainer: {
    alignItems: 'center',
    marginVertical: 15,
  },
  scoreLabel: {
    fontSize: 14,
    color: colors.textSecondary,
    fontFamily: 'PoppinsRegular',
    marginBottom: 5,
  },
  scoreValue: {
    fontSize: 36,
    fontFamily: 'PoppinsBold',
    // team color applied inline in JSX where available
  },
  scoreButton: {
    paddingVertical: 12,
    paddingHorizontal: 30,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 10,
    // background and border set inline using team color alpha
  },
  scoreButtonText: {
    color: colors.textPrimary,
    fontFamily: 'PoppinsBold',
    fontSize: 16,
  },
});
